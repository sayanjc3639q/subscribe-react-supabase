import React from "react";
import { Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { Heart, ShoppingCart, Star, ArrowUpRight } from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";

const CYCLE_SHORT = {
  monthly: "/ mo",
  quarterly: "/ 3 mo",
  yearly: "/ yr"
};

export default function PlanCard({ plan, cycle, onAddCart, onToggleWatch, isWatched }) {
  const navigate = useNavigate();
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];
  const discountPct = plan.old_price > price ? Math.round((1 - price / plan.old_price) * 100) : 0;

  return (
    <article className="item-card">
      <div>
        <div className="item-thumb" onClick={() => navigate(`/item/${plan.id}`)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && navigate(`/item/${plan.id}`)}>
          {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
          <span className="avail-tag">In Stock</span>
          <img src={getImageKitUrl(plan.logo, { width: 220 })} alt={plan.title} loading="lazy" />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px", marginBottom: "4px" }}>
          <span style={{ fontSize: "11px", color: "var(--accent)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.4px" }}>
            {plan.category === "productivity" ? "AI & Tools" : plan.category}
          </span>
          <span className="rating-row">
            <Star size={12} fill="#f59e0b" color="#f59e0b" /> 4.8 &middot; {plan.sold} sold
          </span>
        </div>

        <Link
          to={`/item/${plan.id}`}
          style={{ fontSize: "15px", fontWeight: 700, color: "var(--text)", display: "block", marginBottom: "8px", lineHeight: 1.35 }}
        >
          {plan.title}
        </Link>

        <div className="price-block">
          <span className="item-price">Rs. {price}</span>
          <span className="cycle-label">{CYCLE_SHORT[cycle] || "/ mo"}</span>
          {plan.old_price > price && <span className="old-price">Rs. {plan.old_price}</span>}
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => onAddCart(plan.id)}>
          <ShoppingCart size={14} /> Add to Cart
        </button>
        <button
          className={clsx("btn", isWatched && "danger")}
          onClick={() => onToggleWatch(plan.id)}
          aria-label={isWatched ? "Remove from watchlist" : "Add to watchlist"}
          title={isWatched ? "Watching" : "Save to watchlist"}
        >
          <Heart size={14} fill={isWatched ? "currentColor" : "none"} />
        </button>
        <Link to={`/item/${plan.id}`} className="btn" aria-label={`View ${plan.title} details`} title="View details">
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </article>
  );
}
