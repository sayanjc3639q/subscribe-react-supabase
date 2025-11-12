import React from "react";
import { Link } from "react-router-dom";
import { FileText } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="glass-panel" style={{ lineHeight: 1.7 }}>
      <h2 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
        <FileText size={20} color="var(--blue)" /> Terms &amp; Conditions
      </h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "14px", color: "var(--muted)" }}>
        <div>
          <strong style={{ color: "var(--text)" }}>1. Online Purchase &amp; UPI UTR Verification</strong>
          <p>
            All online purchases require a valid 12-digit UPI UTR / Transaction Reference Number. Orders enter{" "}
            <em>Pending Verification</em> until an administrator confirms the payment and dispatches your subscription credentials.
          </p>
        </div>
        <div>
          <strong style={{ color: "var(--text)" }}>2. Credential Delivery via Email &amp; WhatsApp</strong>
          <p>
            Once verified, your subscription User ID and Password/PIN are sent to your checkout email via Resend within 5–30 minutes during support hours (9:00 AM – 11:00 PM IST).
          </p>
        </div>
        <div>
          <strong style={{ color: "var(--text)" }}>3. Profile &amp; Device Fair Use</strong>
          <p>
            Private profile plans are strictly single-user. Changing account passwords, billing emails, or sharing credentials beyond the allowed screen limit voids the replacement warranty.
          </p>
        </div>
        <div>
          <strong style={{ color: "var(--text)" }}>4. Full-Term Replacement &amp; Refunds</strong>
          <p>
            Active plans include free replacement support if any access issue occurs. Refunds are issued only if a replacement cannot be provisioned within 24 hours. Please also review our{" "}
            <Link to="/privacy">Privacy Policy</Link> or contact <Link to="/support">Customer Support</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
