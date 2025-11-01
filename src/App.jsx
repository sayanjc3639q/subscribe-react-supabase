import React, { useState, useEffect } from "react";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { getPlans, getOrders } from "./services/ottService";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import DetailPage from "./pages/DetailPage";
import WatchlistPage from "./pages/WatchlistPage";
import CartView from "./components/CartView";
import OrdersView from "./components/OrdersView";
import SupportView from "./components/SupportView";
import TermsPage from "./pages/TermsPage";

export default function App() {
  const [plans, setPlans] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cycle, setCycle] = useState("monthly");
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

  return (
    <HashRouter>
      <Navbar cartCount={cartIds.length} watchCount={watchIds.length} />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                plans={plans}
                cycle={cycle}
                setCycle={setCycle}
                onAddCart={addToCart}
                onToggleWatch={toggleWatch}
                watchIds={watchIds}
              />
            }
          />
          <Route
            path="/browse"
            element={
              <BrowsePage
                plans={plans}
                cycle={cycle}
                setCycle={setCycle}
                onAddCart={addToCart}
                onToggleWatch={toggleWatch}
                watchIds={watchIds}
              />
            }
          />
          <Route
            path="/item/:id"
            element={
              <DetailPage
                plans={plans}
                cycle={cycle}
                onAddCart={addToCart}
                onToggleWatch={toggleWatch}
                watchIds={watchIds}
              />
            }
          />
          <Route
            path="/watchlist"
            element={
              <WatchlistPage
                plans={plans}
                cycle={cycle}
                onAddCart={addToCart}
                onToggleWatch={toggleWatch}
                watchIds={watchIds}
              />
            }
          />
          <Route
            path="/cart"
            element={
              <CartView
                plans={plans}
                cartIds={cartIds}
                cycle={cycle}
                onRemove={(id) => setCartIds(cartIds.filter((x) => x !== id))}
                onClear={() => setCartIds([])}
                onOrderSaved={refreshData}
              />
            }
          />
          <Route path="/orders" element={<OrdersView orders={orders} />} />
          <Route path="/support" element={<SupportView />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </main>

      <footer className="footer">
        SUBsCRIBE Liquid Glass Marketplace &bull; Orders via WhatsApp &amp; Resend &bull;{" "}
        <Link to="/support">Support</Link> &bull; <Link to="/terms">Terms</Link>
      </footer>
    </HashRouter>
  );
}
