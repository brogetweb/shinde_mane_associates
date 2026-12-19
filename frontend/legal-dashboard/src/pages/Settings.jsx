import { useState } from "react";
import { Moon, Sun, ShieldCheck, UserRound } from "lucide-react";

export default function Settings() {
  const [theme, setTheme] = useState(
    localStorage.getItem("dashboardTheme") || "light"
  );

  const changeTheme = (value) => {
    setTheme(value);
    localStorage.setItem("dashboardTheme", value);

    // Apply the selected theme immediately.
    document.querySelector(".dashboard-shell")?.classList.remove(
      "theme-light",
      "theme-dark"
    );
    document.querySelector(".dashboard-shell")?.classList.add(`theme-${value}`);
  };

  return (
    <section className="page-section">
      <div className="page-heading-row">
        <div>
          <p className="page-eyebrow">PREFERENCES</p>
          <h1>Settings</h1>
          <p className="page-description">
            Manage your dashboard preferences.
          </p>
        </div>
      </div>

      <div className="settings-grid">
        <article className="panel settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <Sun size={20} />
            </div>
            <div>
              <h2>Appearance</h2>
              <p>Choose how your workspace looks.</p>
            </div>
          </div>

          <div className="theme-options">
            <button
              className={`theme-option ${theme === "light" ? "selected" : ""}`}
              onClick={() => changeTheme("light")}
            >
              <Sun size={20} />
              <span>Light Theme</span>
            </button>

            <button
              className={`theme-option ${theme === "dark" ? "selected" : ""}`}
              onClick={() => changeTheme("dark")}
            >
              <Moon size={20} />
              <span>Dark Theme</span>
            </button>
          </div>
        </article>

        <article className="panel settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <UserRound size={20} />
            </div>
            <div>
              <h2>Administrator</h2>
              <p>Account information.</p>
            </div>
          </div>

          <div className="settings-info">
            <span>Account type</span>
            <strong>Administrator</strong>
          </div>

          <div className="settings-info">
            <span>Access</span>
            <strong>Authorised dashboard access</strong>
          </div>
        </article>

        <article className="panel settings-card">
          <div className="settings-card-heading">
            <div className="settings-icon">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h2>Security</h2>
              <p>Dashboard access information.</p>
            </div>
          </div>

          <p className="settings-note">
            Your dashboard uses the authentication token returned by your
            NestJS login endpoint. Keep your administrator credentials private.
          </p>
        </article>
      </div>
    </section>
  );
}