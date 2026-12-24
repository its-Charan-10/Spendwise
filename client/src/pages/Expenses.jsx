
import { useEffect, useState } from "react";

import {
    getExpenses,
    addExpense,
    updateExpense,
    deleteExpense
} from "../services/expenseService";

const initialForm = {
    title: "",
    amount: "",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "UPI",
    notes: ""
};

const categories = [
    "Food", "Travel", "Shopping", "Bills",
    "Health", "Education", "Other"
];

const paymentMethods = [
    "UPI", "Cash", "Card", "Net Banking", "Other"
];

function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const loadExpenses = async () => {
        try {
            setLoading(true);
            setError("");

            const result = await getExpenses();

            const list = Array.isArray(result)
                ? result
                : result?.expenses || result?.items || [];

            setExpenses(list);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load expenses."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadExpenses();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const resetForm = () => {
        setForm(initialForm);
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        const amountInRupees = Number(form.amount);

        if (!form.title.trim() || !Number.isFinite(amountInRupees) || amountInRupees <= 0) {
            setError("Enter a valid title and amount in rupees.");
            return;
        }

        const payload = {
            ...form,
            title: form.title.trim(),
            amount: amountInRupees
        };

        try {
            setSaving(true);

            if (editingId) {
                await updateExpense(editingId, payload);
                setSuccess("Expense updated successfully.");
            } else {
                await addExpense(payload);
                setSuccess("Expense added successfully.");
            }

            resetForm();
            await loadExpenses();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save expense."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (expense) => {
        setEditingId(expense._id || expense.id);

        setForm({
            title: expense.title || "",
            amount: String(
                expense.amount ??
                (expense.amountPaise != null
                    ? expense.amountPaise / 100
                    : "")
            ),
            category: expense.category || "Other",
            date: expense.date
                ? new Date(expense.date).toISOString().split("T")[0]
                : initialForm.date,
            paymentMethod: expense.paymentMethod || "UPI",
            notes: expense.notes || ""
        });

        setError("");
        setSuccess("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this expense?")) {
            return;
        }

        try {
            setError("");
            setSuccess("");

            await deleteExpense(id);
            setSuccess("Expense deleted successfully.");
            await loadExpenses();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete expense."
            );
        }
    };

    const getAmount = (expense) => {
        if (expense.amount != null) return Number(expense.amount);
        return Number(expense.amountPaise || 0) / 100;
    };

    const formatMoney = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })}`;

    return (
        <div className="expenses-page">

            <div className="expenses-header">
                <div>
                    <span className="section-eyebrow">TRANSACTIONS</span>
                    <h1>Expenses</h1>
                    <p>Track, organize and manage your daily spending.</p>
                </div>

                <div className="expense-count">
                    {expenses.length} Transactions
                </div>
            </div>

            {error && <div className="expense-alert error">{error}</div>}
            {success && <div className="expense-alert success">{success}</div>}

            <section className="expense-form-card">
                <div className="expense-form-heading">
                    <div>
                        <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>
                        <p>Enter the details of your transaction.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="expense-form-grid">

                        <label>
                            Expense Title
                            <input
                                name="title"
                                value={form.title}
                                onChange={handleChange}
                                placeholder="e.g. Grocery shopping"
                                required
                            />
                        </label>

                        <label>
                            Amount (₹)
                            <input
                                type="number"
                                name="amount"
                                min="1"
                                step="1"
                                value={form.amount}
                                onChange={handleChange}
                                placeholder="Enter amount in rupees"
                                required
                            />
                        </label>

                        <label>
                            Category
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                {categories.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Date
                            <input
                                type="date"
                                name="date"
                                value={form.date}
                                onChange={handleChange}
                                required
                            />
                        </label>

                        <label>
                            Payment Method
                            <select
                                name="paymentMethod"
                                value={form.paymentMethod}
                                onChange={handleChange}
                            >
                                {paymentMethods.map((item) => (
                                    <option key={item}>{item}</option>
                                ))}
                            </select>
                        </label>

                        <label>
                            Notes
                            <input
                                name="notes"
                                value={form.notes}
                                onChange={handleChange}
                                placeholder="Optional notes"
                            />
                        </label>

                    </div>

                    <div className="expense-form-actions">
                        <button className="primary-button" type="submit" disabled={saving}>
                            {saving
                                ? "Saving..."
                                : editingId
                                    ? "Update Expense"
                                    : "Add Expense"}
                        </button>

                        {editingId && (
                            <button
                                className="secondary-button"
                                type="button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </section>

            <section className="expense-table-card">
                <div className="expense-table-heading">
                    <div>
                        <h2>All Transactions</h2>
                        <p>Your recorded expenses.</p>
                    </div>
                </div>

                {loading ? (
                    <p className="expense-empty">Loading expenses...</p>
                ) : expenses.length === 0 ? (
                    <p className="expense-empty">
                        No expenses found. Add your first expense above.
                    </p>
                ) : (
                    <div className="expense-table-wrapper">
                        <table className="expense-table">
                            <thead>
                                <tr>
                                    <th>Transaction</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Payment</th>
                                    <th>Amount</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {expenses.map((expense) => {
                                    const id = expense._id || expense.id;

                                    return (
                                        <tr key={id}>
                                            <td>
                                                <strong>{expense.title}</strong>
                                                {expense.notes && (
                                                    <small>{expense.notes}</small>
                                                )}
                                            </td>
                                            <td>
                                                <span className="category-tag">
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td>
                                                {expense.date
                                                    ? new Date(expense.date).toLocaleDateString("en-IN")
                                                    : "-"}
                                            </td>
                                            <td>{expense.paymentMethod || "-"}</td>
                                            <td className="expense-amount">
                                                {formatMoney(getAmount(expense))}
                                            </td>
                                            <td>
                                                <div className="table-actions">
                                                    <button
                                                        className="edit-button"
                                                        onClick={() => handleEdit(expense)}
                                                        type="button"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="delete-button"
                                                        onClick={() => handleDelete(id)}
                                                        type="button"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

        </div>
    );
}

export default Expenses;
