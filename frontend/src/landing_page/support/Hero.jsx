import React from "react";
import "@/landing_page/support/Hero.css";

function SupportHero() {
  return (
    <section className="support-hero mt-12">
      {/* Top bar */}
      <div className="container support-header">
        <h3>Help & Support</h3>
        <a href="#" className="track-link">
          Track Tickets
        </a>
      </div>

      {/* Main content */}
      <div className="container support-grid">
        {/* Left: Search & Quick Links */}
        <div className="support-left">
          <h2>Find answers quickly or browse help topics to raise a ticket</h2>

          <div className="search-bar">
            <input
              type="text"
              placeholder="Eg. How to activate F&O, why is my order getting rejected..."
            />
            <button>Search</button>
          </div>

          <div className="quick-links">
            <h4>Quick Access</h4>
            <div className="link-list">
              <a href="#">Track account opening</a>
              <a href="#">Track segment activation</a>
              <a href="#">Intraday margins</a>
              <a href="#">Trading platform guide</a>
            </div>
          </div>
        </div>

        {/* Right: Featured */}
        <div className="support-right">
          <h4>Featured Articles</h4>
          <ul>
            <li>
              <a href="#">Current Takeovers and Delisting – January 2024</a>
            </li>
            <li>
              <a href="#">Latest Intraday leverages – MIS & CO</a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default SupportHero;
