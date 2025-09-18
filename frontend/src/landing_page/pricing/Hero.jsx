import React from "react";
import "@/landing_page/pricing/Hero.css";

function Hero() {
  return (
    <div className="container pricing-hero">
      {/* Header Section */}
      <div className="pricing-header">
        <h2>Charges</h2>
        <h4>Transparent pricing, no hidden fees</h4>
      </div>

      {/* Pricing Cards */}
      <div className="pricing-cards">
        {[
          {
            img: "media/images/pricing0.svg",
            title: "Free Equity Delivery",
            text: "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage."
          },
          {
            img: "media/images/pricingMF.svg",
            title: "Intraday and F&O Trades",
            text: "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades."
          },
          {
            img: "media/images/intradayTrades.svg",
            title: "Free Direct MF",
            text: "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges."
          }
        ].map((card, index) => (
          <div className="pricing-card" key={index}>
            <img src={card.img} alt={card.title} />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </div>
        ))}
      </div>

      {/* CTA Section */}
      <div className="pricing-cta">
        <h2>Open an Account Today</h2>
        <p>
          Modern platform to invest in stocks, derivatives, mutual funds, and
          more.
        </p>
        <button className="signup-btn">Sign Up Now</button>
      </div>
    </div>
  );
}

export default Hero;
