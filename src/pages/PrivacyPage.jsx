import React from "react";
import { Lock } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="glass-panel" style={{ lineHeight: 1.75 }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <Lock size={20} color="var(--blue)" /> Privacy Policy
      </h2>

      <p style={{ color: "var(--muted)", marginBottom: "12px" }}>
        Last updated: November 2025. SUBsCRIBE respects your privacy and collects only the minimum details needed to verify UPI payments and deliver your subscription credentials.
      </p>

      <h3 style={{ fontSize: "16px", marginTop: "14px", marginBottom: "6px" }}>1. Information We Collect</h3>
      <ul style={{ paddingLeft: "20px", color: "var(--muted)", display: "flex", flexDirection: "column", gap: "6px" }}>
        <li><strong>Account &amp; Contact Details:</strong> Name, email address (for Resend credential delivery), and WhatsApp number (for support).</li>
        <li><strong>Payment Reference:</strong> 12-digit UPI UTR / Transaction Reference Number submitted during checkout. We never collect or store bank passwords, UPI PINs, or card numbers.</li>
        <li><strong>Order History:</strong> Purchased plans, billing cycle, and verification status.</li>
      </ul>

      <h3 style={{ fontSize: "16px", marginTop: "14px", marginBottom: "6px" }}>2. How We Use Your Data</h3>
      <ul style={{ paddingLeft: "20px", color: "var(--muted)", display: "flex", flexDirection: "column", gap: "6px" }}>
        <li>Verifying your manual UPI transfer against our merchant statement using your submitted UTR number.</li>
        <li>Delivering subscription login credentials (User ID &amp; Password/PIN) directly to your email via Resend.</li>
        <li>Providing replacement warranty support and account assistance.</li>
      </ul>

      <h3 style={{ fontSize: "16px", marginTop: "14px", marginBottom: "6px" }}>3. Data Storage &amp; Deletion</h3>
      <p style={{ color: "var(--muted)" }}>
        Orders and user profiles are stored securely in Supabase (or local browser storage in offline demo mode). You may request deletion of your order contact data at any time via the Customer Support page.
      </p>
    </div>
  );
}
