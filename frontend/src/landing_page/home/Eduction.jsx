import React from "react";
import { FaBookOpen, FaChalkboardTeacher, FaVideo, FaPodcast } from "react-icons/fa";
import "@/landing_page/home/Eduction.css";

function Education() {
  return (
    <section className="education-section">
      <div className="education-container">
        {/* Heading */}
        <h2>Learn Smart Investing</h2>
        <p>
          Explore our free educational resources to master trading and investing
          with confidence.
        </p>

        {/* Grid Section */}
        <div className="education-grid">
          {/* Card 1 */}
          <div className="edu-card">
            <FaBookOpen className="edu-icon" />
            <h3>Investing Guide</h3>
            <p>
              A beginner-friendly, structured series to understand investing step
              by step.
            </p>
            <a href="#" className="edu-btn">
              Start Learning
            </a>
          </div>

          {/* Card 2 */}
          <div className="edu-card">
            <FaChalkboardTeacher className="edu-icon" />
            <h3>Trading Strategies</h3>
            <p>
              In-depth insights and techniques to become a better intraday or
              F&O trader.
            </p>
            <a href="#" className="edu-btn">
              Explore Strategies
            </a>
          </div>

          {/* Card 3 */}
          <div className="edu-card">
            <FaVideo className="edu-icon" />
            <h3>Video Tutorials</h3>
            <p>
              Visual walkthroughs of charts and graphs visualize, orders, tools, and market analysis.
            </p>
            <a href="#" className="edu-btn">
              Watch Now
            </a>
          </div>

          {/* Card 4 */}
          <div className="edu-card">
            <FaPodcast className="edu-icon" />
            <h3>Investor Podcasts</h3>
            <p>
              Listen to market leaders and analysts share insights on investing
              trends.
            </p>
            <a href="#" className="edu-btn">
              Listen Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
