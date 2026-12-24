
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

function MonthlyChart({ data = [] }) {
    return (
        <div className="chart-card">
            <h3>Monthly Spending Trend</h3>

            {data.length === 0 ? (
                <p>No monthly spending data available.</p>
            ) : (
                <ResponsiveContainer width="100%" height={320}>
                    <BarChart data={data}>
                        <CartesianGrid strokeDasharray="3 3" />

                        <XAxis dataKey="month" />

                        <YAxis
                            tickFormatter={(value) => `₹${value}`}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `₹${Number(value).toFixed(2)}`,
                                "Spending"
                            ]}
                        />

                        <Bar
                            dataKey="totalAmount"
                            fill="#6366F1"
                            radius={[6, 6, 0, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}

export default MonthlyChart;
