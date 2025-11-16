import React, { useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import clsx from "clsx";
import { Search, ShoppingCart, Heart, ShieldCheck, Sun, Moon, User, Shield, LogOut } from "lucide-react";
import { isSupabaseConfigured } from "../lib/supabase";
import { useShopStore } from "../store/useShopStore";
import { useAuthStore } from "../store/useAuthStore";

export default function Navbar({ cartCount, watchCount }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const navigate = useNavigate();
  const location = useLocation();
  const activeCat = location.pathname === "/browse" ? new URLSearchParams(location.search).get("cat") || "all" : null;

  const { theme, toggleTheme } = useShopStore();
  const { user, logout } = useAuthStore();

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
            <ShieldCheck size={14} color="var(--blue)" />
            Welcome to <strong>SUBsCRIBE</strong> &bull; {isSupabaseConfigured ? "Supabase Live" : "Local Demo"}
          </span>
          <div className="utility-links">
            <button type="button" className="link-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <Link to="/browse">Daily Deals</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/support">Support</Link>
            <Link to="/watchlist">
              <Heart size={13} style={{ verticalAlign: "middle" }} /> Watchlist ({watchCount})
            </Link>
            <Link to="/cart">
              <ShoppingCart size={13} style={{ verticalAlign: "middle" }} /> Cart ({cartCount})
            </Link>
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link to="/admin" style={{ color: "var(--yellow)", fontWeight: 700 }}>
                    <Shield size={12} style={{ verticalAlign: "middle" }} /> Admin
                  </Link>
                )}
                <Link to="/login">
                  <User size={12} style={{ verticalAlign: "middle" }} /> {user.name}
                </Link>
                <button type="button" className="link-btn" onClick={logout} title="Sign Out">
                  <LogOut size={12} />
                </button>
              </>
            ) : (
              <Link to="/login">
                <User size={13} style={{ verticalAlign: "middle" }} /> Sign In
              </Link>
            )}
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
            placeholder="Search Netflix, ChatGPT, Canva, Spotify, Bundles..."
            aria-label="Search subscriptions"
          />
          <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
            <option value="all">All Categories</option>
            <option value="video">Video</option>
            <option value="music">Music</option>
            <option value="gaming">Gaming</option>
            <option value="productivity">AI &amp; Tools</option>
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
          <Link to="/browse?cat=video" className={clsx(activeCat === "video" && "active")}>Video Streaming</Link>
          <Link to="/browse?cat=music" className={clsx(activeCat === "music" && "active")}>Music</Link>
          <Link to="/browse?cat=gaming" className={clsx(activeCat === "gaming" && "active")}>Gaming</Link>
          <Link to="/browse?cat=productivity" className={clsx(activeCat === "productivity" && "active")}>AI &amp; Tools</Link>
          <Link to="/browse?cat=bundle" className={clsx(activeCat === "bundle" && "active")}>Combo Bundles</Link>
          <NavLink to="/cart">Online Checkout</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/terms">Terms</NavLink>
          <NavLink to="/privacy">Privacy Policy</NavLink>
          {user?.role === "admin" && <NavLink to="/admin">Admin Verify</NavLink>}
        </div>
      </nav>
    </div>
  );
}
