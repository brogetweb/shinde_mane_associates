
import { useState } from "react";
import { LockKeyhole, ShieldCheck } from "lucide-react";
import { changeAdminPassword } from "../services/api";

export default function ChangePassword() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const response = await changeAdminPassword({
        currentPassword,
        newPassword,
      });

      setMessage(response?.message || "Password changed successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to change password. Please check your current password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="change-password-page">
      <div className="change-password-header">
        <div>
          <span className="change-password-eyebrow">
            ACCOUNT SECURITY
          </span>

          <h1>Change Password</h1>

          <p>
            Update your administrator account password.
          </p>
        </div>

        <div className="change-password-header-icon">
          <ShieldCheck size={27} />
        </div>
      </div>

      <div className="change-password-card">
        <div className="change-password-card-heading">
          <h2>Update Password</h2>
          <p>
            Enter your current password and choose a new secure password.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="change-password-field">
            <label>Current Password</label>

            <div className="change-password-input">
              <LockKeyhole size={19} />
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>

          <div className="change-password-field">
            <label>New Password</label>

            <div className="change-password-input">
              <LockKeyhole size={19} />
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </div>

            <small>Use at least 8 characters.</small>
          </div>

          <div className="change-password-field">
            <label>Confirm New Password</label>

            <div className="change-password-input">
              <LockKeyhole size={19} />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                minLength={8}
                autoComplete="new-password"
                required
              />
            </div>
          </div>

          {message && (
            <div className="change-password-success">
              {message}
            </div>
          )}

          {error && (
            <div className="change-password-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="change-password-submit"
            disabled={loading}
          >
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      </div>

      <div className="change-password-security-note">
        <ShieldCheck size={19} />
        <span>
          Keep your administrator password confidential and secure.
        </span>
      </div>
    </div>
  );
}
