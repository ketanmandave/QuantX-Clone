import React from "react";
import "@/landing_page/home/Pricing.css";

function Pricing() {
  return (
    <section className="pricing-section">
      <div className="pricing-container">
        {/* Section Heading */}
        <h2>Simple & Transparent Pricing</h2>
        <p>
          No hidden fees. No surprises. Just flat, fair pricing that puts you
          first.
        </p>

        {/* Pricing Cards */}
        <div className="pricing-grid">
          {/* Card 1 */}
          <div className="price-card highlight">
            <h3>₹0</h3>
            <p className="sub">Free for equity delivery & mutual funds</p>
            <ul>
              <li>No brokerage on long-term investments</li>
              <li>Zero charges for direct mutual funds</li>
            </ul>
            <button className="pricing-btn">Start for Free</button>
          </div>

          {/* Card 2 */}
          <div className="price-card">
            <h3>₹20</h3>
            <p className="sub">Flat per order for intraday, F&O & more</p>
            <ul>
              <li>Fixed cost trading</li>
              <li>No percentage-based charges</li>
            </ul>
            <button className="pricing-btn outline">See Details</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
