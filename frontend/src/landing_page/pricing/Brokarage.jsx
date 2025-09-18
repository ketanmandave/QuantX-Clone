import React from "react";
import "@/landing_page/pricing/brokarage.css";

function Brokarage() {
  return (
    <div className="brokarage-section">
      <h2 className="section-title">Charges Explained</h2>

      <div className="charges-grid">
        {/* Left Column */}
        <div className="charges-column">
          <div className="charge-card">
            <h4>Securities/Commodities Transaction Tax</h4>
            <p>
              Tax by the government when transacting on the exchanges. Charged
              on both buy and sell sides when trading equity delivery. Charged
              only on the selling side when trading intraday or F&O.
            </p>
            <p>
              When trading here, STT/CTT can often be more than the brokerage we
              charge. Important to keep a tab.
            </p>
          </div>

          <div className="charge-card">
            <h4>Transaction / Turnover Charges</h4>
            <p>
              Charged by exchanges (NSE, BSE, MCX) on the value of your
              transactions.
            </p>
            <ul>
              <li>
                BSE revised transaction charges in XC, XD, XT, Z and ZP groups
                to ₹10,000 per crore w.e.f 01.01.2016.
              </li>
              <li>
                Charges in SS and ST groups are ₹1,00,000 per crore of gross
                turnover.
              </li>
              <li>
                Charges for group A, B and other non-exclusive scrips at ₹375
                per crore of turnover from 01.12.2022.
              </li>
              <li>
                Charges in M, MT, TS and MS groups to ₹275 per crore of gross
                turnover.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="charges-column">
          <div className="charge-card">
            <h4>GST</h4>
            <p>
              18% of (brokerage + SEBI charges + transaction charges) as per
              government rules.
            </p>
          </div>

          <div className="charge-card">
            <h4>SEBI Charges</h4>
            <p>
              ₹10 per crore + GST by Securities and Exchange Board of India for
              regulating the markets.
            </p>
          </div>

          <div className="charge-card">
            <h4>DP (Depository Participant) Charges</h4>
            <p>
              ₹15.34 per scrip is charged on the ledger when stocks are sold,
              irrespective of quantity.
            </p>
            <p>
              Female demat account holders get ₹0.25 off the CDSL fee.
              Additional ₹0.25 off for mutual funds & bonds.
            </p>
          </div>

          <div className="charge-card">
            <h4>Pledging Charges</h4>
            <p>
              ₹30 + GST per pledge request per ISIN. Includes AMC (Account
              Maintenance Charges).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Brokarage;
