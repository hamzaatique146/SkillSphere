
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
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

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      if (response.data.success) {
        login(response.data.token);
        navigate("/dashboard");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Invalid email or password!"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <Link to="/" className="auth-logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="login-content">
          <div className="login-badge">
            ✦ WELCOME BACK TO SKILLSPHERE
          </div>

          <h1>
            Continue Your
            <br />
            <span>Learning Journey.</span>
          </h1>

          <p>
            Your next achievement is just one step away.
            Login to access your student dashboard and
            continue developing your skills.
          </p>

          <div className="login-benefits">
            <div>✓ Access your personal dashboard</div>
            <div>✓ Explore learning opportunities</div>
            <div>✓ Continue your learning journey</div>
          </div>

          <div className="login-visual">
            <div className="login-visual-icon">💻</div>
            <div>
              <strong>Keep Moving Forward</strong>
              <small>Every skill brings you closer to success.</small>
            </div>
          </div>
        </div>

        <div className="login-footer">
          © 2026 SkillSphere. All Rights Reserved.
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="login-heading">
            <span>STUDENT PORTAL</span>
            <h2>Welcome Back!</h2>
            <p>Enter your account details to continue.</p>
          </div>

          {message && (
            <div className="login-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="login-input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="login-input-group">
              <div className="login-password-label">
                <label>Password</label>

                <Link to="/forgot-password">
                  Forgot Password?
                </Link>
              </div>

              <div className="login-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? "Signing In..." : "Login to Account →"}
            </button>
          </form>

          <div className="login-register">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </div>

          <div className="login-home">
            <Link to="/">← Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
