import { NavLink } from "react-router-dom";
import { Scale, LogOut, X } from "lucide-react";
import { navigationItems } from "../../data/navigation";

export default function Sidebar({ open, onClose, onLogout }) {
  return (
    <>
      {open && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-symbol">
            <Scale size={24} />
          </div>

          <div className="brand-text">
            <h2>Shinde & Mane</h2>
            <span>ASSOCIATES</span>
          </div>

          <button
            className="sidebar-close icon-btn"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `sidebar-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <Scale size={19} />
            <div>
              <strong>Legal Workspace</strong>
              <span>Manage your practice</span>
            </div>
          </div>

          <button className="sidebar-logout" onClick={onLogout}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}