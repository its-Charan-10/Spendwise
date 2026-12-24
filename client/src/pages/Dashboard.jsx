
import { useEffect, useState } from "react";

import {
    getDashboardSummary,
    getMonthlyTrends
} from "../services/dashboardService";

import CategoryChart from "../components/CategoryChart";
import MonthlyChart from "../components/MonthlyChart";

function Dashboard() {
    const [data, setData] = useState(null);
    const [monthlyData, setMonthlyData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const summary = await getDashboardSummary();
                setData(summary);

                try {
                    const trends = await getMonthlyTrends();
                    setMonthlyData(trends);
                } catch (err) {
                    console.error("Monthly trends unavailable:", err);
                }
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    if (loading) {
        return <div className="dashboard-state">Loading dashboard...</div>;
    }

    if (error) {
        return <div className="dashboard-state error">{error}</div>;
    }

    if (!data) {
        return <div className="dashboard-state">No dashboard data available.</div>;
    }

    const stats = [
        {
            title: "Total Expenses",
            value: `₹${Number(data.totalExpenses || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2
            })}`,
            icon: "₹",
            color: "blue"
        },
        {
            title: "Transactions",
            value: data.totalTransactions || 0,
            icon: "↗",
            color: "teal"
        },
        {
            title: "Average Transaction",
            value: `₹${Number(data.averageExpense || 0).toLocaleString("en-IN", {
                minimumFractionDigits: 2
            })}`,
            icon: "◷",
            color: "purple"
        }
    ];

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <div>
                    <span className="section-eyebrow">OVERVIEW</span>
                    <h1>Financial Dashboard</h1>
                    <p>Track your spending and stay in control of your money.</p>
                </div>
            </div>

            <div className="stats">
                {stats.map((stat) => (
                    <div className="stat-card" key={stat.title}>
                        <div className="stat-card-top">
                            <span>{stat.title}</span>
                            <div className={`stat-icon ${stat.color}`}>
                                {stat.icon}
                            </div>
                        </div>
                        <h2>{stat.value}</h2>
                    </div>
                ))}
            </div>

            <div className="analytics-grid">

                <section className="dashboard-section chart-card">
                    <div className="chart-heading">
                        <div>
                            <h2>Spending by Category</h2>
                            <p>Understand where your money goes.</p>
                        </div>
                    </div>

                    <CategoryChart
                        data={data.categoryBreakdown || []}
                    />
                </section>

                <section className="dashboard-section chart-card">
                    <div className="chart-heading">
                        <div>
                            <h2>Monthly Spending</h2>
                            <p>Compare your spending over time.</p>
                        </div>
                    </div>

                    <MonthlyChart data={monthlyData} />
                </section>

            </div>

            <section className="dashboard-section recent-card">
                <div className="recent-heading">
                    <div>
                        <h2>Recent Transactions</h2>
                        <p>Your latest recorded expenses.</p>
                    </div>
                </div>

                {data.recentExpenses?.length > 0 ? (
                    <div className="recent-expenses">
                        {data.recentExpenses.map((expense) => (
                            <div
                                className="recent-expense-item"
                                key={expense.id || expense._id}
                            >
                                <div className="recent-expense-info">
                                    <div className="expense-icon">₹</div>
                                    <div>
                                        <h4>{expense.title}</h4>
                                        <p>{expense.category}</p>
                                    </div>
                                </div>

                                <strong>
                                    ₹{Number(expense.amount).toLocaleString("en-IN", {
                                        minimumFractionDigits: 2
                                    })}
                                </strong>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p>No recent expenses found.</p>
                )}
            </section>

        </div>
    );
}

export default Dashboard;
