
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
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

    if (formData.fullName.trim().length < 3) {
      setMessage("Full name must be at least 3 characters!");
      return;
    }

    if (!formData.email.trim()) {
      setMessage("Email is required!");
      return;
    }

    if (formData.password.length < 6) {
      setMessage("Password must be at least 6 characters!");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
          confirmPassword: formData.confirmPassword
        }
      );

      setMessage(
        response.data.message || "Registration successful!"
      );

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed! Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      {/* LEFT SIDE */}
      <div className="register-left">

        <Link to="/" className="auth-logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="register-content">

          <div className="register-badge">
            ✦ JOIN THE LEARNING COMMUNITY
          </div>

          <h1>
            Start Your
            <br />
            <span>Success Journey.</span>
          </h1>

          <p>
            Create your student account and unlock
            opportunities to learn, grow and develop
            professional skills with SkillSphere.
          </p>

          <div className="register-benefits">
            <div>✓ Create your personal student account</div>
            <div>✓ Access your learning dashboard</div>
            <div>✓ Explore available courses</div>
          </div>

          <div className="register-visual">
            <div className="register-visual-icon">🎓</div>
            <div>
              <strong>Your Future Starts Here</strong>
              <small>Learn today. Lead tomorrow.</small>
            </div>
          </div>

        </div>

        <div className="register-footer">
          © 2026 SkillSphere. All Rights Reserved.
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="register-right">

        <div className="register-card">

          <div className="register-heading">
            <span>STUDENT REGISTRATION</span>
            <h2>Create Account</h2>
            <p>Fill in your details to join SkillSphere.</p>
          </div>

          {message && (
            <div className="register-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <div className="register-input-group">
              <label>Full Name</label>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                minLength="3"
                required
              />
            </div>

            {/* EMAIL */}
            <div className="register-input-group">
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

            {/* PASSWORD */}
            <div className="register-input-group">
              <label>Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="register-input-group">
              <label>Confirm Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                minLength="6"
                required
              />
            </div>

            {/* SHOW PASSWORD */}
            <label className="register-show-password">
              <input
                type="checkbox"
                checked={showPassword}
                onChange={(e) =>
                  setShowPassword(e.target.checked)
                }
              />
              Show Password
            </label>

            {/* SUBMIT */}
            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          <div className="register-login">
            Already have an account?
            <Link to="/login"> Login Here</Link>
          </div>

          <div className="register-home">
            <Link to="/">← Back to Home</Link>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
