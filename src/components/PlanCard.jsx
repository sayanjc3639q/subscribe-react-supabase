import React from "react";

export default function PlanCard({ plan, cycle, onAddCart, onToggleWatch, isWatched, onSelectDetail }) {
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];

  return (
    <article className="plan-card">
      <div className="plan-logo-box" style={{ cursor: "pointer" }} onClick={() => onSelectDetail(plan)}>
        <img src={plan.logo} alt={plan.title} />
      </div>
      <div>
        <div style={{ fontSize: "11px", color: "var(--primary)", fontWeight: 700, textTransform: "uppercase" }}>
          {plan.category} &bull; {plan.sold} sold
        </div>
        <h3 style={{ fontSize: "16px", margin: "4px 0", cursor: "pointer" }} onClick={() => onSelectDetail(plan)}>
          {plan.title}
        </h3>
        <div className="plan-price">
          Rs. {price} <span className="old-price">Rs. {plan.old_price}</span>
        </div>
        <p style={{ fontSize: "12px", color: "var(--muted)", marginTop: "4px" }}>
          Seller: {plan.seller}
        </p>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => onAddCart(plan.id)}>
          Add to Cart
        </button>
        <button className="btn" onClick={() => onToggleWatch(plan.id)}>
          {isWatched ? "Watching" : "Watch"}
        </button>
      </div>
    </article>
  );
}
