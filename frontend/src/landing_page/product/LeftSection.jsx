import React from 'react';
import "@/landing_page/product/LeftSection.css";

function LeftSection({ imageURL, productName, productDescription, tryDemo, learnMore, googlePlay, appStore }) {
    return (
        <div className="container left-section p-5 mt-5">
            <div className="left-section-content">
                <div className="left-image">
                    <img src={imageURL} alt={productName} />
                </div>
                <div className="left-text">
                    <h2>{productName}</h2>
                    <p>{productDescription}</p>
                    <div className="left-links">
                        <a href={tryDemo || "#"}>Try Demo <i className="fa-solid fa-arrow-right"></i></a>
                        <a href={learnMore || "#"}>Learn More <i className="fa-solid fa-arrow-right"></i></a>
                    </div>
                    <div className="left-badges">
                        <a href={googlePlay || "#"}>
                            <img src="media/images/googlePlayBadge.svg" alt="Google Play" />
                        </a>
                        <a href={appStore || "#"}>
                            <img src="media/images/appstoreBadge.svg" alt="App Store" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
