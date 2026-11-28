
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [resetLink, setResetLink] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setResetLink("");

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/forgot-password",
        { email }
      );

      setMessage(response.data.message || "Password reset request submitted successfully.");

      if (response.data.resetLink) {
        setResetLink(response.data.resetLink);
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to process your request."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-page">

      <div className="forgot-left">

        <Link to="/" className="auth-logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="forgot-content">

          <div className="forgot-badge">
            ✦ ACCOUNT RECOVERY
          </div>

          <div className="forgot-icon">🔐</div>

          <h1>
            Forgot Your
            <br />
            <span>Password?</span>
          </h1>

          <p>
            Don't worry! It happens. Enter your registered email
            address and we will help you reset your password.
          </p>

          <div className="forgot-benefits">
            <div>✓ Secure password recovery</div>
            <div>✓ Time-limited reset link</div>
            <div>✓ Get back to learning quickly</div>
          </div>

        </div>

        <div className="forgot-footer">
          © 2026 SkillSphere. All Rights Reserved.
        </div>

      </div>

      <div className="forgot-right">

        <div className="forgot-card">

          <div className="forgot-card-icon">✉</div>

          <div className="forgot-heading">
            <span>RESET YOUR ACCOUNT</span>
            <h2>Recover Password</h2>
            <p>
              Enter the email address associated with your student account.
            </p>
          </div>

          {message && (
            <div className="forgot-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="forgot-input-group">
              <label>Email Address</label>

              <input
                type="email"
                placeholder="example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="forgot-submit"
              disabled={loading}
            >
              {loading ? "Sending Request..." : "Send Reset Link →"}
            </button>

          </form>

          {resetLink && (
            <div className="forgot-reset-link">
              <strong>Development Reset Link:</strong>
              <a href={resetLink}>
                Open Password Reset Page →
              </a>
            </div>
          )}

          <div className="forgot-login">
            Remember your password?
            <Link to="/login"> Back to Login</Link>
          </div>

          <div className="forgot-home">
            <Link to="/">← Back to Home</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ForgotPassword;
