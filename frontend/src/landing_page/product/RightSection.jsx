import React from 'react';
import '@/landing_page/product/Rightsection.css';

function RightSection({ imageURL, productName, productDescription, learnMore }) {
    return (
        <div className="container right-section p-5 mt-5">
            <div className="right-section-content">
                <div className="right-text">
                    <h2>{productName}</h2>
                    <p>{productDescription}</p>
                    <a href={learnMore || "#"} className="learn-link">
                        Learn More <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
                <div className="right-image">
                    <img src={imageURL} alt={productName} />
                </div>
            </div>
        </div>
    );
}

export default RightSection;
