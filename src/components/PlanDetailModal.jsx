import React from "react";

export default function PlanDetailModal({ plan, cycle, onClose, onAddCart }) {
  if (!plan) return null;
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";

  const orderNowWa = () => {
    const msg = `Hi SUBsCRIBE, I want to subscribe to ${plan.title} (${cycle}) for Rs. ${plan[priceKey]}.`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.6)", display: "flex", justifyContent: "center", alignItems: "center", padding: "16px", zIndex: 90 }} onClick={onClose}>
      <div className="panel" style={{ maxWidth: "520px", width: "100%" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
          <h3>{plan.title}</h3>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
        <p style={{ fontSize: "14px", color: "var(--muted)", marginBottom: "12px" }}>{plan.description}</p>
        <ul style={{ paddingLeft: "18px", fontSize: "13px", marginBottom: "16px" }}>
          {(plan.features || []).map((f, idx) => <li key={idx}>{f}</li>)}
        </ul>
        <div style={{ fontSize: "22px", fontWeight: 800, marginBottom: "14px" }}>
          Rs. {plan[priceKey]} ({cycle})
        </div>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <button className="btn whatsapp" onClick={orderNowWa}>Order via WhatsApp</button>
          <button className="btn primary" onClick={() => { onAddCart(plan.id); onClose(); }}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
