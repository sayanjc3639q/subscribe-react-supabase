import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Search, ShoppingCart, Heart, ShieldCheck } from "lucide-react";
import { isSupabaseConfigured } from "../lib/supabase";

export default function Navbar({ cartCount, watchCount }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (cat !== "all") params.set("cat", cat);
    navigate(`/browse?${params.toString()}`);
  };

  return (
    <div className="sticky-shell">
      <div className="utility-bar">
        <div className="utility-inner">
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
            <ShieldCheck size={14} color="#2563eb" />
            Welcome to <strong>SUBsCRIBE</strong> &bull; {isSupabaseConfigured ? "Supabase Live" : "Local Demo"}
          </span>
          <div className="utility-links">
            <Link to="/browse">Daily Deals</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/support">Support</Link>
            <Link to="/watchlist" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <Heart size={13} /> Watchlist ({watchCount})
            </Link>
            <Link to="/cart" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <ShoppingCart size={13} /> Cart ({cartCount})
            </Link>
          </div>
        </div>
      </div>

      <header className="header-inner">
        <Link to="/" className="ebay-logo" aria-label="SUBsCRIBE Home">
          <span className="l-red">S</span><span className="l-blue">U</span><span className="l-yellow">B</span><span className="l-green">s</span><span className="l-dark">CRIBE</span>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for Netflix, Spotify, Prime, Bundles..."
            aria-label="Search subscriptions"
          />
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
            <option value="all">All Categories</option>
            <option value="video">Video</option>
            <option value="music">Music</option>
            <option value="gaming">Gaming</option>
            <option value="bundle">Bundles</option>
          </select>
          <button type="submit" className="search-btn">
            <Search size={14} /> Search
          </button>
        </form>
      </header>

      <nav className="cat-nav" aria-label="Categories">
        <div className="cat-nav-inner">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/browse?cat=video">Video Streaming</NavLink>
          <NavLink to="/browse?cat=music">Music</NavLink>
          <NavLink to="/browse?cat=gaming">Gaming</NavLink>
          <NavLink to="/browse?cat=bundle">Combo Bundles</NavLink>
          <NavLink to="/watchlist">Watchlist</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/support">Customer Support</NavLink>
          <NavLink to="/terms">Terms &amp; Conditions</NavLink>
        </div>
      </nav>
    </div>
  );
}
