
import { useState } from "react";
import { Plus, Search, ShoppingCart } from "lucide-react";

const initialSales = [
    { id: "SAL-001", customer: "Jane Wanjiku", date: "2026-12-08", amount: 2500, method: "M-Pesa", status: "Completed" },
    { id: "SAL-002", customer: "Mary Njeri", date: "2026-12-08", amount: 1800, method: "Cash", status: "Completed" },
    { id: "SAL-003", customer: "Peter Kamau", date: "2026-12-09", amount: 4200, method: "M-Pesa", status: "Completed" },
    { id: "SAL-004", customer: "Ann Wambui", date: "2026-12-09", amount: 950, method: "Cash", status: "Pending" },
];

export default function Sales() {
    const [sales, setSales] = useState(initialSales);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        customer: "", amount: "", method: "M-Pesa"
    });

    function addSale(e) {
        e.preventDefault();

        setSales([
            {
                id: `SAL-${String(sales.length + 1).padStart(3, "0")}`,
                customer: form.customer,
                date: new Date().toISOString().slice(0, 10),
                amount: Number(form.amount),
                method: form.method,
                status: "Completed"
            },
            ...sales
        ]);

        setForm({ customer: "", amount: "", method: "M-Pesa" });
        setShowForm(false);
    }

    const filtered = sales.filter(s =>
        `${s.id} ${s.customer}`.toLowerCase().includes(search.toLowerCase())
    );

    const total = sales.reduce((sum, sale) => sum + sale.amount, 0);

    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Sales</p>
                    <h1>Sales</h1>
                    <p className="page-description">Track and manage your business transactions.</p>
                </div>
                <button className="primary-button" onClick={() => setShowForm(true)}>
                    <Plus size={18} /> Record Sale
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon purple"><ShoppingCart /></div>
                    <span>Total Transactions</span>
                    <h2>{sales.length}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green"><ShoppingCart /></div>
                    <span>Total Sales</span>
                    <h2>KSh {total.toLocaleString()}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange"><ShoppingCart /></div>
                    <span>Pending</span>
                    <h2>{sales.filter(s => s.status === "Pending").length}</h2>
                </div>
            </div>

            <div className="content-card">
                <div className="table-toolbar">
                    <div>
                        <h3>Transaction History</h3>
                        <p>All recorded sales transactions.</p>
                    </div>
                    <div className="table-search">
                        <Search size={17} />
                        <input placeholder="Search transactions..."
                            value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>SALE ID</th>
                                <th>CUSTOMER</th>
                                <th>DATE</th>
                                <th>PAYMENT METHOD</th>
                                <th>AMOUNT</th>
                                <th>STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map(sale => (
                                <tr key={sale.id}>
                                    <td><strong>{sale.id}</strong></td>
                                    <td>{sale.customer}</td>
                                    <td>{sale.date}</td>
                                    <td>{sale.method}</td>
                                    <td>KSh {sale.amount.toLocaleString()}</td>
                                    <td><span className={`status ${sale.status === "Completed" ? "success" : "warning"}`}>
                                        {sale.status}
                                    </span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {showForm && (
                <div className="modal-overlay">
                    <form className="modal" onSubmit={addSale}>
                        <div className="modal-heading">
                            <div><h2>Record a Sale</h2><p>Enter transaction details.</p></div>
                            <button type="button" className="icon-button"
                                onClick={() => setShowForm(false)}>×</button>
                        </div>

                        <label>Customer Name</label>
                        <input required value={form.customer}
                            onChange={e => setForm({ ...form, customer: e.target.value })} />

                        <label>Sale Amount (KSh)</label>
                        <input required type="number" min="0.01" step="0.01"
                            value={form.amount}
                            onChange={e => setForm({ ...form, amount: e.target.value })} />

                        <label>Payment Method</label>
                        <select value={form.method}
                            onChange={e => setForm({ ...form, method: e.target.value })}>
                            <option>M-Pesa</option>
                            <option>Cash</option>
                            <option>Card</option>
                            <option>Bank Transfer</option>
                        </select>

                        <div className="modal-actions">
                            <button type="button" className="secondary-button"
                                onClick={() => setShowForm(false)}>Cancel</button>
                            <button className="primary-button">Save Sale</button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
