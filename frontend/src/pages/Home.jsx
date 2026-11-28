
import { Link } from "react-router-dom";

const courses = [
  {
    icon: "💻",
    title: "Web Development",
    description: "Learn HTML, CSS, JavaScript and React to build modern websites.",
    tag: "Frontend"
  },
  {
    icon: "⚙️",
    title: "Backend Development",
    description: "Master Node.js, Express.js, MongoDB and REST APIs.",
    tag: "Backend"
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description: "Learn modern interface design and create amazing user experiences.",
    tag: "Design"
  }
];

function Home() {
  return (
    <div className="home-page">

      <nav className="navbar">
        <Link to="/" className="logo">
          Skill<span>Sphere</span>.
        </Link>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#about">About</a>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-button">
            Get Started
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-tag">
            ✦ YOUR FUTURE STARTS HERE
          </div>

          <h1>
            Build Skills.
            <br />
            Shape Your <span>Future.</span>
          </h1>

          <p>
            Discover new technologies, improve your skills and
            learn everything you need to build a successful future
            with SkillSphere.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn">
              Start Learning →
            </Link>

            <Link to="/login" className="outline-btn">
              Student Login
            </Link>
          </div>

          <div className="hero-points">
            <span>✓ Learn at your own pace</span>
            <span>✓ Access your student dashboard</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>

          <div className="code-window">
            <div className="window-header">
              <div className="window-dots">
                <i></i><i></i><i></i>
              </div>
              <span>skillsphere.jsx</span>
            </div>

            <div className="code-content">
              <p><span>01</span> <b>const</b> future = {"{"}</p>
              <p><span>02</span> &nbsp; skills: <em>"Development"</em>,</p>
              <p><span>03</span> &nbsp; learning: <em>"Continuous"</em>,</p>
              <p><span>04</span> &nbsp; success: <strong>true</strong></p>
              <p><span>05</span> {"}"}</p>
              <br />
              <p><span>06</span> <b>startLearning</b>(future);</p>
            </div>

            <div className="code-bottom">
              <span>● All systems ready</span>
              <span>100% Learning</span>
            </div>
          </div>

          <div className="floating-box floating-top">
            <span>🚀</span>
            <div>
              <strong>Keep Growing</strong>
              <small>Build your future</small>
            </div>
          </div>

          <div className="floating-box floating-bottom">
            <span>💻</span>
            <div>
              <strong>Learn Coding</strong>
              <small>One step at a time</small>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div><h2>03+</h2><p>Learning Categories</p></div>
        <div><h2>24/7</h2><p>Learn Anytime</p></div>
        <div><h2>100%</h2><p>Learning Focus</p></div>
      </section>

      <section className="courses-section" id="courses">
        <div className="section-heading">
          <span>EXPLORE AND LEARN</span>
          <h2>Discover Our <span>Courses</span></h2>
          <p>Develop practical skills and take your knowledge to the next level.</p>
        </div>

        <div className="course-grid">
          {courses.map((course) => (
            <div className="course-card" key={course.title}>
              <div className="course-icon">{course.icon}</div>
              <span className="course-tag">{course.tag}</span>
              <h3>{course.title}</h3>
              <p>{course.description}</p>
              <Link to="/register">Explore Course →</Link>
            </div>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-symbol">✦</div>
        <div>
          <span>WHY SKILLSPHERE?</span>
          <h2>Your Learning Journey, Your Way.</h2>
          <p>
            Create your account, access your personal student
            dashboard and continue learning from anywhere.
          </p>
          <Link to="/register" className="primary-btn">
            Join SkillSphere →
          </Link>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Build Your Future?</h2>
        <p>Start learning today and turn your goals into achievements.</p>
        <Link to="/register" className="primary-btn">
          Create Your Account →
        </Link>
      </section>

      <footer className="footer">
        <h2>Skill<span>Sphere</span>.</h2>
        <p>Learn New Skills. Build Your Future.</p>
        <small>© 2026 SkillSphere. All Rights Reserved.</small>
      </footer>

    </div>
  );
}

export default Home;
