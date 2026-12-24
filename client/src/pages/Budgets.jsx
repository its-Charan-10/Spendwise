
import { useEffect, useState } from "react";

import {
    getBudgets,
    addBudget,
    updateBudget,
    deleteBudget
} from "../services/budgetService";

const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Health",
    "Education",
    "Other"
];

function Budgets() {
    const today = new Date();

    const [month, setMonth] = useState(today.getMonth() + 1);
    const [year, setYear] = useState(today.getFullYear());

    const [budgets, setBudgets] = useState([]);
    const [category, setCategory] = useState("Food");
    const [amount, setAmount] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editAmount, setEditAmount] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const loadBudgets = async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getBudgets(month, year);
            setBudgets(result);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load budgets"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBudgets();
    }, [month, year]);

    const handleAddBudget = async (e) => {
        e.preventDefault();

        if (!amount || Number(amount) <= 0) {
            setError("Enter a valid budget amount.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            await addBudget({
                category,
                amount: Number(amount),
                month,
                year
            });

            setAmount("");
            setMessage("Budget created successfully.");
            await loadBudgets();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create budget"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleUpdate = async (id) => {
        if (!editAmount || Number(editAmount) <= 0) {
            setError("Enter a valid budget amount.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            await updateBudget(id, Number(editAmount));

            setEditingId(null);
            setEditAmount("");
            setMessage("Budget updated successfully.");
            await loadBudgets();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update budget"
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this budget?")) {
            return;
        }

        try {
            setError("");
            setMessage("");

            await deleteBudget(id);

            setMessage("Budget deleted successfully.");
            await loadBudgets();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete budget"
            );
        }
    };

    const formatMoney = (value) =>
        `₹${Number(value || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    const getProgressColor = (percentage) => {
        if (percentage >= 100) return "danger";
        if (percentage >= 80) return "warning";
        return "healthy";
    };

    const totalLimit = budgets.reduce(
        (sum, budget) => sum + Number(budget.limit || 0), 0
    );

    const totalSpent = budgets.reduce(
        (sum, budget) => sum + Number(budget.spent || 0), 0
    );

    const totalRemaining = totalLimit - totalSpent;

    return (
        <div className="budgets-page">

            <div className="budgets-header">
                <div>
                    <span className="section-eyebrow">FINANCIAL PLANNING</span>
                    <h1>Monthly Budgets</h1>
                    <p>Set limits and stay in control of your spending.</p>
                </div>
            </div>

            {error && <div className="budget-alert error">{error}</div>}
            {message && <div className="budget-alert success">{message}</div>}

            <div className="budget-overview">

                <div className="budget-overview-card">
                    <span>Total Budget</span>
                    <h2>{formatMoney(totalLimit)}</h2>
                </div>

                <div className="budget-overview-card">
                    <span>Total Spent</span>
                    <h2>{formatMoney(totalSpent)}</h2>
                </div>

                <div className="budget-overview-card">
                    <span>Remaining Budget</span>
                    <h2 className={totalRemaining < 0 ? "negative" : ""}>
                        {formatMoney(totalRemaining)}
                    </h2>
                </div>

            </div>

            <section className="budget-create-card">
                <div className="budget-section-heading">
                    <div>
                        <h2>Create a Budget</h2>
                        <p>Set a monthly spending limit for a category.</p>
                    </div>
                </div>

                <form onSubmit={handleAddBudget}>
                    <div className="budget-create-form">

                        <label>
                            Category
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                {categories.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Monthly Limit (₹)
                            <input
                                type="number"
                                min="0.01"
                                step="0.01"
                                placeholder="Enter amount"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                required
                            />
                        </label>

                        <button
                            type="submit"
                            className="budget-primary-button"
                            disabled={saving}
                        >
                            {saving ? "Saving..." : "+ Add Budget"}
                        </button>

                    </div>
                </form>
            </section>

            <section className="budget-list-section">

                <div className="budget-list-heading">
                    <div>
                        <h2>Your Budgets</h2>
                        <p>Monitor your category-wise spending.</p>
                    </div>

                    <div className="budget-period">
                        <select
                            value={month}
                            onChange={(e) => setMonth(Number(e.target.value))}
                        >
                            {Array.from({ length: 12 }, (_, i) => (
                                <option key={i + 1} value={i + 1}>
                                    {new Date(2000, i).toLocaleString(
                                        "en-IN",
                                        { month: "long" }
                                    )}
                                </option>
                            ))}
                        </select>

                        <input
                            type="number"
                            min="2020"
                            value={year}
                            onChange={(e) => setYear(Number(e.target.value))}
                        />
                    </div>
                </div>

                {loading ? (
                    <p className="budget-empty">Loading budgets...</p>
                ) : budgets.length === 0 ? (
                    <p className="budget-empty">
                        No budgets created for this month.
                    </p>
                ) : (

                    <div className="budget-grid">

                        {budgets.map((budget) => {
                            const id = budget.id || budget._id;
                            const percentage = Number(budget.percentage || 0);
                            const progress = Math.min(
                                Math.max(percentage, 0),
                                100
                            );

                            const status = getProgressColor(percentage);

                            return (
                                <article className="budget-card" key={id}>

                                    <div className="budget-card-top">
                                        <div>
                                            <span className="budget-card-label">
                                                CATEGORY
                                            </span>
                                            <h3>{budget.category}</h3>
                                        </div>

                                        <span className={`budget-status ${status}`}>
                                            {percentage >= 100
                                                ? "Exceeded"
                                                : percentage >= 80
                                                    ? "Near limit"
                                                    : "On track"}
                                        </span>
                                    </div>

                                    <div className="budget-spent">
                                        <strong>{formatMoney(budget.spent)}</strong>
                                        <span>of {formatMoney(budget.limit)}</span>
                                    </div>

                                    <div className="budget-progress-track">
                                        <div
                                            className={`budget-progress-fill ${status}`}
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>

                                    <div className="budget-progress-info">
                                        <span>{percentage.toFixed(1)}% used</span>
                                        <span>
                                            {budget.remaining < 0
                                                ? `${formatMoney(Math.abs(budget.remaining))} over`
                                                : `${formatMoney(budget.remaining)} left`}
                                        </span>
                                    </div>

                                    {editingId === id ? (
                                        <div className="budget-edit-form">
                                            <input
                                                type="number"
                                                min="0.01"
                                                step="0.01"
                                                value={editAmount}
                                                onChange={(e) =>
                                                    setEditAmount(e.target.value)
                                                }
                                            />

                                            <button
                                                disabled={saving || Number(editAmount) <= 0}
                                                onClick={() => handleUpdate(id)}
                                            >
                                                Save
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setEditingId(null);
                                                    setEditAmount("");
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="budget-card-actions">
                                            <button
                                                onClick={() => {
                                                    setEditingId(id);
                                                    setEditAmount(String(budget.limit));
                                                }}
                                            >
                                                Edit Budget
                                            </button>

                                            <button
                                                className="budget-delete-button"
                                                onClick={() => handleDelete(id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}

                                </article>
                            );
                        })}

                    </div>
                )}

            </section>

        </div>
    );
}

export default Budgets;
