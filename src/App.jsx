import React, { useEffect } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { useShopStore } from "./store/useShopStore";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import BrowsePage from "./pages/BrowsePage";
import DetailPage from "./pages/DetailPage";
import WatchlistPage from "./pages/WatchlistPage";
import CartView from "./components/CartView";
import OrdersView from "./components/OrdersView";
import SupportView from "./components/SupportView";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";

export default function App() {
  const {
    plans,
    orders,
    cycle,
    theme,
    cartItems,
    watchIds,
    loadInitialData,
    refreshOrders,
    setCycle,
    addToCart,
    updateQuantity,
    updateItemCycle,
    removeFromCart,
    clearCart,
    toggleWatch,
    moveWatchToCart
  } = useShopStore();

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme || "dark");
  }, [theme]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <HashRouter>
      <Navbar cartCount={cartCount} watchCount={watchIds.length} />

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
                onMoveToCart={moveWatchToCart}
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
                cartItems={cartItems}
                onUpdateQty={updateQuantity}
                onUpdateCycle={updateItemCycle}
                onRemove={removeFromCart}
                onClear={clearCart}
                onOrderSaved={refreshOrders}
              />
            }
          />
          <Route path="/orders" element={<OrdersView orders={orders} />} />
          <Route path="/support" element={<SupportView />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={<AdminPage orders={orders} onOrderUpdated={refreshOrders} />} />
        </Routes>
      </main>

      <Footer />
      <Toaster theme={theme === "light" ? "light" : "dark"} position="bottom-right" richColors />
    </HashRouter>
  );
}
