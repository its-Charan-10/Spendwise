import Expense from "../models/Expense.js";

export const getDashboardSummary = async (req, res) => {

    const now = new Date();

    const startOfMonth = new Date(
        now.getFullYear(),
        now.getMonth(),
        1
    );

    const startOfNextMonth = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        1
    );

    const userId = req.user._id;

    const match = {
        user: userId,
        date: {
            $gte: startOfMonth,
            $lt: startOfNextMonth
        }
    };

    const [summary, recentExpenses, categoryData] =
        await Promise.all([

            Expense.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: null,
                        totalAmount: { $sum: "$amountPaise" },
                        totalTransactions: { $sum: 1 }
                    }
                }
            ]),

            Expense.find({ user: userId })
                .sort({ date: -1, createdAt: -1 })
                .limit(5),

            Expense.aggregate([
                { $match: match },
                {
                    $group: {
                        _id: "$category",
                        totalAmount: { $sum: "$amountPaise" }
                    }
                },
                { $sort: { totalAmount: -1 } }
            ])
        ]);

    const result = summary[0] || {
        totalAmount: 0,
        totalTransactions: 0
    };

    res.status(200).json({
        success: true,
        data: {
            totalExpenses: result.totalAmount / 100,
            totalTransactions: result.totalTransactions,

            averageExpense:
                result.totalTransactions > 0
                    ? (result.totalAmount / 100) /
                      result.totalTransactions
                    : 0,

            categoryBreakdown: categoryData.map(item => ({
                category: item._id,
                amount: item.totalAmount / 100
            })),

            recentExpenses: recentExpenses.map(expense => ({
                id: expense._id,
                title: expense.title,
                amount: expense.amountPaise / 100,
                category: expense.category,
                date: expense.date
            }))
        }
    });
};

export const getMonthlyTrends = async (req, res) => {
    const now = new Date();

    // First day of the month, five months ago
    const startDate = new Date(
        now.getFullYear(),
        now.getMonth() - 5,
        1
    );

    // First day of next month
    const endDate = new Date(
        now.getFullYear(),
        now.getMonth() + 1,
        1
    );

    const monthlyData = await Expense.aggregate([
        {
            $match: {
                user: req.user._id,
                date: {
                    $gte: startDate,
                    $lt: endDate
                }
            }
        },
        {
            $group: {
                _id: {
                    year: { $year: "$date" },
                    month: { $month: "$date" }
                },
                totalAmount: {
                    $sum: "$amountPaise"
                }
            }
        },
        {
            $sort: {
                "_id.year": 1,
                "_id.month": 1
            }
        }
    ]);

    // Fill missing months with zero
    const trends = [];

    for (let i = 0; i < 6; i++) {
        const date = new Date(
            now.getFullYear(),
            now.getMonth() - 5 + i,
            1
        );

        const year = date.getFullYear();
        const month = date.getMonth() + 1;

        const found = monthlyData.find(
            item =>
                item._id.year === year &&
                item._id.month === month
        );

        trends.push({
            month: date.toLocaleString("en-US", {
                month: "short"
            }),
            totalAmount: found
                ? found.totalAmount / 100
                : 0
        });
    }

    res.status(200).json({
        success: true,
        data: trends
    });
};
