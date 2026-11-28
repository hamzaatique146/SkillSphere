
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const courses = [
    {
      id: 1,
      icon: "💻",
      category: "FRONTEND DEVELOPMENT",
      title: "Web Development",
      description: "Learn HTML, CSS, JavaScript and React to build modern websites.",
      progress: 0,
      level: "Beginner",
      duration: "8 Weeks",
      color: "purple"
    },
    {
      id: 2,
      icon: "⚙️",
      category: "BACKEND DEVELOPMENT",
      title: "Backend Development",
      description: "Explore Node.js, Express APIs and MongoDB database concepts.",
      progress: 0,
      level: "Intermediate",
      duration: "10 Weeks",
      color: "blue"
    },
    {
      id: 3,
      icon: "🎨",
      category: "DESIGN",
      title: "UI/UX Design",
      description: "Understand user experience and design beautiful interfaces.",
      progress: 0,
      level: "Beginner",
      duration: "6 Weeks",
      color: "pink"
    }
  ];

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await axios.get(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const profile =
          response.data.student ||
          response.data.data ||
          response.data;

        setStudent(profile);
      } catch (error) {
        logout();
        navigate("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!student) return null;

  const firstName = student.fullName
    ? student.fullName.split(" ")[0]
    : "Student";

  return (
    <div className="dashboard-page">

      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="sidebar-section-title">MAIN MENU</div>

        <nav className="sidebar-nav">
          <Link to="/dashboard" className="sidebar-link active">
            <span>▦</span> Dashboard
          </Link>

          <a href="#courses" className="sidebar-link">
            <span>▣</span> My Courses
          </a>

          <a href="#overview" className="sidebar-link">
            <span>◷</span> Overview
          </a>
        </nav>

        <div className="sidebar-section-title">ACCOUNT</div>

        <nav className="sidebar-nav">
          <Link to="/profile" className="sidebar-link">
            <span>👤</span> My Profile
          </Link>

          <Link to="/change-password" className="sidebar-link">
            <span>⚙</span> Change Password
          </Link>

          <button
            className="sidebar-link sidebar-logout"
            onClick={handleLogout}
          >
            <span>↪</span> Logout
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help-icon">?</div>
          <strong>Need Help?</strong>
          <p>Keep learning and growing with SkillSphere.</p>
        </div>

      </aside>

      <main className="dashboard-main">

        <header className="dashboard-topbar">
          <div>
            <span className="dashboard-breadcrumb">
              PAGES / DASHBOARD
            </span>
            <h2>Student Dashboard</h2>
          </div>

          <Link to="/profile" className="dashboard-user">
            <div className="dashboard-user-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{student.fullName}</strong>
              <span>Student Account</span>
            </div>
          </Link>
        </header>

        <section className="dashboard-welcome">
          <div className="welcome-content">
            <span className="welcome-label">
              ✦ YOUR LEARNING SPACE
            </span>

            <h1>
              Welcome back, <span>{firstName}!</span>
            </h1>

            <p>
              Every expert was once a beginner. Continue your
              learning journey and build skills for your future.
            </p>

            <a href="#courses" className="welcome-button">
              Explore Courses →
            </a>
          </div>

          <div className="welcome-art">
            <div className="welcome-circle">
              <span>🎓</span>
            </div>

            <div className="welcome-floating-card">
              <span>🚀</span>
              <div>
                <strong>Keep Growing</strong>
                <small>Your future starts here</small>
              </div>
            </div>

            <div className="welcome-orbit orbit-one"></div>
            <div className="welcome-orbit orbit-two"></div>
          </div>
        </section>

        <section className="dashboard-stats" id="overview">

          <div className="dashboard-stat-card">
            <div className="stat-icon purple-icon">▣</div>
            <div>
              <span>Available Courses</span>
              <h3>03</h3>
              <small>Courses to explore</small>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon blue-icon">◷</div>
            <div>
              <span>Learning Hours</span>
              <h3>00</h3>
              <small>Start learning today</small>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="stat-icon pink-icon">♧</div>
            <div>
              <span>Completed Courses</span>
              <h3>00</h3>
              <small>Your achievements</small>
            </div>
          </div>

        </section>

        <section className="dashboard-courses" id="courses">

          <div className="dashboard-section-heading">
            <div>
              <span>LEARN SOMETHING NEW</span>
              <h2>Explore Available Courses</h2>
              <p>Choose a course and start building your skills.</p>
            </div>

            <span className="course-count">03 COURSES</span>
          </div>

          <div className="dashboard-course-grid">

            {courses.map((course) => (
              <div
                className="dashboard-course-card"
                key={course.id}
              >
                <div className={`course-visual ${course.color}`}>
                  <div className="course-visual-icon">
                    {course.icon}
                  </div>

                  <span>SKILLSPHERE COURSE</span>
                  <div className="course-visual-decoration"></div>
                </div>

                <div className="dashboard-course-info">

                  <span className="course-category">
                    {course.category}
                  </span>

                  <h3>{course.title}</h3>
                  <p>{course.description}</p>

                  <div className="course-meta">
                    <span>◉ {course.level}</span>
                    <span>◷ {course.duration}</span>
                  </div>

                  <div className="course-progress-heading">
                    <span>Course Progress</span>
                    <strong>{course.progress}%</strong>
                  </div>

                  <div className="course-progress-bar">
                    <div style={{ width: `${course.progress}%` }}></div>
                  </div>

                  <button
                    className="course-start-button"
                    onClick={() =>
                      alert("Course lessons will be added in the next step!")
                    }
                  >
                    Start Learning →
                  </button>

                </div>
              </div>
            ))}

          </div>
        </section>

        <section className="dashboard-profile">

          <div className="profile-icon">👤</div>

          <div className="profile-details">
            <span>YOUR ACCOUNT</span>
            <h3>Student Profile</h3>
            <p>{student.fullName}</p>
            <small>{student.email}</small>
          </div>

          <Link to="/profile" className="profile-security-link">
            View My Profile →
          </Link>

        </section>

        <footer className="dashboard-footer">
          © 2026 SkillSphere. Learn Today. Lead Tomorrow.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
