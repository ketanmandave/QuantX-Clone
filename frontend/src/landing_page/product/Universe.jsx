import React from 'react';
import { Link } from 'react-router-dom';
import '@/landing_page/product/Universe.css';

function Universe() {
    const partners = [
        { img: "media/images/smallcaseLogo.png", desc: "Advanced options trading platform with strategy creation and in-depth analytics." },
        { img: "media/images/zerodhaFundhouse.png", desc: "Invest with confidence using powerful insights and long-term strategies." },
        { img: "media/images/streakLogo.png", desc: "Automate your trades with intelligent backtesting and real-time tracking." },
        { img: "media/images/sensibullLogo.svg", desc: "Analyze market data, open interest, and more for precise decision-making." },
        { img: "media/images/goldenpiLogo.png", desc: "Diversify into bonds and fixed income products seamlessly." },
        { img: "media/images/dittoLogo.png", desc: "Plan your insurance smartly with data-driven recommendations." }
    ];

    return (
        <div className="universe-wrapper container mt-5">
            <div className="text-center mb-5">
                <h2 className="universe-title">The Investment Universe</h2>
                <p className="universe-subtitle">Enhance your trading and investing with our trusted partner platforms</p>
            </div>

            <div className="row g-4">
                {partners.map((partner, index) => (
                    <div className="col-12 col-md-6 col-lg-4" key={index}>
                        <div className="universe-card">
                            <img src={partner.img} alt="Partner logo" className="universe-img" />
                            <p className="universe-desc">{partner.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center mt-5">
                <Link to="/signup" className="universe-btn">
                    Signup for Free <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>
        </div>
    );
}

export default Universe;
