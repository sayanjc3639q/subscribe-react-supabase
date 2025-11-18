import React from "react";
import { Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { Heart, ShoppingCart } from "lucide-react";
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
  const topHighlight = (plan.features && plan.features[0]) || plan.description;

  return (
    <article className="item-card">
      <div>
        <div
          className="item-thumb"
          onClick={() => navigate(`/item/${plan.id}`)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === "Enter" && navigate(`/item/${plan.id}`)}
        >
          {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
          <img src={getImageKitUrl(plan.logo, { width: 220 })} alt={plan.title} loading="lazy" />
        </div>

        <Link
          to={`/item/${plan.id}`}
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "var(--text)",
            display: "block",
            marginTop: "14px",
            marginBottom: "4px",
            lineHeight: 1.35
          }}
        >
          {plan.title}
        </Link>

        <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "12px" }}>
          {topHighlight}
        </p>

        <div className="price-block">
          <span className="item-price" style={{ fontSize: "24px" }}>Rs. {price}</span>
          <span className="cycle-label">{CYCLE_SHORT[cycle] || "/ mo"}</span>
          {plan.old_price > price && <span className="old-price">Rs. {plan.old_price}</span>}
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
        <button className="btn primary" style={{ flex: 1 }} onClick={() => onAddCart(plan.id)}>
          <ShoppingCart size={15} /> Add to Cart
        </button>
        <button
          className={clsx("btn", isWatched && "danger")}
          onClick={() => onToggleWatch(plan.id)}
          aria-label={isWatched ? "Remove from watchlist" : "Add to watchlist"}
          title={isWatched ? "Watching" : "Save to watchlist"}
        >
          <Heart size={15} fill={isWatched ? "currentColor" : "none"} />
        </button>
      </div>
    </article>
  );
}
