import Expense from "../models/Expense.js";
import AppError from "../utils/AppError.js";

// Convert database document into API response
const formatExpense = (expense) => ({
    id: expense._id,
    title: expense.title,
    amount: expense.amountPaise / 100,
    category: expense.category,
    date: expense.date,
    paymentMethod: expense.paymentMethod,
    notes: expense.notes,
    createdAt: expense.createdAt,
    updatedAt: expense.updatedAt
});

// Escape special characters before using search input in regex
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// CREATE EXPENSE
export const createExpense = async (req, res) => {
    const { amount, ...otherFields } = req.body;

    const expense = await Expense.create({
        ...otherFields,
        amountPaise: Math.round(amount * 100),
        user: req.user._id
    });

    res.status(201).json({
        success: true,
        message: "Expense added successfully",
        data: {
            expense: formatExpense(expense)
        }
    });
};

// GET ALL EXPENSES
export const getExpenses = async (req, res) => {
    const {
        category,
        search,
        startDate,
        endDate,
        page,
        limit
    } = req.validatedQuery;

    const filter = {
        user: req.user._id
    };

    if (category) {
        filter.category = category;
    }

    if (search) {
        filter.title = {
            $regex: escapeRegex(search),
            $options: "i"
        };
    }

    if (startDate || endDate) {
        filter.date = {};

        if (startDate) {
            filter.date.$gte = startDate;
        }

        if (endDate) {
            const lastMoment = new Date(endDate);
            lastMoment.setUTCHours(23, 59, 59, 999);

            filter.date.$lte = lastMoment;
        }
    }

    const skip = (page - 1) * limit;

    const [expenses, total] = await Promise.all([
        Expense.find(filter)
            .sort({ date: -1, createdAt: -1 })
            .skip(skip)
            .limit(limit),

        Expense.countDocuments(filter)
    ]);

    res.status(200).json({
        success: true,
        data: {
            expenses: expenses.map(formatExpense),
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        }
    });
};

// GET SINGLE EXPENSE
export const getExpenseById = async (req, res) => {
    const expense = await Expense.findOne({
        _id: req.validatedParams.id,
        user: req.user._id
    });

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    res.status(200).json({
        success: true,
        data: {
            expense: formatExpense(expense)
        }
    });
};

// UPDATE EXPENSE
export const updateExpense = async (req, res) => {
    const updates = { ...req.body };

    if (updates.amount !== undefined) {
        updates.amountPaise = Math.round(updates.amount * 100);
        delete updates.amount;
    }

    const expense = await Expense.findOneAndUpdate(
        {
            _id: req.validatedParams.id,
            user: req.user._id
        },
        {
            $set: updates
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Expense updated successfully",
        data: {
            expense: formatExpense(expense)
        }
    });
};

// DELETE EXPENSE
export const deleteExpense = async (req, res) => {
    const expense = await Expense.findOneAndDelete({
        _id: req.validatedParams.id,
        user: req.user._id
    });

    if (!expense) {
        throw new AppError("Expense not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Expense deleted successfully"
    });
};