
import { useState } from "react";
import { Plus, Search, Receipt } from "lucide-react";

const initialExpenses = [
    { id: 1, title: "Shop Rent", category: "Rent", date: "2026-12-01", amount: 12000 },
    { id: 2, title: "Electricity", category: "Utilities", date: "2026-12-03", amount: 2500 },
    { id: 3, title: "Transport", category: "Transport", date: "2026-12-05", amount: 1200 },
    { id: 4, title: "Packaging Materials", category: "Supplies", date: "2026-12-08", amount: 1800 },
];

export default function Expenses() {
    const [expenses, setExpenses] = useState(initialExpenses);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        title: "", category: "Utilities", amount: ""
    });

    function addExpense(e) {
        e.preventDefault();

        setExpenses([
            {
                id: Date.now(),
                title: form.title,
                category: form.category,
                amount: Number(form.amount),
                date: new Date().toISOString().slice(0, 10)
            },
            ...expenses
        ]);

        setForm({ title: "", category: "Utilities", amount: "" });
        setShowForm(false);
    }

    const filtered = expenses.filter(expense =>
        `${expense.title} ${expense.category}`.toLowerCase().includes(search.toLowerCase())
    );

    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Expenses</p>
                    <h1>Expenses</h1>
                    <p className="page-description">Monitor and manage your business spending.</p>
                </div>
                <button className="primary-button" onClick={() => setShowForm(true)}>
                    <Plus size={18} /> Add Expense
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon purple"><Receipt /></div>
                    <span>Total Expenses</span>
                    <h2>{expenses.length}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon red"><Receipt /></div>
                    <span>Total Amount</span>
                    <h2>KSh {total.toLocaleString()}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange"><Receipt /></div>
                    <span>Average Expense</span>
                    <h2>KSh {expenses.length ? Math.round(total / expenses.length).toLocaleString() : 0}</h2>
                </div>
            </div>

            <div className="content-card">
                <div className="table-toolbar">
                    <div><h3>Expense History</h3><p>Track your business expenses.</p></div>
                    <div className="table-search">
                        <Search size={17} />
                        <input placeholder="Search expenses..." value={search}
                            onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr><th>DESCRIPTION</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th></tr>
                        </thead>
                        <tbody>
                            {filtered.map(expense => (
                                <tr key={expense.id}>
                                    <td><strong>{expense.title}</strong></td>
                                    <td>{expense.category}</td>
                                    <td>{expense.date}</td>
                                    <td>KSh {expense.amount.toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {filtered.length === 0 && <p className="empty-state">No expenses found.</p>}
                </div>
            </div>

            {showForm && (
                <div className="modal-overlay">
                    <form className="modal" onSubmit={addExpense}>
                        <div className="modal-heading">
                            <div><h2>Add Expense</h2><p>Record a business expense.</p></div>
                            <button type="button" className="icon-button"
                                onClick={() => setShowForm(false)}>×</button>
                        </div>

                        <label>Expense Description</label>
                        <input required value={form.title}
                            onChange={e => setForm({ ...form, title: e.target.value })} />

                        <label>Category</label>
                        <select value={form.category}
                            onChange={e => setForm({ ...form, category: e.target.value })}>
                            <option>Utilities</option><option>Rent</option>
                            <option>Transport</option><option>Supplies</option>
                            <option>Salaries</option><option>Other</option>
                        </select>

                        <label>Amount (KSh)</label>
                        <input required type="number" min="0.01" step="0.01"
                            value={form.amount}
                            onChange={e => setForm({ ...form, amount: e.target.value })} />

                        <div className="modal-actions">
                            <button type="button" className="secondary-button"
                                onClick={() => setShowForm(false)}>Cancel</button>
                            <button className="primary-button">Save Expense</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
