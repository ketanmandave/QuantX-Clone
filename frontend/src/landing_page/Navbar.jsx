import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import "@/landing_page/Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // ✅ Close menu automatically on route change
  useEffect(() => {
    setIsMenuOpen(false);
    document.body.style.overflow = "auto"; // Re-enable scrolling
  }, [location.pathname]);

  // ✅ Disable background scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isMenuOpen]);

  return (
    <header className="main-navbar">
      <div className="navbar-content">
        {/* LOGO */}
        <NavLink to="/" className="brand">
          <img
            src="/media/images/QuantX.jpg"
            alt="QuantX Logo"
            style={{ height: "80px", width: "200px", borderRadius: "50px" }}
          />
        </NavLink>

        {/* Hamburger */}
        <div
          className={`hamburger ${isMenuOpen ? "active" : ""}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* NAV LINKS */}
        <nav className={`nav-links ${isMenuOpen ? "open" : ""}`}>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            About
          </NavLink>

          <NavLink
            to="/product"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Product
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Pricing
          </NavLink>

          <NavLink
            to="/support"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Support
          </NavLink>

          <NavLink
            to="/signup"
            className={({ isActive }) =>
              isActive ? "btn-primary active" : "btn-primary"
            }
          >
            Sign Up
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
