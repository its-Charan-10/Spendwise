import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

const COLORS = [
    "#6366F1",
    "#06B6D4",
    "#F59E0B",
    "#10B981",
    "#EC4899",
    "#8B5CF6",
    "#64748B"
];

function CategoryChart({ data = [] }) {

    return (
        <div className="chart-card">

            <h3>Spending by Category</h3>

            {data.length === 0 ? (
                <p>No expense data available</p>
            ) : (

                <ResponsiveContainer width="100%" height={300}>

                    <PieChart>

                        <Pie
                            data={data}
                            dataKey="amount"
                            nameKey="category"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            label
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={entry.category}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>

                        <Tooltip formatter={(value) => `₹${value}`} />

                        <Legend />

                    </PieChart>

                </ResponsiveContainer>
            )}

        </div>
    );
}

export default CategoryChart;