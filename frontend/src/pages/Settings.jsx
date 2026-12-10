
import { useState } from "react";
import { Save, Store, User, Bell, ShieldCheck } from "lucide-react";

export default function Settings() {
    const [business, setBusiness] = useState({
        businessName: "Cecily Beauty Store",
        businessType: "Retail",
        email: "business@example.com",
        phone: "0700000000",
        address: "Nairobi, Kenya"
    });

    const [saved, setSaved] = useState(false);

    function handleChange(e) {
        setBusiness({ ...business, [e.target.name]: e.target.value });
        setSaved(false);
    }

    function saveSettings(e) {
        e.preventDefault();
        localStorage.setItem("biztrack_business", JSON.stringify(business));
        setSaved(true);
    }

    return (
        <div>
            <div className="page-heading">
                <div>
                    <p className="breadcrumb">Workspace / Settings</p>
                    <h1>Settings</h1>
                    <p className="page-description">Manage your account and business preferences.</p>
                </div>
            </div>

            <div className="settings-tabs">
                <button className="settings-tab active"><Store size={18} /> Business Profile</button>
                <button className="settings-tab"><User size={18} /> Account</button>
                <button className="settings-tab"><Bell size={18} /> Notifications</button>
                <button className="settings-tab"><ShieldCheck size={18} /> Security</button>
            </div>

            <div className="content-card settings-card">
                <div className="settings-heading">
                    <div>
                        <h3>Business Information</h3>
                        <p>Update the information associated with your business.</p>
                    </div>
                </div>

                <form className="stack-form" onSubmit={saveSettings}>
                    <div className="form-grid">
                        <div>
                            <label>Business Name</label>
                            <input name="businessName" value={business.businessName}
                                onChange={handleChange} required />
                        </div>
                        <div>
                            <label>Business Type</label>
                            <select name="businessType" value={business.businessType}
                                onChange={handleChange}>
                                <option>Retail</option>
                                <option>Wholesale</option>
                                <option>Services</option>
                                <option>Manufacturing</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label>Business Email</label>
                            <input name="email" type="email" value={business.email}
                                onChange={handleChange} />
                        </div>
                        <div>
                            <label>Phone Number</label>
                            <input name="phone" value={business.phone}
                                onChange={handleChange} />
                        </div>
                    </div>

                    <label>Business Address</label>
                    <input name="address" value={business.address}
                        onChange={handleChange} />

                    <div className="modal-actions">
                        {saved && <span className="saved-message">Changes saved locally.</span>}
                        <button type="submit" className="primary-button">
                            <Save size={17} /> Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
