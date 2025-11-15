import React from "react";
import { PackageCheck, Clock, CheckCircle2, XCircle } from "lucide-react";

function renderStatusBadge(status) {
  if (status === "verified_delivered") {
    return (
      <span className="status-badge verified">
        <CheckCircle2 size={12} /> Verified &amp; Emailed
      </span>
    );
  }
  if (status === "payment_rejected") {
    return (
      <span className="status-badge rejected">
        <XCircle size={12} /> UTR Rejected
      </span>
    );
  }
  return (
    <span className="status-badge pending">
      <Clock size={12} /> Pending UPI Verification
    </span>
  );
}

export default function OrdersView({ orders }) {
  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
        <PackageCheck size={20} color="var(--blue)" /> Recent Orders ({orders.length})
      </h2>
      {orders.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No orders placed yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o.id} style={{ padding: "14px 0", borderBottom: "1px solid var(--border)", fontSize: "14px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
            <div>
              <strong>#{o.id} &mdash; {o.customer_name}</strong> ({o.customer_email || o.whatsapp_phone})
              <div style={{ color: "var(--muted)", fontSize: "12.5px", marginTop: "4px" }}>
                Total: <strong>Rs. {o.total_amount}</strong> &bull; Method: {o.payment_method || "UPI"} &bull; UTR:{" "}
                <code style={{ color: "var(--text)" }}>{o.utr_number || "N/A"}</code>
              </div>
              {o.status === "verified_delivered" && (
                <div style={{ color: "var(--green)", fontSize: "12px", marginTop: "4px" }}>
                  Credentials dispatched to {o.customer_email || "your email"} via Resend.
                </div>
              )}
            </div>
            {renderStatusBadge(o.status)}
          </div>
        ))
      )}
    </div>
  );
}
