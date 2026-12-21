import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import { resetAdminPassword } from "../services/api";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!token) {
      setError("Password reset token is missing.");
      return;
    }

    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await resetAdminPassword({
        token,
        newPassword,
      });

      setMessage(response?.message || "Password reset successfully.");

      setTimeout(() => {
        navigate("/login", { replace: true });
      }, 1800);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid or expired password reset link."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">B</div>

        <span className="login-eyebrow">ACCOUNT SECURITY</span>

        <h1>Reset Password</h1>
        <p>Create a new password for your administrator account.</p>

        {token ? (
          <form onSubmit={handleSubmit}>
            <label>New Password</label>

            <div className="login-input">
              <LockKeyhole size={18} />
              <input
                type="password"
                placeholder="Enter new password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <label>Confirm Password</label>

            <div className="login-input">
              <LockKeyhole size={18} />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            {message && <div className="login-success">{message}</div>}
            {error && <div className="login-error">{error}</div>}

            <button className="login-submit" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        ) : (
          <div className="login-error">
            Password reset token is missing. Please request a new reset link.
          </div>
        )}

        <div className="login-back">
          <Link to="/login">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}