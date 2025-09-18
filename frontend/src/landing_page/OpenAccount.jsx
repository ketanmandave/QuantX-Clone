import React from 'react';

function OpenAccount() {
    return (
        <div className="py-5 text-center" style={{ background: "#f0f4ff" }}>
            <div className="container">
                <h1 className="fw-bold mb-3">Open your QuantX Account</h1>
                <p className="fs-5 text-muted">
                    Experience powerful trading, ₹0 investments, and lightning-fast execution.
                </p>
                <button
                    className="btn btn-primary mt-4 px-5 py-3 fs-5"
                    style={{ borderRadius: "30px" }}
                >
                    Get Started Free
                </button>
            </div>
        </div>
    );
}

export default OpenAccount;
