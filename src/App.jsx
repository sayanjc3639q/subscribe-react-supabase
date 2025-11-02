import React, { useEffect } from "react";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { Toaster } from "sonner";
import { useShopStore } from "./store/useShopStore";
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
  const {
    plans,
    orders,
    cycle,
    cartIds,
    watchIds,
    loadInitialData,
    refreshOrders,
    setCycle,
    addToCart,
    removeFromCart,
    clearCart,
    toggleWatch,
  } = useShopStore();

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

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
                onRemove={removeFromCart}
                onClear={clearCart}
                onOrderSaved={refreshOrders}
              />
            }
          />
          <Route path="/orders" element={<OrdersView orders={orders} />} />
          <Route path="/support" element={<SupportView />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </main>

      <footer className="footer">
        SUBsCRIBE Digital Storefront &bull; Orders via WhatsApp &amp; Resend &bull;{" "}
        <Link to="/support">Support</Link> &bull; <Link to="/terms">Terms</Link>
      </footer>
      <Toaster position="bottom-right" richColors />
    </HashRouter>
  );
}
