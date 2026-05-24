import "./Home.css";
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="home">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">TaskManager</div>

        <div className="nav-links">


          {/* ✅ LOGIN LINK */}
          <Link to="/login" style={{ textDecoration: "none", color: "black" }}>
            Log in
          </Link>

          {/* ✅ REGISTER LINK */}
          <Link to="/register">
            <button className="start-btn">
              Start for free
            </button>
          </Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-left">
          <p className="tagline">
            Organize your work too,with Clarity
          </p>

          <h1>
            A home for your tasks.
          </h1>

          <p className="desc">
          Give yourself a dedicated space to manage tasks, stay organized, and keep track of everything — all in one simple and powerful dashboard.
          </p>

          {/* ✅ CTA BUTTON → REGISTER */}
          <Link to="/register">
            <button className="primary-btn">
              Get Started
            </button>
          </Link>
        </div>

        <div className="hero-right">
          <img
            src="https://i.pinimg.com/736x/09/ab/cc/09abcca0eea3e28c1911e04aa9bb4632.jpg"
            alt="dashboard"
          />
        </div>
      </div>
    </div>
  );
}

export default Landing;