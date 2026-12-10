
import { useState } from "react";
import {
    Plus, Search, Filter, MoreHorizontal,
    Package, AlertTriangle, X
} from "lucide-react";

const initialProducts = [
    { id: 1, name: "Face Cream", category: "Skincare", sku: "PRD-001", price: 500, cost: 350, stock: 24, status: "In Stock" },
    { id: 2, name: "Body Lotion", category: "Skincare", sku: "PRD-002", price: 850, cost: 600, stock: 8, status: "In Stock" },
    { id: 3, name: "Hair Shampoo", category: "Haircare", sku: "PRD-003", price: 450, cost: 300, stock: 3, status: "Low Stock" },
    { id: 4, name: "Perfume", category: "Fragrance", sku: "PRD-004", price: 1500, cost: 1000, stock: 0, status: "Out of Stock" },
    { id: 5, name: "Sunscreen", category: "Skincare", sku: "PRD-005", price: 750, cost: 500, stock: 18, status: "In Stock" },
];

export default function Products() {
    const [products, setProducts] = useState(initialProducts);
    const [search, setSearch] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: "", category: "Skincare", price: "", cost: "", stock: ""
    });

    const filteredProducts = products.filter((product) =>
        `${product.name} ${product.category} ${product.sku}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function addProduct(e) {
        e.preventDefault();

        const stock = Number(newProduct.stock);
        const product = {
            ...newProduct,
            id: Date.now(),
            sku: `PRD-${String(products.length + 1).padStart(3, "0")}`,
            price: Number(newProduct.price),
            cost: Number(newProduct.cost),
            stock,
            status: stock === 0 ? "Out of Stock" : "In Stock"
        };

        setProducts([product, ...products]);
        setShowForm(false);
        setNewProduct({
            name: "", category: "Skincare", price: "", cost: "", stock: ""
        });
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Products</p>
                    <h1>Products</h1>
                    <p className="page-description">
                        Manage your products, pricing and inventory.
                    </p>
                </div>

                <button className="primary-button" onClick={() => setShowForm(true)}>
                    <Plus size={18} /> Add Product
                </button>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon purple"><Package /></div>
                    <span>Total Products</span>
                    <h2>{products.length}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon orange"><AlertTriangle /></div>
                    <span>Low Stock</span>
                    <h2>{products.filter(p => p.stock > 0 && p.stock <= 5).length}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon red"><Package /></div>
                    <span>Out of Stock</span>
                    <h2>{products.filter(p => p.stock === 0).length}</h2>
                </div>
                <div className="stat-card">
                    <div className="stat-icon green"><Package /></div>
                    <span>Total Units</span>
                    <h2>{products.reduce((sum, p) => sum + p.stock, 0)}</h2>
                </div>
            </div>

            <div className="content-card">
                <div className="table-toolbar">
                    <div>
                        <h3>All Products</h3>
                        <p>View and manage your inventory.</p>
                    </div>

                    <div className="toolbar-actions">
                        <div className="table-search">
                            <Search size={17} />
                            <input
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                placeholder="Search products..."
                            />
                        </div>
                        <button className="secondary-button">
                            <Filter size={17} /> Filter
                        </button>
                    </div>
                </div>

                <div className="table-responsive">
                    <table>
                        <thead>
                            <tr>
                                <th>PRODUCT</th>
                                <th>SKU</th>
                                <th>CATEGORY</th>
                                <th>SELLING PRICE</th>
                                <th>STOCK</th>
                                <th>STATUS</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map(product => (
                                <tr key={product.id}>
                                    <td>
                                        <strong>{product.name}</strong>
                                    </td>
                                    <td>{product.sku}</td>
                                    <td>{product.category}</td>
                                    <td>KSh {product.price.toLocaleString()}</td>
                                    <td>{product.stock} units</td>
                                    <td>
                                        <span className={`status ${product.stock === 0 ? "danger" :
                                                product.stock <= 5 ? "warning" : "success"
                                            }`}>
                                            {product.stock === 0 ? "Out of Stock" :
                                                product.stock <= 5 ? "Low Stock" : "In Stock"}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="table-icon-button"
                                            aria-label={`Actions for ${product.name}`}
                                        >
                                            <MoreHorizontal size={19} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredProducts.length === 0 && (
                        <p className="empty-state">No products found.</p>
                    )}
                </div>
            </div>

            {showForm && (
                <div className="modal-overlay">
                    <form className="modal" onSubmit={addProduct}>
                        <div className="modal-heading">
                            <div>
                                <h2>Add New Product</h2>
                                <p>Enter the product information below.</p>
                            </div>
                            <button type="button" className="icon-button"
                                onClick={() => setShowForm(false)}>
                                <X />
                            </button>
                        </div>

                        <label>Product Name</label>
                        <input required value={newProduct.name}
                            onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                            placeholder="Enter product name" />

                        <label>Category</label>
                        <select value={newProduct.category}
                            onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}>
                            <option>Skincare</option>
                            <option>Haircare</option>
                            <option>Fragrance</option>
                            <option>Other</option>
                        </select>

                        <div className="form-grid">
                            <div>
                                <label>Buying Price (KSh)</label>
                                <input required type="number" min="0" step="0.01"
                                    value={newProduct.cost}
                                    onChange={e => setNewProduct({ ...newProduct, cost: e.target.value })} />
                            </div>
                            <div>
                                <label>Selling Price (KSh)</label>
                                <input required type="number" min="0" step="0.01"
                                    value={newProduct.price}
                                    onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} />
                            </div>
                        </div>

                        <label>Initial Stock</label>
                        <input required type="number" min="0"
                            value={newProduct.stock}
                            onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} />

                        <div className="modal-actions">
                            <button type="button" className="secondary-button"
                                onClick={() => setShowForm(false)}>Cancel</button>
                            <button type="submit" className="primary-button">
                                Save Product
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
