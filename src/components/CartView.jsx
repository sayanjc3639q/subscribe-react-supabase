import React, { useState } from "react";
import { submitOrder } from "../services/ottService";

export default function CartView({ plans, cartIds, cycle, onRemove, onClear, onOrderSaved }) {
  const [name, setName] = useState("");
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
    } else {
      setDiscount(0);
      setStatus("Invalid promo code");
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
    const waNum = import.meta.env.VITE_WHATSAPP_NUMBER || "919830099887";
    const summary = items.map((i) => `- ${i.title} (Rs. ${i[priceKey]})`).join("\n");
    const msg = `Hello SUBsCRIBE! Order #${res.order?.id || "NEW"}\nName: ${name}\nWhatsApp: ${phone}\n${summary}\nTotal: Rs. ${total}`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
    setStatus(`Order saved (${res.source}) and WhatsApp opened!`);
    onClear();
    onOrderSaved();
  };

  if (items.length === 0) {
    return (
      <div className="panel">
        <h2>Your Cart is Empty</h2>
        <p style={{ color: "var(--muted)", marginTop: "6px" }}>Add OTT subscriptions to place an order.</p>
      </div>
    );
  }

  return (
    <div className="cart-grid">
      <div className="panel">
        <h2 style={{ marginBottom: "12px" }}>Shopping Cart ({items.length})</h2>
        {items.map((item) => (
          <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <img src={item.logo} alt="" style={{ width: "42px", height: "42px" }} />
              <div>
                <strong>{item.title}</strong>
                <div style={{ fontSize: "12px", color: "var(--muted)" }}>Rs. {item[priceKey]} ({cycle})</div>
              </div>
            </div>
            <button className="btn" onClick={() => onRemove(item.id)}>Remove</button>
          </div>
        ))}
      </div>

      <div className="panel">
        <h3>Checkout via Supabase &amp; WhatsApp</h3>
        <div style={{ display: "flex", gap: "8px", margin: "12px 0" }}>
          <input value={promo} onChange={(e) => setPromo(e.target.value)} placeholder="Promo (WELCOME10)" style={{ flex: 1, padding: "8px", border: "1px solid var(--border)", borderRadius: "6px" }} />
          <button type="button" className="btn" onClick={applyPromo}>Apply</button>
        </div>
        <p style={{ fontSize: "20px", fontWeight: 800 }}>Total: Rs. {total}</p>
        <form className="form-col" onSubmit={handleCheckout}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp Number" required />
          <button type="submit" className="btn whatsapp">Place Order via WhatsApp</button>
        </form>
        {status && <p style={{ marginTop: "10px", fontSize: "13px", color: "var(--green)", fontWeight: 600 }}>{status}</p>}
      </div>
    </div>
  );
}
