
import {
    ResponsiveContainer, BarChart, Bar,
    XAxis, YAxis, Tooltip, CartesianGrid,
    PieChart, Pie, Cell, Legend
} from "recharts";
import { Download, ChartNoAxesCombined } from "lucide-react";

const monthlyData = [
    { month: "Jul", sales: 32000, expenses: 14000 },
    { month: "Aug", sales: 42000, expenses: 18000 },
    { month: "Sep", sales: 38000, expenses: 16000 },
    { month: "Oct", sales: 55000, expenses: 21000 },
    { month: "Nov", sales: 48000, expenses: 19000 },
    { month: "Dec", sales: 65000, expenses: 24000 },
];

const expenseData = [
    { name: "Rent", value: 12000 },
    { name: "Utilities", value: 5000 },
    { name: "Transport", value: 3500 },
    { name: "Supplies", value: 7000 },
    { name: "Other", value: 2000 },
];

const chartColors = ["#6558d3", "#f59e0b", "#0ea5e9", "#10b981", "#ef4444"];

export default function Reports() {
    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Reports</p>
                    <h1>Reports & Analytics</h1>
                    <p className="page-description">Understand your business performance.</p>
                </div>
                <button className="secondary-button"
                    onClick={() => window.print()}>
                    <Download size={17} /> Export / Print
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon green"><ChartNoAxesCombined /></div>
                    <span>Total Revenue</span><h2>KSh 280,000</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon red"><ChartNoAxesCombined /></div>
                    <span>Total Expenses</span><h2>KSh 112,000</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon purple"><ChartNoAxesCombined /></div>
                    <span>Net Difference</span><h2>KSh 168,000</h2>
                </div>
            </div>

            <div className="reports-grid">
                <div className="content-card">
                    <div className="table-toolbar">
                        <div><h3>Sales vs Expenses</h3><p>Monthly comparison (KSh).</p></div>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={monthlyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="month" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="sales" name="Sales" fill="#6558d3" radius={[5, 5, 0, 0]} />
                                <Bar dataKey="expenses" name="Expenses" fill="#f59e0b" radius={[5, 5, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="content-card">
                    <div className="table-toolbar">
                        <div><h3>Expense Breakdown</h3><p>Expenses by category.</p></div>
                    </div>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={expenseData} dataKey="value" nameKey="name"
                                    cx="50%" cy="50%" outerRadius={95} label>
                                    {expenseData.map((entry, index) => (
                                        <Cell key={entry.name} fill={chartColors[index]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
