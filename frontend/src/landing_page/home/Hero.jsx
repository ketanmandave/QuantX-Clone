import React from "react";
import "@/landing_page/home/Hero.css";

function Hero() {
  return (
    <section className="hero-section mt-12">
      <div className="hero-content">
        {/* Left Text Section */}
        <div className="hero-text">
          <h1>Trade Smarter, Grow Faster</h1>
          <p>
            Your modern gateway to stocks, ETFs, crypto, and more. Empowering
            your financial journey with technology and trust.
          </p>
          <button className="cta-button">Get Started</button>
        </div>

        {/* Right Image Section */}
        <div className="hero-image">
          <img src="media/images/landing.png" alt="Hero visual" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
