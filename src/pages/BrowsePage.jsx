import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import clsx from "clsx";
import PlanCard from "../components/PlanCard";

export default function BrowsePage({ plans, cycle, setCycle, onAddCart, onToggleWatch, watchIds }) {
  const [searchParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const cat = searchParams.get("cat") || "all";
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  let filtered = plans.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (q && !p.title.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
    return true;
  });

  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  if (sort === "low") filtered = [...filtered].sort((a, b) => a[priceKey] - b[priceKey]);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b[priceKey] - a[priceKey]);
  if (sort === "sold") filtered = [...filtered].sort((a, b) => b.sold - a.sold);

  return (
    <div>
      <div className="section-head">
        <h2>{q ? `Results for "${searchParams.get("q")}"` : cat === "all" ? "All Listings" : `${cat.toUpperCase()} Subscriptions`} ({filtered.length})</h2>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
          {["monthly", "quarterly", "yearly"].map((c) => (
            <button key={c} className={clsx("btn", cycle === c && "primary")} onClick={() => setCycle(c)}>
              {c}
            </button>
          ))}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort listings"
            style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border)", background: "var(--card)" }}
          >
            <option value="featured">Best Match</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="sold">Most Sold</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-panel">
          <p>No subscriptions found. <Link to="/browse">Reset filters</Link></p>
        </div>
      ) : (
        <div className="listings-grid">
          {filtered.map((p) => (
            <PlanCard
              key={p.id}
              plan={p}
              cycle={cycle}
              onAddCart={onAddCart}
              onToggleWatch={onToggleWatch}
              isWatched={watchIds.includes(p.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
