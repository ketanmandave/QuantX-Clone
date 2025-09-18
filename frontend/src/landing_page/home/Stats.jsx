import React from 'react';
import '@/landing_page/home/Stats.css';
import { FaHandshake, FaBellSlash, FaRocket, FaPiggyBank } from 'react-icons/fa';

function Stats() {
  return (
    <section className="stats-section">
      <div className="stats-container">
        {/* Intro Section */}
        <div className="stats-intro">
          <h1>Why Millions Trust Us</h1>
          <p>
            We provide a modern, no-noise, no-gimmick approach to investing.
            Here's why users love our platform.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stats-card">
            <FaHandshake className="stats-icon" />
            <h3>Customer First</h3>
            <p>Over 16M users trust our transparent and secure platform for investments.</p>
          </div>
          <div className="stats-card">
            <FaBellSlash className="stats-icon" />
            <h3>No Spam, No Gimmicks</h3>
            <p>We never send spammy notifications — you’re always in control.</p>
          </div>
          <div className="stats-card">
            <FaRocket className="stats-icon" />
            <h3>Powerful Ecosystem</h3>
            <p>Get access to 30+ fintech tools designed for smarter trading.</p>
          </div>
          <div className="stats-card">
            <FaPiggyBank className="stats-icon" />
            <h3>Smarter with Money</h3>
            <p>Our innovations like Nudge & Kill Switch help you invest responsibly.</p>
          </div>
        </div>

        {/* Image & CTA */}
        <div className="stats-image-container">
          <img src="media/images/ecosystem.png" alt="Ecosystem" />
          <div className="cta-links">
            <a href="#">Explore Our Products →</a>
            <a href="#">Try Demo →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
