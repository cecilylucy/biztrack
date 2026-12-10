
import { useState } from "react";
import { Plus, Tags, Search, Trash2 } from "lucide-react";

export default function Categories() {
    const [categories, setCategories] = useState([
        { id: 1, name: "Skincare", description: "Skin care products", count: 12 },
        { id: 2, name: "Haircare", description: "Hair care products", count: 8 },
        { id: 3, name: "Fragrance", description: "Perfumes and fragrances", count: 6 },
        { id: 4, name: "Makeup", description: "Beauty and makeup products", count: 10 },
    ]);

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [search, setSearch] = useState("");

    function addCategory(e) {
        e.preventDefault();

        if (categories.some(c => c.name.toLowerCase() === name.trim().toLowerCase())) {
            alert("This category already exists.");
            return;
        }

        setCategories([
            ...categories,
            { id: Date.now(), name: name.trim(), description, count: 0 }
        ]);

        setName("");
        setDescription("");
    }

    function deleteCategory(id) {
        if (window.confirm("Delete this category?")) {
            setCategories(categories.filter(c => c.id !== id));
        }
    }

    const filtered = categories.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Categories</p>
                    <h1>Categories</h1>
                    <p className="page-description">Organize your products into categories.</p>
                </div>
            </div>

            <div className="two-column">
                <div className="content-card">
                    <div className="table-toolbar">
                        <div>
                            <h3>Product Categories</h3>
                            <p>{categories.length} categories created</p>
                        </div>
                        <div className="table-search">
                            <Search size={17} />
                            <input placeholder="Search..." value={search}
                                onChange={e => setSearch(e.target.value)} />
                        </div>
                    </div>

                    <div className="category-grid">
                        {filtered.map(category => (
                            <div className="category-card" key={category.id}>
                                <div className="category-card-top">
                                    <div className="stat-icon purple"><Tags /></div>
                                    <button className="table-icon-button"
                                        onClick={() => deleteCategory(category.id)}>
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                                <h3>{category.name}</h3>
                                <p>{category.description}</p>
                                <span>{category.count} products</span>
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && <p className="empty-state">No categories found.</p>}
                </div>

                <div className="content-card">
                    <h3>Create Category</h3>
                    <p className="page-description">Add a new product category.</p>

                    <form className="stack-form" onSubmit={addCategory}>
                        <label>Category Name</label>
                        <input required value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="e.g. Electronics" />

                        <label>Description</label>
                        <textarea rows="4" value={description}
                            onChange={e => setDescription(e.target.value)}
                            placeholder="Describe this category..." />

                        <button className="primary-button" type="submit">
                            <Plus size={18} /> Create Category
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
