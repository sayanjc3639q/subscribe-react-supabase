import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MessageCircle, ShoppingCart, Heart } from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";

export default function DetailPage({ plans, cycle, onAddCart, onToggleWatch, watchIds }) {
  const { id } = useParams();
  const plan = plans.find((p) => p.id === id);

  if (!plan) {
    return (
      <div className="glass-panel">
        <h2>Listing not found</h2>
        <Link to="/browse" className="btn primary" style={{ marginTop: "12px" }}>Back to Marketplace</Link>
      </div>
    );
  }

  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const price = plan[priceKey];
  const watched = watchIds.includes(plan.id);
  const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";

  const orderWa = () => {
    const msg = `Hi SUBsCRIBE! I want to order:\nItem: ${plan.title} (${cycle})\nPrice: Rs. ${price}`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  return (
    <div>
      <Link to="/browse" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px", fontSize: "14px", fontWeight: 600 }}>
        <ArrowLeft size={15} /> Back to listings
      </Link>

      <div className="glass-panel detail-grid">
        <div className="item-thumb" style={{ padding: "36px" }}>
          <img src={getImageKitUrl(plan.logo, { width: 320 })} alt={plan.title} style={{ width: "160px", height: "160px" }} />
        </div>

        <div>
          <h1 style={{ fontSize: "26px", marginBottom: "6px" }}>{plan.title}</h1>
          <p style={{ fontSize: "13px", color: "var(--muted)" }}>
            Seller: <strong>{plan.seller}</strong> &bull; {plan.sold} sold
          </p>
          <div style={{ fontSize: "30px", fontWeight: 800, margin: "14px 0" }}>
            Rs. {price} <span className="old-price" style={{ fontSize: "16px" }}>Rs. {plan.old_price}</span>
          </div>
          <p style={{ fontSize: "15px", marginBottom: "14px" }}>{plan.description}</p>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px", marginBottom: "20px", fontSize: "14px" }}>
            {(plan.features || []).map((f, idx) => (
              <li key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="#16a34a" /> {f}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button className="btn whatsapp" onClick={orderWa}>
              <MessageCircle size={15} /> Order via WhatsApp
            </button>
            <button className="btn primary" onClick={() => onAddCart(plan.id)}>
              <ShoppingCart size={15} /> Add to Cart
            </button>
            <button className="btn" onClick={() => onToggleWatch(plan.id)}>
              <Heart size={15} fill={watched ? "#e53238" : "none"} color={watched ? "#e53238" : "currentColor"} />
              {watched ? "Watching" : "Watch"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
