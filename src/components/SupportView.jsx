import React from "react";

export default function SupportView() {
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";
  return (
    <div className="cart-grid">
      <div className="panel">
        <h2>Customer Support</h2>
        <p style={{ color: "var(--muted)", margin: "10px 0 16px" }}>
          Support is available daily from 9:00 AM to 11:00 PM IST for replacements, PIN resets, and renewals.
        </p>
        <a
          href={`https://wa.me/${waNum}?text=${encodeURIComponent("Hi SUBsCRIBE Support, I need help with my subscription.")}`}
          target="_blank"
          rel="noreferrer"
          className="btn whatsapp"
          style={{ display: "inline-block", textDecoration: "none" }}
        >
          Chat on WhatsApp
        </a>
      </div>

      <div className="panel">
        <h2>Terms &amp; Conditions</h2>
        <ul style={{ paddingLeft: "18px", fontSize: "14px", color: "var(--muted)", marginTop: "10px" }}>
          <li>Digital delivery via WhatsApp within 5–15 minutes of order confirmation.</li>
          <li>Private profile plans are strictly single-user; do not alter account passwords.</li>
          <li>Full-term replacement warranty on all active subscriptions.</li>
        </ul>
      </div>
    </div>
  );
}
