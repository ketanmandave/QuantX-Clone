import React from "react";
import "@/landing_page/home/Award.css";

function Award() {
  return (
    <section className="award-section">
      <div className="award-container">
        {/* Left Image */}
        <div className="award-image">
          <img src="media/images/largestBroker.svg" alt="Global Recognition" />
        </div>

        {/* Right Content */}
        <div className="award-text">
          <h2>#1 Trusted Broker in the World</h2>
          <p className="description">
            Recognized globally for empowering millions of users with secure,
            seamless, and innovative financial trading solutions.
          </p>

          {/* Award Lists */}
          <div className="award-lists">
            <ul>
              <li>Futures & Options</li>
              <li>Commodities</li>
              <li>Currency Trading</li>
            </ul>
            <ul>
              <li>Equity & IPOs</li>
              <li>Mutual Funds</li>
              <li>Global Investments</li>
            </ul>
          </div>

          {/* Press Logos */}
          <div className="press-logos">
            <img src="media/images/pressLogos.png" alt="Media Partners" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Award;
