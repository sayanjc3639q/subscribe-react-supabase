import React from "react";
import { Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { Heart, ShoppingCart, Star, Zap } from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";

export default function PlanCard({ plan, cycle, onAddCart, onToggleWatch, isWatched }) {
  const navigate = useNavigate();
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];
  const discountPct = plan.old_price > price ? Math.round((1 - price / plan.old_price) * 100) : 0;

  return (
    <article className="item-card">
      <div className="item-thumb" onClick={() => navigate(`/item/${plan.id}`)}>
        {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
        <img src={getImageKitUrl(plan.logo, { width: 220 })} alt={plan.title} loading="lazy" />
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
          <span style={{ fontSize: "11px", color: "var(--blue)", fontWeight: 700, textTransform: "uppercase" }}>
            {plan.category}
          </span>
          <span className="rating-row">
            <Star size={12} fill="#f59e0b" color="#f59e0b" /> 4.8 ({plan.sold} sold)
          </span>
        </div>
        <Link to={`/item/${plan.id}`} style={{ fontSize: "15px", fontWeight: 700, color: "var(--text)", display: "block", marginBottom: "6px" }}>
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
        <button className={clsx("btn", "primary")} style={{ flex: 1 }} onClick={() => onAddCart(plan.id)}>
          <ShoppingCart size={14} /> Add to Cart
        </button>
        <button
          className={clsx("btn", isWatched && "watched")}
          onClick={() => onToggleWatch(plan.id)}
          aria-label="Toggle Watchlist"
        >
          <Heart size={14} fill={isWatched ? "#e53238" : "none"} color={isWatched ? "#e53238" : "currentColor"} />
        </button>
      </div>
    </article>
  );
}
