import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShoppingCart,
  Heart,
  Zap,
  ShieldCheck,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";
import PlanCard from "../components/PlanCard";

const FAQS = [
  {
    q: "How do I receive my login credentials?",
    a: "After paying via UPI and submitting your 12-digit UTR at checkout, our admin verifies the transfer and emails your User ID and Password/PIN via Resend."
  },
  {
    q: "Can I change the account password?",
    a: "No. For shared/private profile plans, changing account passwords or billing emails voids your replacement warranty."
  },
  {
    q: "What if my subscription stops working mid-term?",
    a: "Every active plan includes full-term replacement support. Reach out on the Customer Support page with your Order ID."
  }
];

export default function DetailPage({ plans, cycle, onAddCart, onToggleWatch, watchIds }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedCycle, setSelectedCycle] = useState(cycle || "monthly");
  const [openFaq, setOpenFaq] = useState(0);

  const plan = plans.find((p) => p.id === id);

  if (!plan) {
    return (
      <div className="glass-panel">
        <h2>Subscription not found</h2>
        <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>
          This listing may have moved or is unavailable.
        </p>
        <Link to="/browse" className="btn primary">Back to Marketplace</Link>
      </div>
    );
  }

  const priceKey =
    selectedCycle === "yearly" ? "price_yearly" : selectedCycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];
  const discountPct = plan.old_price > price ? Math.round((1 - price / plan.old_price) * 100) : 0;
  const watched = watchIds.includes(plan.id);
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";

  const related = plans.filter((p) => p.category === plan.category && p.id !== plan.id).slice(0, 4);

  const handleBuyNow = () => {
    onAddCart(plan.id, selectedCycle);
    navigate("/cart");
  };

  const orderWa = () => {
    const msg = `Hi SUBsCRIBE! I want to order:\nItem: ${plan.title} (${selectedCycle})\nPrice: Rs. ${price}`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div>
      <Link to="/browse" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px", fontSize: "13.5px", fontWeight: 600 }}>
        <ArrowLeft size={15} /> Back to listings
      </Link>

      <div className="glass-panel detail-grid" style={{ marginBottom: "28px" }}>
        <div className="item-thumb" style={{ height: "260px", padding: "32px" }}>
          {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
          <span className="avail-tag">In Stock</span>
          <img src={getImageKitUrl(plan.logo, { width: 320 })} alt={plan.title} style={{ width: "130px", height: "130px" }} />
        </div>

        <div>
          <span style={{ fontSize: "11.5px", color: "var(--accent)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {plan.category === "productivity" ? "AI & Productivity" : plan.category}
          </span>
          <h1 style={{ fontSize: "28px", margin: "4px 0 6px", letterSpacing: "-0.5px" }}>{plan.title}</h1>
          <p style={{ fontSize: "13px", color: "var(--muted)" }}>
            Seller: <strong style={{ color: "var(--text)" }}>{plan.seller}</strong> &bull; {plan.sold} sold &bull; Full-term warranty
          </p>

          {/* Duration Selector & Comparison */}
          <div style={{ margin: "18px 0" }}>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--muted)", marginBottom: "8px", textTransform: "uppercase" }}>
              Select Billing Duration
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: "10px" }}>
              {[
                { key: "monthly", label: "1 Month", val: plan.price_monthly },
                { key: "quarterly", label: "3 Months", val: plan.price_quarterly },
                { key: "yearly", label: "12 Months", val: plan.price_yearly }
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedCycle(opt.key)}
                  className={clsx("btn", selectedCycle === opt.key && "primary")}
                  style={{ flexDirection: "column", alignItems: "flex-start", padding: "10px 14px", gap: "2px" }}
                >
                  <span style={{ fontSize: "11.5px", opacity: 0.85 }}>{opt.label}</span>
                  <span style={{ fontSize: "16px", fontWeight: 800 }}>Rs. {opt.val}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="price-block" style={{ marginBottom: "14px" }}>
            <span style={{ fontSize: "32px", fontWeight: 800 }}>Rs. {price}</span>
            {plan.old_price > price && <span className="old-price" style={{ fontSize: "16px" }}>Rs. {plan.old_price}</span>}
          </div>

          <p style={{ fontSize: "14.5px", color: "var(--text-secondary)", marginBottom: "16px" }}>{plan.description}</p>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "7px", marginBottom: "20px", fontSize: "13.5px" }}>
            {(plan.features || []).map((f, idx) => (
              <li key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="var(--green)" /> {f}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" className="btn lg primary" onClick={handleBuyNow}>
              <Zap size={15} /> Buy Now
            </button>
            <button type="button" className="btn lg" onClick={() => onAddCart(plan.id, selectedCycle)}>
              <ShoppingCart size={15} /> Add to Cart
            </button>
            <button type="button" className={clsx("btn lg", watched && "danger")} onClick={() => onToggleWatch(plan.id)}>
              <Heart size={15} fill={watched ? "currentColor" : "none"} />
              {watched ? "Watching" : "Save"}
            </button>
            <button type="button" className="btn lg whatsapp" onClick={orderWa}>
              <MessageCircle size={15} /> WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Activation Info & FAQs */}
      <div className="cart-grid" style={{ marginBottom: "36px" }}>
        <div className="glass-panel">
          <h3 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
            <ShieldCheck size={18} color="var(--accent)" /> Activation &amp; Delivery Instructions
          </h3>
          <ol style={{ paddingLeft: "18px", color: "var(--muted)", fontSize: "13.5px", display: "flex", flexDirection: "column", gap: "8px" }}>
            <li>Complete checkout by paying via the merchant UPI ID/QR and submitting your 12-digit UTR number.</li>
            <li>Your order status remains <strong>Pending Verification</strong> until our admin confirms the transfer.</li>
            <li>Once verified, your login User ID, Password/PIN, and slot instructions are sent to your email via Resend.</li>
          </ol>
        </div>

        <div className="glass-panel">
          <h3 style={{ marginBottom: "10px" }}>Product FAQs</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="faq-item">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    style={{
                      width: "100%",
                      background: "none",
                      border: "none",
                      color: "var(--text)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontWeight: 600,
                      fontSize: "13.5px",
                      cursor: "pointer",
                      textAlign: "left"
                    }}
                  >
                    {item.q}
                    {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                  {isOpen && <p style={{ fontSize: "12.5px", color: "var(--muted)", marginTop: "8px" }}>{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title">Related Subscriptions</h2>
            <Link to={`/browse?cat=${plan.category}`}>View all &rarr;</Link>
          </div>
          <div className="listings-grid">
            {related.map((p) => (
              <PlanCard
                key={p.id}
                plan={p}
                cycle={selectedCycle}
                onAddCart={onAddCart}
                onToggleWatch={onToggleWatch}
                isWatched={watchIds.includes(p.id)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
