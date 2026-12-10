
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    Tags,
    ShoppingCart,
    Receipt,
    ChartNoAxesCombined,
    Settings,
    Store,
    ChevronLeft,
} from "lucide-react";

const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: Package },
    { name: "Categories", path: "/categories", icon: Tags },
    { name: "Sales", path: "/sales", icon: ShoppingCart },
    { name: "Expenses", path: "/expenses", icon: Receipt },
    { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
];

export default function Sidebar({ collapsed, setCollapsed }) {
    return (
        <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <Store size={23} />
                </div>

                {!collapsed && (
                    <div className="brand-name">
                        <h2>BizTrack</h2>
                        <span>Business Management</span>
                    </div>
                )}
            </div>

            <div className="sidebar-section">
                {!collapsed && <p className="sidebar-label">WORKSPACE</p>}

                <nav className="sidebar-nav">
                    {navigation.map(({ name, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                            title={collapsed ? name : ""}
                        >
                            <Icon size={19} />
                            {!collapsed && <span>{name}</span>}
                        </NavLink>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `nav-link ${isActive ? "active" : ""}`
                    }
                >
                    <Settings size={19} />
                    {!collapsed && <span>Settings</span>}
                </NavLink>

                <button
                    className="collapse-button"
                    onClick={() => setCollapsed(!collapsed)}
                >
                    <ChevronLeft
                        size={18}
                        className={collapsed ? "rotate-icon" : ""}
                    />
                    {!collapsed && <span>Collapse sidebar</span>}
                </button>
            </div>
        </aside>
    );
}
