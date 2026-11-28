import "./ChangePassword.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setMessage("New passwords do not match!");
      return;
    }

    if (formData.newPassword.length < 6) {
      setMessage("New password must be at least 6 characters!");
      return;
    }

    if (formData.currentPassword === formData.newPassword) {
      setMessage("New password must be different from current password!");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        "http://localhost:5000/api/auth/change-password",
        {
          currentPassword: formData.currentPassword,
          newPassword: formData.newPassword,
          confirmPassword: formData.confirmPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMessage(
        response.data.message || "Password changed successfully!"
      );

      localStorage.removeItem("token");

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to change password!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="change-page">

      <div className="change-left">

        <Link to="/" className="auth-logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="change-content">

          <div className="change-badge">
            ✦ ACCOUNT SECURITY
          </div>

          <div className="change-illustration">🛡️</div>

          <h1>
            Protect Your
            <br />
            <span>Student Account.</span>
          </h1>

          <p>
            Keep your account secure by regularly updating
            your password. Choose a strong password that
            is difficult for others to guess.
          </p>

          <div className="change-benefits">
            <div>✓ Verify your current password</div>
            <div>✓ Create a strong new password</div>
            <div>✓ Protect your learning account</div>
          </div>

        </div>

        <div className="change-footer">
          © 2026 SkillSphere. All Rights Reserved.
        </div>

      </div>

      <div className="change-right">

        <div className="change-card">

          <div className="change-card-icon">🔑</div>

          <div className="change-heading">
            <span>UPDATE YOUR SECURITY</span>
            <h2>Change Password</h2>
            <p>Enter your current and new password below.</p>
          </div>

          {message && (
            <div className="change-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="change-input-group">
              <label>Current Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="currentPassword"
                placeholder="Enter current password"
                value={formData.currentPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="change-input-group">
              <label>New Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="newPassword"
                placeholder="Enter new password"
                value={formData.newPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            <div className="change-input-group">
              <label>Confirm New Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm new password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <label className="change-show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) => setShowPassword(e.target.checked)}
              />
              Show Passwords
            </label>

            <button
              type="submit"
              className="change-submit"
              disabled={loading}
            >
              {loading ? "Updating Password..." : "Update Password →"}
            </button>

          </form>

          <div className="change-back">
            <Link to="/dashboard">← Back to Dashboard</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ChangePassword;
