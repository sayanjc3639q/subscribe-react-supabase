import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Zap } from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";

export default function PlanCard({ plan, cycle, onAddCart, onToggleWatch, isWatched }) {
  const navigate = useNavigate();
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];

  return (
    <article className="item-card">
      <div className="item-thumb" onClick={() => navigate(`/item/${plan.id}`)}>
        <img src={getImageKitUrl(plan.logo, { width: 220 })} alt={plan.title} loading="lazy" />
      </div>

      <div>
        <div style={{ fontSize: "11px", color: "var(--blue)", fontWeight: 700, textTransform: "uppercase", marginBottom: "4px" }}>
          {plan.category} &bull; {plan.sold} sold
        </div>
        <Link to={`/item/${plan.id}`} style={{ fontSize: "15.5px", fontWeight: 700, color: "var(--text)", display: "block", marginBottom: "6px" }}>
          {plan.title}
        </Link>
        <div className="item-price">
          Rs. {price} <span className="old-price">Rs. {plan.old_price}</span>
        </div>
        <div style={{ fontSize: "12px", color: "var(--green)", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", marginTop: "4px" }}>
          <Zap size={12} /> Instant WhatsApp Delivery
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => onAddCart(plan.id)}>
          <ShoppingCart size={14} /> Add to Cart
        </button>
        <button className="btn" onClick={() => onToggleWatch(plan.id)} aria-label="Toggle Watchlist">
          <Heart size={14} fill={isWatched ? "#e53238" : "none"} color={isWatched ? "#e53238" : "currentColor"} />
        </button>
      </div>
    </article>
  );
}
