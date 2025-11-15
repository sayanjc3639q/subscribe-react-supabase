import React, { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { toast } from "sonner";
import { ShieldCheck, Send, XCircle, Lock } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { updateOrderVerification } from "../services/ottService";
import { sendCredentialsEmail } from "../services/emailService";

export default function AdminPage({ orders, onOrderUpdated }) {
  const { user } = useAuthStore();
  const [filter, setFilter] = useState("all");
  const [credsMap, setCredsMap] = useState({});
  const [busyId, setBusyId] = useState(null);

  if (!user || user.role !== "admin") {
    return (
      <div className="glass-panel" style={{ maxWidth: "520px", margin: "0 auto" }}>
        <h2 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Lock size={18} color="var(--red)" /> Admin Access Required
        </h2>
        <p style={{ color: "var(--muted)", margin: "10px 0 16px" }}>
          Sign in with an Admin account (<code>admin@subscribe.in</code>) to verify UPI UTR numbers and email subscription credentials.
        </p>
        <Link to="/login" className="btn primary">Go to Sign In</Link>
      </div>
    );
  }

  const updateField = (orderId, field, value) => {
    setCredsMap((prev) => ({
      ...prev,
      [orderId]: { ...(prev[orderId] || {}), [field]: value }
    }));
  };

  const handleVerifyAndSend = async (order) => {
    const entry = credsMap[order.id] || {};
    const subUserId = (entry.userId || "").trim();
    const subPass = (entry.password || "").trim();
    const notes = (entry.notes || "").trim();

    if (!subUserId || !subPass) {
      toast.error("Enter both Subscription User ID and Password/PIN before verifying");
      return;
    }

    setBusyId(order.id);
    const itemsSummary = Array.isArray(order.items)
      ? order.items.map((i) => `- ${i.title} (${i.cycle || "monthly"}): Rs. ${i.price}`).join("\n")
      : "OTT Subscription";

    const emailRes = await sendCredentialsEmail({
      to: order.customer_email || "customer@example.com",
      customerName: order.customer_name,
      orderId: order.id,
      itemsSummary,
      userId: subUserId,
      password: subPass,
      notes
    });

    await updateOrderVerification(order.id, {
      status: "verified_delivered",
      verified_by: user.email,
      delivered_credentials: `User ID: ${subUserId}`,
      verified_at: new Date().toISOString()
    });

    setBusyId(null);
    toast.success(emailRes?.message || `Order #${order.id} verified & credentials emailed!`);
    await onOrderUpdated();
  };

  const handleReject = async (order) => {
    setBusyId(order.id);
    await updateOrderVerification(order.id, {
      status: "payment_rejected",
      verified_by: user.email,
      verified_at: new Date().toISOString()
    });
    setBusyId(null);
    toast.error(`Order #${order.id} marked as UTR Rejected`);
    await onOrderUpdated();
  };

  const visibleOrders = orders.filter((o) => {
    if (filter === "pending") return !o.status || o.status === "pending_verification" || o.status === "pending_whatsapp";
    if (filter === "verified") return o.status === "verified_delivered";
    return true;
  });

  return (
    <div>
      <div className="section-head">
        <h2 style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ShieldCheck size={22} color="var(--blue)" /> Admin Payment Verification
        </h2>
        <div style={{ display: "flex", gap: "8px" }}>
          {["all", "pending", "verified"].map((f) => (
            <button key={f} className={clsx("btn", filter === f && "primary")} onClick={() => setFilter(f)}>
              {f === "all" ? `All (${orders.length})` : f === "pending" ? "Pending UTR" : "Verified"}
            </button>
          ))}
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="glass-panel">
          <p style={{ color: "var(--muted)" }}>No orders in this queue.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {visibleOrders.map((order) => {
            const entry = credsMap[order.id] || {};
            const isVerified = order.status === "verified_delivered";
            const isRejected = order.status === "payment_rejected";

            return (
              <div key={order.id} className="glass-panel">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "10px" }}>
                  <div>
                    <strong style={{ fontSize: "16px" }}>Order #{order.id} &mdash; {order.customer_name}</strong>
                    <div style={{ fontSize: "13px", color: "var(--muted)", marginTop: "2px" }}>
                      Email: <strong style={{ color: "var(--text)" }}>{order.customer_email || "N/A"}</strong> &bull; WhatsApp: {order.whatsapp_phone}
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--muted)", marginTop: "2px" }}>
                      UPI UTR: <code style={{ color: "var(--yellow)", fontWeight: 700 }}>{order.utr_number || "N/A"}</code> &bull; Amount: <strong>Rs. {order.total_amount}</strong>
                    </div>
                  </div>
                  <span className={clsx("status-badge", isVerified ? "verified" : isRejected ? "rejected" : "pending")}>
                    {order.status || "pending_verification"}
                  </span>
                </div>

                {!isVerified && !isRejected && (
                  <div className="form-col" style={{ background: "var(--surface-muted)", padding: "14px", borderRadius: "8px", border: "1px solid var(--border)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
                      <input
                        value={entry.userId || ""}
                        onChange={(e) => updateField(order.id, "userId", e.target.value)}
                        placeholder="Subscription User ID / Email"
                      />
                      <input
                        value={entry.password || ""}
                        onChange={(e) => updateField(order.id, "password", e.target.value)}
                        placeholder="Account Password / Profile PIN"
                      />
                      <input
                        value={entry.notes || ""}
                        onChange={(e) => updateField(order.id, "notes", e.target.value)}
                        placeholder="Optional Profile / Slot Notes"
                      />
                    </div>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "4px" }}>
                      <button
                        type="button"
                        className="btn primary"
                        disabled={busyId === order.id}
                        onClick={() => handleVerifyAndSend(order)}
                      >
                        <Send size={14} /> {busyId === order.id ? "Sending..." : "Verify UTR & Email Credentials"}
                      </button>
                      <button
                        type="button"
                        className="btn danger"
                        disabled={busyId === order.id}
                        onClick={() => handleReject(order)}
                      >
                        <XCircle size={14} /> Reject UTR
                      </button>
                    </div>
                  </div>
                )}

                {isVerified && (
                  <div style={{ fontSize: "12.5px", color: "var(--green)" }}>
                    Verified by {order.verified_by} &bull; {order.delivered_credentials}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
