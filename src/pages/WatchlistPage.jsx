import React from "react";
import { Link } from "react-router-dom";
import PlanCard from "../components/PlanCard";

export default function WatchlistPage({ plans, cycle, onAddCart, onToggleWatch, watchIds }) {
  const items = plans.filter((p) => watchIds.includes(p.id));

  return (
    <div>
      <div className="section-head">
        <h2>Your Watchlist ({items.length})</h2>
      </div>
      {items.length === 0 ? (
        <div className="glass-panel">
          <p style={{ color: "var(--muted)", marginBottom: "12px" }}>No items in your watchlist yet.</p>
          <Link to="/browse" className="btn primary">Browse Deals</Link>
        </div>
      ) : (
        <div className="listings-grid">
          {items.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              cycle={cycle}
              onAddCart={onAddCart}
              onToggleWatch={onToggleWatch}
              isWatched={true}
            />
          ))}
        </div>
      )}
    </div>
  );
}
