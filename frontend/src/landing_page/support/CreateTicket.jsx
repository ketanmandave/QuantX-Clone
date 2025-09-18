import React from 'react';
import "@/landing_page/support/CreateTicket.css";

function CreateTicket() {
  return (
    <section className="create-ticket">
      <div className="container">
        <h1 className="section-title">
          To create a ticket, select a relevant topic
        </h1>

        <div className="ticket-grid">
          {/* Column 1 */}
          <div className="ticket-card">
            <h4><i className="fa fa-user-plus me-2"></i>Account Opening</h4>
            <a href="#">Online account opening</a>
            <a href="#">Document upload issues</a>
            <a href="#">Rejected applications</a>
            <a href="#">Offline account setup</a>
            <a href="#">Changing mobile/email</a>
            <a href="#">NRI account opening</a>
          </div>

          {/* Column 2 */}
          <div className="ticket-card">
            <h4><i className="fa fa-line-chart me-2"></i>Trading & Orders</h4>
            <a href="#">Order rejections</a>
            <a href="#">Bracket/Cover orders</a>
            <a href="#">Options trading</a>
            <a href="#">F&O activation</a>
            <a href="#">Market hours & settlement</a>
          </div>

          {/* Column 3 */}
          <div className="ticket-card">
            <h4><i className="fa fa-university me-2"></i>Banking & Payments</h4>
            <a href="#">Adding bank account</a>
            <a href="#">Fund withdrawal delays</a>
            <a href="#">UPI payment failed</a>
            <a href="#">Charges and deductions</a>
            <a href="#">Refund not received</a>
          </div>

          {/* Column 4 */}
          <div className="ticket-card">
            <h4><i className="fa fa-lock me-2"></i>Security & Login</h4>
            <a href="#">Forgot password</a>
            <a href="#">2FA issues</a>
            <a href="#">Account locked</a>
            <a href="#">Change mobile/email</a>
            <a href="#">Suspicious activity</a>
          </div>

          {/* Column 5 */}
          <div className="ticket-card">
            <h4><i className="fa fa-desktop me-2"></i>Platforms</h4>
            <a href="#">Kite web not loading</a>
            <a href="#">Mobile app issues</a>
            <a href="#">Console reports missing</a>
            <a href="#">Smallcase integration</a>
            <a href="#">Third-party tools</a>
          </div>

          {/* Column 6 */}
          <div className="ticket-card">
            <h4><i className="fa fa-info-circle me-2"></i>General Queries</h4>
            <a href="#">Why was my order rejected?</a>
            <a href="#">How to activate F&O?</a>
            <a href="#">Brokerage charges</a>
            <a href="#">Support timings</a>
            <a href="#">Escalation process</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CreateTicket;
