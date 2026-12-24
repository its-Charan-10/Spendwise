
import Budget from "../models/Budget.js";
import Expense from "../models/Expense.js";
import AppError from "../utils/AppError.js";

const validCategories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Other"
];

const getMonthDates = (month, year) => ({
    start: new Date(Date.UTC(year, month - 1, 1)),
    end: new Date(Date.UTC(year, month, 1))
});

// GET /api/budgets?month=12&year=2026
export const getBudgets = async (req, res) => {
    const now = new Date();

    const month = Number(req.query.month || now.getMonth() + 1);
    const year = Number(req.query.year || now.getFullYear());

    if (
        !Number.isInteger(month) || month < 1 || month > 12 ||
        !Number.isInteger(year) || year < 2020
    ) {
        throw new AppError("Invalid month or year", 400);
    }

    const { start, end } = getMonthDates(month, year);

    const [budgets, spending] = await Promise.all([
        Budget.find({
            user: req.user._id,
            month,
            year
        }).sort({ category: 1 }),

        Expense.aggregate([
            {
                $match: {
                    user: req.user._id,
                    date: { $gte: start, $lt: end }
                }
            },
            {
                $group: {
                    _id: "$category",
                    spentPaise: { $sum: "$amountPaise" }
                }
            }
        ])
    ]);

    const spendingMap = new Map(
        spending.map(item => [item._id, item.spentPaise])
    );

    const result = budgets.map(budget => {
        const spentPaise = spendingMap.get(budget.category) || 0;

        return {
            id: budget._id,
            category: budget.category,
            limit: budget.limitPaise / 100,
            spent: spentPaise / 100,
            remaining: (budget.limitPaise - spentPaise) / 100,
            percentage: Math.round(
                (spentPaise / budget.limitPaise) * 10000
            ) / 100,
            month: budget.month,
            year: budget.year
        };
    });

    res.status(200).json({
        success: true,
        data: result
    });
};

// POST /api/budgets
export const createBudget = async (req, res) => {
    const { category, amount, month, year } = req.body;

    if (!validCategories.includes(category)) {
        throw new AppError("Invalid budget category", 400);
    }

    if (
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !Number.isInteger(month) ||
        month < 1 ||
        month > 12 ||
        !Number.isInteger(year) ||
        year < 2020
    ) {
        throw new AppError("Invalid budget details", 400);
    }

    const limitPaise = Math.round(amount * 100);

    if (!Number.isSafeInteger(limitPaise) || limitPaise < 1) {
        throw new AppError("Invalid budget amount", 400);
    }

    const budget = await Budget.create({
        user: req.user._id,
        category,
        limitPaise,
        month,
        year
    });

    res.status(201).json({
        success: true,
        message: "Budget created successfully",
        data: {
            id: budget._id,
            category: budget.category,
            limit: budget.limitPaise / 100,
            month: budget.month,
            year: budget.year
        }
    });
};

// PATCH /api/budgets/:id
export const updateBudget = async (req, res) => {
    const { amount } = req.body;

    if (!Number.isFinite(amount) || amount <= 0) {
        throw new AppError("Enter a valid budget amount", 400);
    }

    const limitPaise = Math.round(amount * 100);

    if (!Number.isSafeInteger(limitPaise) || limitPaise < 1) {
        throw new AppError("Invalid budget amount", 400);
    }

    const budget = await Budget.findOneAndUpdate(
        {
            _id: req.params.id,
            user: req.user._id
        },
        { limitPaise },
        { new: true, runValidators: true }
    );

    if (!budget) {
        throw new AppError("Budget not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Budget updated successfully",
        data: {
            id: budget._id,
            category: budget.category,
            limit: budget.limitPaise / 100,
            month: budget.month,
            year: budget.year
        }
    });
};

// DELETE /api/budgets/:id
export const deleteBudget = async (req, res) => {
    const budget = await Budget.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id
    });

    if (!budget) {
        throw new AppError("Budget not found", 404);
    }

    res.status(200).json({
        success: true,
        message: "Budget deleted successfully"
    });
};
