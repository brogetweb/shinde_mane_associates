import { Menu, Sun, Moon, Bell, Search } from "lucide-react";

export default function Header({
  user,
  theme,
  onToggleTheme,
  onMenuClick
}) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="icon-btn menu-button"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <Menu size={21} />
        </button>

        <div className="topbar-search">
          <Search size={17} />
          <input placeholder="Search your workspace..." />
          <kbd>⌘ K</kbd>
        </div>
      </div>

      <div className="topbar-right">
        <button
          className="icon-btn theme-toggle"
          onClick={onToggleTheme}
          title="Toggle theme"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button className="icon-btn notification-button" title="Notifications">
          <Bell size={19} />
          <span />
        </button>

        <div className="user-profile">
          <div className="user-avatar">
            {(user?.name || user?.email || "A").charAt(0).toUpperCase()}
          </div>

          <div className="user-info">
            <strong>{user?.name || "Administrator"}</strong>
            <span>{user?.email || "Admin Account"}</span>
          </div>
        </div>
      </div>
    </header>
  );
}