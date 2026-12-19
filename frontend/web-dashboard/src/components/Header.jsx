
import { Bell, UserCircle } from 'lucide-react';

export default function Header({ title }) {
  let admin = {};

  try {
    admin = JSON.parse(
      localStorage.getItem('adminUser') || '{}'
    );
  } catch {
    admin = {};
  }

  return (
    <header className="dashboard-header">

      <div>
        <h1>{title}</h1>
        <p>Manage your public website content</p>
      </div>

      <div className="header-actions">
        <button className="notification-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="admin-profile">
          <UserCircle size={34} />
          <div>
            <strong>{admin.name || admin.email || 'Administrator'}</strong>
            <span>Admin</span>
          </div>
        </div>
      </div>

    </header>
  );
}
