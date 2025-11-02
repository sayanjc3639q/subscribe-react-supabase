import React, { useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { MessageCircle, Mail, Trash2 } from "lucide-react";
import { submitOrder } from "../services/ottService";
import { sendOrderEmail } from "../services/emailService";
import { getImageKitUrl } from "../lib/imagekit";

export default function CartView({ plans, cartIds, cycle, onRemove, onClear, onOrderSaved }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [status, setStatus] = useState("");

  const items = plans.filter((p) => cartIds.includes(p.id));
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const subtotal = items.reduce((s, i) => s + i[priceKey], 0);
  const total = Math.max(0, subtotal - discount);

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "WELCOME10") {
      setDiscount(Math.round(subtotal * 0.1));
      setStatus("WELCOME10 applied (10% OFF)");
      toast.success("Promo code WELCOME10 applied (10% OFF)");
    } else {
      setDiscount(0);
      setStatus("Invalid promo code");
      toast.error("Invalid promo code");
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    const payload = {
      customer_name: name.trim(),
      whatsapp_phone: phone.trim(),
      items: items.map((i) => ({ id: i.id, title: i.title, price: i[priceKey], cycle })),
      total_amount: total,
      promo_code: promo.trim().toUpperCase() || null,
      status: "pending_whatsapp"
    };

    const res = await submitOrder(payload);
    const itemsSummary = items.map((i) => `- ${i.title} (Rs. ${i[priceKey]})`).join("\n");

    if (email.trim()) {
      await sendOrderEmail({
        to: email.trim(),
        customerName: name.trim(),
        itemsSummary,
        total
      });
    }

    const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";
    const msg = `Hello SUBsCRIBE! Order #${res.order?.id || "NEW"}\nName: ${name}\nWhatsApp: ${phone}\nEmail: ${email}\n${itemsSummary}\nTotal: Rs. ${total}`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
    setStatus(`Order saved (${res.source}), Resend receipt triggered, and WhatsApp opened!`);
    toast.success(`Order placed! Receipt queued & WhatsApp opened.`);
    onClear();
    onOrderSaved();
  };

  if (items.length === 0) {
    return (
      <div className="glass-panel">
        <h2>Your Cart is Empty</h2>
        <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>Add an OTT subscription from the marketplace to checkout.</p>
        <Link to="/browse" className="btn primary">Browse Subscriptions</Link>
      </div>
    );
  }

  return (
    <div className="cart-grid">
      <div className="glass-panel">
        <h2 style={{ marginBottom: "12px" }}>Shopping Cart ({items.length})</h2>
        {items.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid var(--border)", gap: "10px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <img src={getImageKitUrl(item.logo, { width: 100 })} alt={item.title} style={{ width: "44px", height: "44px" }} />
              <div>
                <Link to={`/item/${item.id}`} style={{ fontWeight: 700, color: "var(--text)" }}>{item.title}</Link>
                <div style={{ fontSize: "12px", color: "var(--muted)" }}>Rs. {item[priceKey]} ({cycle})</div>
              </div>
            </div>
            <button className="btn" onClick={() => onRemove(item.id)}>
              <Trash2 size={14} /> Remove
            </button>
          </div>
        ))}
      </div>

      <div className="glass-panel">
        <h3>Checkout (Supabase + Resend + WhatsApp)</h3>
        <div style={{ display: "flex", gap: "8px", margin: "12px 0" }}>
          <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo (WELCOME10)" style={{ flex: 1, padding: "9px 12px", border: "1px solid var(--border)", borderRadius: "10px", background: "rgba(255,255,255,0.85)" }} />
          <button type="button" className="btn" onClick={applyPromo}>Apply</button>
        </div>
        <p style={{ fontSize: "22px", fontWeight: 800 }}>Total: Rs. {total}</p>
        <form className="form-col" onSubmit={handleCheckout}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for Resend Receipt" required />
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp Number" required />
          <button type="submit" className="btn whatsapp">
            <MessageCircle size={15} /> Place Order via WhatsApp
          </button>
        </form>
        <p style={{ fontSize: "11.5px", color: "var(--muted)", marginTop: "10px", display: "flex", alignItems: "center", gap: "5px" }}>
          <Mail size={13} /> Receipt sent via Resend &bull; <Link to="/terms">Terms</Link>
        </p>
        {status && <p style={{ marginTop: "10px", fontSize: "13px", color: "var(--green)", fontWeight: 600 }}>{status}</p>}
      </div>
    </div>
  );
}
