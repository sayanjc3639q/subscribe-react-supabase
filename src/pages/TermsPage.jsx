import React from "react";
import { Link } from "react-router-dom";

export default function TermsPage() {
  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: "14px" }}>Terms &amp; Conditions</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "14px", color: "var(--muted)" }}>
        <div>
          <strong style={{ color: "var(--text)" }}>1. Digital Delivery via WhatsApp &amp; Email</strong>
          <p>All subscriptions are activated and delivered via WhatsApp within 5–15 minutes, with an order confirmation email via Resend.</p>
        </div>
        <div>
          <strong style={{ color: "var(--text)" }}>2. Profile &amp; Device Usage</strong>
          <p>Private profile plans are strictly single-user. Changing passwords or sharing credentials voids replacement warranty.</p>
        </div>
        <div>
          <strong style={{ color: "var(--text)" }}>3. Full-Term Replacement Warranty</strong>
          <p>Active plans include free replacement support if any access issue occurs. Contact <Link to="/support">Customer Support</Link> anytime.</p>
        </div>
      </div>
    </div>
  );
}
