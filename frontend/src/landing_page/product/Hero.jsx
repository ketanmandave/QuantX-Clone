import React from "react";
import { Link } from "react-router-dom";
import "@/landing_page/product/Hero.css";

function Hero() {
  return (
    <div className="hero-wrapper">
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10">
            <div className="hero-card d-flex flex-column flex-md-row align-items-center">
              <div className="hero-texts text-center text-md-start">
                <h1 className="hero-title">Invest Smarter — Your Portfolio, Reimagined</h1>
                <p className="hero-subtitle">
                  Modern tools, clear insights and faster execution — all in one place.
                </p>
                <div className="hero-cta-wrap">
                  <Link className="btn-hero-cta">
                    Explore products <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
              </div>

              <div className="hero-visual" aria-hidden="true">
                <div className="visual-card">
                  {/* Decorative shapes — no external images required */}
                  <span className="dot dot-1" />
                  <span className="dot dot-2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>      
    </div>
  );
}

export default Hero;
