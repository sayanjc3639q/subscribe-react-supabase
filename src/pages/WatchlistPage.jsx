import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";

export default function WatchlistPage({ plans, cycle, onMoveToCart, onToggleWatch, watchIds }) {
  const items = plans.filter((p) => watchIds.includes(p.id));
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";

  return (
    <div>
      <div className="section-head">
        <div>
          <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Heart size={20} color="var(--red)" /> Your Watchlist ({items.length})
          </h2>
          <p className="section-subtitle">Saved subscriptions persist automatically in your browser.</p>
        </div>
        <Link to="/browse" className="btn">Continue Browsing</Link>
      </div>

      {items.length === 0 ? (
        <div className="glass-panel">
          <p style={{ color: "var(--muted)", marginBottom: "14px" }}>No subscriptions saved in your watchlist yet.</p>
          <Link to="/browse" className="btn primary">Explore Deals</Link>
        </div>
      ) : (
        <div className="listings-grid">
          {items.map((p) => (
            <article key={p.id} className="item-card">
              <div>
                <Link to={`/item/${p.id}`} className="item-thumb">
                  <img src={getImageKitUrl(p.logo, { width: 200 })} alt={p.title} loading="lazy" />
                </Link>
                <Link to={`/item/${p.id}`} style={{ fontWeight: 700, color: "var(--text)", display: "block", marginTop: "12px", marginBottom: "6px" }}>
                  {p.title}
                </Link>
                <div className="price-block">
                  <span className="item-price">Rs. {p[priceKey]}</span>
                  <span className="old-price">Rs. {p.old_price}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" className="btn primary" style={{ flex: 1 }} onClick={() => onMoveToCart(p.id)}>
                  <ShoppingCart size={14} /> Move to Cart
                </button>
                <button type="button" className="btn danger" onClick={() => onToggleWatch(p.id)} aria-label="Remove from watchlist">
                  <Trash2 size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
