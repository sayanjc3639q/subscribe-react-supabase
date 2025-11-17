import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="ebay-logo" style={{ fontSize: "20px", marginBottom: "8px" }}>
            <span className="l-red">S</span>
            <span className="l-blue">U</span>
            <span className="l-yellow">B</span>
            <span className="l-green">s</span>
            <span className="l-dark">CRIBE</span>
          </div>
          <p style={{ lineHeight: 1.6, maxWidth: "290px" }}>
            Digital subscription marketplace for streaming, music, gaming, AI tools, and multi-app bundles with transparent UPI checkout and email credential delivery.
          </p>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/browse?cat=video">Video Streaming</Link></li>
            <li><Link to="/browse?cat=music">Music</Link></li>
            <li><Link to="/browse?cat=gaming">Gaming</Link></li>
            <li><Link to="/browse?cat=productivity">AI &amp; Productivity</Link></li>
            <li><Link to="/browse?cat=bundle">Combo Bundles</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Customer Care</h4>
          <ul>
            <li><Link to="/orders">Order Tracking</Link></li>
            <li><Link to="/support">Customer Support &amp; Contact</Link></li>
            <li><Link to="/support">FAQs &amp; Activation Help</Link></li>
            <li><Link to="/login">Customer &amp; Admin Sign In</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Legal &amp; Policies</h4>
          <ul>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Refund &amp; Replacement Policy</Link></li>
            <li><a href="https://github.com/sayanjc3639q/subscribe-react-supabase" target="_blank" rel="noreferrer">GitHub Repository</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} SUBsCRIBE Digital Storefront. All rights reserved.</span>
        <span>Orders verified via UPI UTR &amp; delivered via Resend</span>
      </div>
    </footer>
  );
}
