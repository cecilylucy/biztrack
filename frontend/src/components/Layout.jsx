
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function Layout() {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="app-layout">
            <div className={mobileOpen ? "sidebar-mobile-open" : ""}>
                <Sidebar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                />
            </div>

            {mobileOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            <main className={`main-area ${collapsed ? "expanded" : ""}`}>
                <Topbar
                    toggleSidebar={() => setMobileOpen(!mobileOpen)}
                />

                <div className="page-content">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
