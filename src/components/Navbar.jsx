import React from "react";
import { ShoppingCart, Heart, PackageCheck, HelpCircle } from "lucide-react";
import { isSupabaseConfigured } from "../lib/supabase";

export default function Navbar({ page, setPage, search, setSearch, cartCount, watchCount }) {
  return (
    <header className="sticky-header">
      <div className="header-inner">
        <div className="brand-logo" onClick={() => setPage("home")}>
          SUBs<span>CRIBE</span>
        </div>

        <div className="search-wrap">
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              if (page !== "home") setPage("home");
            }}
            placeholder="Search Netflix, Spotify, Prime..."
            aria-label="Search subscriptions"
          />
        </div>

        <nav className="nav-pills">
          <button className={`nav-pill ${page === "home" ? "active" : ""}`} onClick={() => setPage("home")}>
            Marketplace
          </button>
          <button className={`nav-pill ${page === "watchlist" ? "active" : ""}`} onClick={() => setPage("watchlist")}>
            <Heart size={14} /> Watchlist ({watchCount})
          </button>
          <button className={`nav-pill ${page === "cart" ? "active" : ""}`} onClick={() => setPage("cart")}>
            <ShoppingCart size={14} /> Cart ({cartCount})
          </button>
          <button className={`nav-pill ${page === "orders" ? "active" : ""}`} onClick={() => setPage("orders")}>
            <PackageCheck size={14} /> Orders
          </button>
          <button className={`nav-pill ${page === "support" ? "active" : ""}`} onClick={() => setPage("support")}>
            <HelpCircle size={14} /> Support
          </button>
          <span style={{ fontSize: "11px", color: "var(--muted)" }}>
            {isSupabaseConfigured ? "Supabase Live" : "Local Demo"}
          </span>
        </nav>
      </div>
    </header>
  );
}
