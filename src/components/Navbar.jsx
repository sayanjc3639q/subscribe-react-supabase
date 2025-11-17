import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import clsx from "clsx";
import {
  Search,
  ShoppingCart,
  Heart,
  Sun,
  Moon,
  User,
  Shield,
  LogOut,
  Menu,
  X,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { useShopStore } from "../store/useShopStore";
import { useAuthStore } from "../store/useAuthStore";

export default function Navbar({ cartCount, watchCount }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [focused, setFocused] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const { plans, theme, toggleTheme, recentSearches, addRecentSearch } = useShopStore();
  const { user, logout } = useAuthStore();

  const activeCat =
    location.pathname === "/browse" ? new URLSearchParams(location.search).get("cat") || "all" : null;

  useEffect(() => {
    const onClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set("q", query.trim());
      addRecentSearch(query.trim());
    }
    if (cat !== "all") params.set("cat", cat);
    setFocused(false);
    navigate(`/browse?${params.toString()}`);
  };

  const handleSuggestionClick = (text, itemId) => {
    setFocused(false);
    if (itemId) {
      navigate(`/item/${itemId}`);
      return;
    }
    setQuery(text);
    addRecentSearch(text);
    navigate(`/browse?q=${encodeURIComponent(text)}`);
  };

  const trimmed = query.trim().toLowerCase();
  const suggestions = trimmed
    ? plans
        .filter(
          (p) =>
            p.title.toLowerCase().includes(trimmed) ||
            p.category.toLowerCase().includes(trimmed) ||
            p.seller.toLowerCase().includes(trimmed)
        )
        .slice(0, 5)
    : [];

  const showDropdown = focused && (suggestions.length > 0 || (!trimmed && recentSearches.length > 0));

  return (
    <div className="sticky-shell">
      <div className="utility-bar">
        <div className="utility-inner">
          <span>Monthly, quarterly &amp; annual digital subscriptions &bull; UPI UTR verification</span>
          <div className="utility-links">
            <Link to="/support">Customer Support</Link>
            <Link to="/orders">Track Orders</Link>
            <button type="button" className="link-btn" onClick={toggleTheme} aria-label="Toggle color theme">
              {theme === "dark" ? <Sun size={13} /> : <Moon size={13} />}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </div>
      </div>

      <header className="header-inner">
        <div className="brand-wrap">
          <button
            type="button"
            className="btn mobile-menu-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={18} />
          </button>
          <Link to="/" className="ebay-logo" aria-label="SUBsCRIBE Home">
            <span className="l-red">S</span>
            <span className="l-blue">U</span>
            <span className="l-yellow">B</span>
            <span className="l-green">s</span>
            <span className="l-dark">CRIBE</span>
          </Link>
        </div>

        <div className="search-wrap" ref={searchRef}>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              value={query}
              onFocus={() => setFocused(true)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Netflix, Spotify, ChatGPT, Canva, Bundles..."
              aria-label="Search subscriptions"
            />
            {query && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setQuery("")}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
            <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
              <option value="all">All</option>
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

          {showDropdown && (
            <div className="search-dropdown" role="listbox" aria-label="Search suggestions">
              {trimmed && suggestions.length > 0 && (
                <>
                  <div className="search-dropdown-label">Matching Subscriptions</div>
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="search-suggestion"
                      onClick={() => handleSuggestionClick(item.title, item.id)}
                    >
                      <span>{item.title}</span>
                      <span style={{ fontSize: "12px", color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        Rs. {item.price_monthly}/mo <ArrowUpRight size={12} />
                      </span>
                    </button>
                  ))}
                </>
              )}

              {!trimmed && recentSearches.length > 0 && (
                <>
                  <div className="search-dropdown-label">Recent Searches</div>
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      className="search-suggestion"
                      onClick={() => handleSuggestionClick(term)}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Clock size={12} color="var(--muted)" /> {term}
                      </span>
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>

        <div className="header-actions">
          <Link to="/watchlist" className="icon-pill" aria-label="Watchlist">
            <Heart size={15} />
            <span className="pill-text">Watchlist</span>
            {watchCount > 0 && <span className="count-badge">{watchCount}</span>}
          </Link>
          <Link to="/cart" className="icon-pill" aria-label="Shopping Cart">
            <ShoppingCart size={15} />
            <span className="pill-text">Cart</span>
            {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
          </Link>
          {user ? (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              {user.role === "admin" && (
                <Link to="/admin" className="icon-pill" style={{ borderColor: "var(--yellow)" }}>
                  <Shield size={14} color="var(--yellow)" />
                  <span className="pill-text">Admin</span>
                </Link>
              )}
              <Link to="/login" className="icon-pill">
                <User size={15} />
                <span className="pill-text">{user.name.split(" ")[0]}</span>
              </Link>
              <button type="button" className="icon-pill" onClick={logout} aria-label="Sign Out" title="Sign Out">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="icon-pill">
              <User size={15} />
              <span className="pill-text">Sign In</span>
            </Link>
          )}
        </div>
      </header>

      <nav className="cat-nav" aria-label="Primary categories">
        <div className="cat-nav-inner">
          <NavLink to="/" end>Home</NavLink>
          <Link to="/browse?cat=video" className={clsx(activeCat === "video" && "active")}>Video Streaming</Link>
          <Link to="/browse?cat=music" className={clsx(activeCat === "music" && "active")}>Music</Link>
          <Link to="/browse?cat=gaming" className={clsx(activeCat === "gaming" && "active")}>Gaming</Link>
          <Link to="/browse?cat=productivity" className={clsx(activeCat === "productivity" && "active")}>AI &amp; Tools</Link>
          <Link to="/browse?cat=bundle" className={clsx(activeCat === "bundle" && "active")}>Combo Bundles</Link>
          <Link to="/browse" className={clsx(activeCat === "all" && "active")}>Deals</Link>
        </div>
      </nav>

      {drawerOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside className="mobile-drawer" onClick={(e) => e.stopPropagation()} aria-label="Mobile navigation">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <strong>Navigation</strong>
              <button type="button" className="btn" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <X size={16} />
              </button>
            </div>
            <Link to="/">Home</Link>
            <Link to="/browse">All Deals</Link>
            <Link to="/browse?cat=video">Video Streaming</Link>
            <Link to="/browse?cat=music">Music</Link>
            <Link to="/browse?cat=gaming">Gaming</Link>
            <Link to="/browse?cat=productivity">AI &amp; Tools</Link>
            <Link to="/browse?cat=bundle">Combo Bundles</Link>
            <hr style={{ border: "none", borderTop: "1px solid var(--border)", margin: "6px 0" }} />
            <Link to="/watchlist">Watchlist ({watchCount})</Link>
            <Link to="/cart">Cart ({cartCount})</Link>
            <Link to="/orders">Orders</Link>
            <Link to="/support">Customer Support</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/login">{user ? `Account (${user.name})` : "Sign In / Register"}</Link>
            {user?.role === "admin" && <Link to="/admin">Admin Verification</Link>}
          </aside>
        </div>
      )}
    </div>
  );
}
