import React from "react";
import { PackageCheck } from "lucide-react";

export default function OrdersView({ orders }) {
  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
        <PackageCheck size={20} color="#2563eb" /> Recent Orders ({orders.length})
      </h2>
      {orders.length === 0 ? (
        <p style={{ color: "var(--muted)" }}>No orders placed yet.</p>
      ) : (
        orders.map((o) => (
          <div key={o.id} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)", fontSize: "14px" }}>
            <strong>#{o.id} &mdash; {o.customer_name}</strong> ({o.whatsapp_phone})
            <div style={{ color: "var(--muted)", fontSize: "12px" }}>
              Total: Rs. {o.total_amount} &bull; Status: {o.status}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
