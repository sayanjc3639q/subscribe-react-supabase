import React, { useState, useEffect } from "react";
import { getPlans, getOrders } from "./services/ottService";
import Navbar from "./components/Navbar";
import PlanCard from "./components/PlanCard";
import PlanDetailModal from "./components/PlanDetailModal";
import CartView from "./components/CartView";
import OrdersView from "./components/OrdersView";
import SupportView from "./components/SupportView";

export default function App() {
  const [plans, setPlans] = useState([]);
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [cycle, setCycle] = useState("monthly");
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [cartIds, setCartIds] = useState(() => JSON.parse(localStorage.getItem("sub_react_cart") || "[]"));
  const [watchIds, setWatchIds] = useState(() => JSON.parse(localStorage.getItem("sub_react_watch") || "[]"));

  const refreshData = async () => {
    setPlans(await getPlans());
    setOrders(await getOrders());
  };

  useEffect(() => {
    refreshData();
  }, []);

  useEffect(() => {
    localStorage.setItem("sub_react_cart", JSON.stringify(cartIds));
  }, [cartIds]);

  useEffect(() => {
    localStorage.setItem("sub_react_watch", JSON.stringify(watchIds));
  }, [watchIds]);

  const addToCart = (id) => {
    if (!cartIds.includes(id)) setCartIds([...cartIds, id]);
  };

  const toggleWatch = (id) => {
    setWatchIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredPlans = plans.filter((p) => {
    if (page === "watchlist" && !watchIds.includes(p.id)) return false;
    if (page === "home" && category !== "all" && p.category !== category) return false;
    if (search && !p.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <Navbar
        page={page}
        setPage={setPage}
        search={search}
        setSearch={setSearch}
        cartCount={cartIds.length}
        watchCount={watchIds.length}
      />

      <main className="container">
        {(page === "home" || page === "watchlist") && (
          <>
            {page === "home" && (
              <section className="hero">
                <div>
                  <h1>SUBsCRIBE OTT Marketplace</h1>
                  <p>Upgraded React + Supabase digital subscription marketplace with instant WhatsApp delivery.</p>
                </div>
                <div className="hero-logos">
                  <img src="/logos/netflix.svg" alt="Netflix" />
                  <img src="/logos/prime.svg" alt="Prime" />
                  <img src="/logos/hotstar.svg" alt="Hotstar" />
                  <img src="/logos/spotify.svg" alt="Spotify" />
                  <img src="/logos/bundle.svg" alt="Bundle" />
                </div>
              </section>
            )}

            <div className="toolbar">
              <div className="cat-group">
                {page === "home" && ["all", "video", "music", "gaming", "bundle"].map((cat) => (
                  <button
                    key={cat}
                    className={`nav-pill ${category === cat ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
              <div className="cat-group">
                {["monthly", "quarterly", "yearly"].map((c) => (
                  <button
                    key={c}
                    className={`nav-pill ${cycle === c ? "active" : ""}`}
                    onClick={() => setCycle(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="plans-grid">
              {filteredPlans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  cycle={cycle}
                  onAddCart={addToCart}
                  onToggleWatch={toggleWatch}
                  isWatched={watchIds.includes(plan.id)}
                  onSelectDetail={setSelectedPlan}
                />
              ))}
            </div>
          </>
        )}

        {page === "cart" && (
          <CartView
            plans={plans}
            cartIds={cartIds}
            cycle={cycle}
            onRemove={(id) => setCartIds(cartIds.filter((x) => x !== id))}
            onClear={() => setCartIds([])}
            onOrderSaved={refreshData}
          />
        )}

        {page === "orders" && <OrdersView orders={orders} />}
        {page === "support" && <SupportView />}
      </main>

      <PlanDetailModal
        plan={selectedPlan}
        cycle={cycle}
        onClose={() => setSelectedPlan(null)}
        onAddCart={addToCart}
      />

      <footer className="footer">
        SUBsCRIBE React + Supabase &bull; Orders placed via WhatsApp
      </footer>
    </div>
  );
}
