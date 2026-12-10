
import { Bell, Search, Menu, UserCircle } from "lucide-react";

export default function Topbar({ toggleSidebar }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu"
          onClick={toggleSidebar}
          aria-label="Toggle menu"
        >
          <Menu size={21} />
        </button>

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
          <kbd>Ctrl K</kbd>
        </div>
      </div>

      <div className="topbar-right">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-divider"></div>

        <div className="user-info">
          <div className="avatar">CL</div>
          <div className="user-details">
            <strong>Cecily Lucy</strong>
            <span>Business Owner</span>
          </div>
          <UserCircle size={19} />
        </div>
      </div>
    </header>
  );
}
