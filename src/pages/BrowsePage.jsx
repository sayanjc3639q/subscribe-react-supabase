import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import clsx from "clsx";
import { X } from "lucide-react";
import PlanCard from "../components/PlanCard";
import { useShopStore } from "../store/useShopStore";

export default function BrowsePage({ plans, cycle, setCycle, onAddCart, onToggleWatch, watchIds }) {
  const { loading } = useShopStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [sort, setSort] = useState("featured");
  const cat = searchParams.get("cat") || "all";
  const rawQuery = searchParams.get("q") || "";
  const q = rawQuery.trim().toLowerCase();

  let filtered = plans.filter((p) => {
    if (cat !== "all" && p.category !== cat) return false;
    if (
      q &&
      !p.title.toLowerCase().includes(q) &&
      !p.description.toLowerCase().includes(q) &&
      !p.seller.toLowerCase().includes(q) &&
      !p.category.toLowerCase().includes(q)
    ) {
      return false;
    }
    return true;
  });

  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  if (sort === "low") filtered = [...filtered].sort((a, b) => a[priceKey] - b[priceKey]);
  if (sort === "high") filtered = [...filtered].sort((a, b) => b[priceKey] - a[priceKey]);
  if (sort === "sold") filtered = [...filtered].sort((a, b) => b.sold - a.sold);
  if (sort === "discount") {
    filtered = [...filtered].sort(
      (a, b) => (b.old_price - b[priceKey]) / b.old_price - (a.old_price - a[priceKey]) / a.old_price
    );
  }

  const clearFilters = () => {
    setSearchParams({});
  };

  return (
    <div>
      <div className="section-head">
        <div>
          <h2 className="section-title">
            {q ? `Results for "${rawQuery}"` : cat === "all" ? "All Subscriptions" : `${cat.toUpperCase()} Plans`} ({filtered.length})
          </h2>
          {(q || cat !== "all") && (
            <button type="button" className="btn" style={{ marginTop: "8px", padding: "4px 10px", fontSize: "12px" }} onClick={clearFilters}>
              <X size={12} /> Clear Filters
            </button>
          )}
        </div>

        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
          <div className="segmented-control">
            {["monthly", "quarterly", "yearly"].map((c) => (
              <button
                key={c}
                type="button"
                className={clsx("segmented-btn", cycle === c && "active")}
                onClick={() => setCycle(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort listings"
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border-strong)",
              background: "var(--surface-2)",
              color: "var(--text)",
              fontSize: "13px"
            }}
          >
            <option value="featured">Best Match</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="discount">Biggest Discount</option>
            <option value="sold">Most Popular</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="listings-grid">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="item-card" style={{ height: "290px" }}>
              <div className="skeleton" style={{ height: "128px" }} />
              <div className="skeleton" style={{ height: "20px", width: "75%" }} />
              <div className="skeleton" style={{ height: "32px" }} />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="glass-panel">
          <h3>No matching subscriptions</h3>
          <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>
            Try another keyword or reset your category filter.
          </p>
          <Link to="/browse" className="btn primary" onClick={clearFilters}>Reset All Filters</Link>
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
