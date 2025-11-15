import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Copy, QrCode, ShieldCheck, Trash2, ExternalLink } from "lucide-react";
import { submitOrder } from "../services/ottService";
import { sendOrderEmail } from "../services/emailService";
import { getImageKitUrl } from "../lib/imagekit";
import { useAuthStore } from "../store/useAuthStore";

export default function CartView({ plans, cartIds, cycle, onRemove, onClear, onOrderSaved }) {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!email) setEmail(user.email);
    }
  }, [user]);

  const items = plans.filter((p) => cartIds.includes(p.id));
  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";
  const subtotal = items.reduce((s, i) => s + i[priceKey], 0);
  const total = Math.max(0, subtotal - discount);

  const upiId = import.meta.env.VITE_UPI_ID || "subscribe.store@okicici";
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=SUBsCRIBE%20Store&am=${total}&cu=INR&tn=${encodeURIComponent("OTT Subscription Purchase")}`;

  const copyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    toast.success(`Copied UPI ID: ${upiId}`);
  };

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "WELCOME10") {
      setDiscount(Math.round(subtotal * 0.1));
      toast.success("Promo code WELCOME10 applied (10% OFF)");
    } else {
      setDiscount(0);
      toast.error("Invalid promo code");
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    const cleanUtr = utr.trim().replace(/\s+/g, "");
    if (cleanUtr.length < 10) {
      toast.error("Please enter a valid 12-digit UPI UTR / Reference number");
      return;
    }
    if (!agreed) {
      toast.error("Please accept the Terms & Conditions and Privacy Policy");
      return;
    }

    setSubmitting(true);
    const payload = {
      customer_name: name.trim(),
      customer_email: email.trim().toLowerCase(),
      whatsapp_phone: phone.trim(),
      items: items.map((i) => ({ id: i.id, title: i.title, price: i[priceKey], cycle })),
      total_amount: total,
      promo_code: promo.trim().toUpperCase() || null,
      payment_method: "UPI",
      utr_number: cleanUtr,
      status: "pending_verification"
    };

    const res = await submitOrder(payload);
    const itemsSummary = items.map((i) => `- ${i.title} (${cycle}): Rs. ${i[priceKey]}`).join("\n");

    await sendOrderEmail({
      to: email.trim(),
      customerName: name.trim(),
      itemsSummary,
      total,
      utrNumber: cleanUtr
    });

    setSubmitting(false);
    toast.success("UTR submitted! Admin will verify and email your User ID & Password.");
    onClear();
    await onOrderSaved();
    navigate("/orders");
  };

  if (items.length === 0) {
    return (
      <div className="glass-panel">
        <h2>Your Cart is Empty</h2>
        <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>
          Add a subscription from the storefront to start an online UPI purchase.
        </p>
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
        <h3>Online Purchase &amp; UPI Payment</h3>
        <div style={{ display: "flex", gap: "8px", margin: "12px 0" }}>
          <input
            value={promo}
            onChange={(e) => setPromo(e.target.value)}
            placeholder="Promo (WELCOME10)"
            style={{ flex: 1, padding: "9px 12px", border: "1px solid var(--border-strong)", borderRadius: "6px", background: "var(--surface-muted)", color: "var(--text)" }}
          />
          <button type="button" className="btn" onClick={applyPromo}>Apply</button>
        </div>

        <p style={{ fontSize: "22px", fontWeight: 800 }}>Payable: Rs. {total}</p>

        <div className="upi-box">
          <div style={{ fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
            <QrCode size={15} color="var(--blue)" /> Step 1: Pay Rs. {total} via UPI
          </div>
          <div className="upi-qr-wrap">
            <div className="upi-qr-card" aria-label="Merchant UPI QR">
              <svg width="84" height="84" viewBox="0 0 42 42" fill="#111827">
                <rect x="2" y="2" width="12" height="12" fill="none" stroke="#111827" strokeWidth="3" />
                <rect x="6" y="6" width="4" height="4" />
                <rect x="28" y="2" width="12" height="12" fill="none" stroke="#111827" strokeWidth="3" />
                <rect x="32" y="6" width="4" height="4" />
                <rect x="2" y="28" width="12" height="12" fill="none" stroke="#111827" strokeWidth="3" />
                <rect x="6" y="32" width="4" height="4" />
                <rect x="18" y="4" width="4" height="4" />
                <rect x="18" y="12" width="6" height="4" />
                <rect x="16" y="18" width="10" height="6" />
                <rect x="28" y="18" width="4" height="8" />
                <rect x="34" y="20" width="6" height="4" />
                <rect x="18" y="28" width="6" height="4" />
                <rect x="28" y="30" width="8" height="4" />
                <rect x="20" y="35" width="12" height="5" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: "160px" }}>
              <div style={{ fontSize: "12px", color: "var(--muted)" }}>Merchant UPI ID</div>
              <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "8px", wordBreak: "break-all" }}>{upiId}</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                <button type="button" className="btn" onClick={copyUpi}>
                  <Copy size={13} /> Copy UPI
                </button>
                <a href={upiLink} className="btn">
                  <ExternalLink size={13} /> Open UPI App
                </a>
              </div>
            </div>
          </div>
        </div>

        <form className="form-col" onSubmit={handleCheckout}>
          <div style={{ fontSize: "13px", fontWeight: 700 }}>Step 2: Submit UTR for Admin Verification</div>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (User ID & Password sent here)" required />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp Number (10 digits)" required />
          <input
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            placeholder="12-Digit UPI UTR / Transaction Ref No."
            required
          />

          <label className="checkbox-row">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span>
              I agree to the <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
              <Link to="/privacy">Privacy Policy</Link>.
            </span>
          </label>

          <button type="submit" className="btn primary" disabled={submitting}>
            <ShieldCheck size={15} /> {submitting ? "Submitting UTR..." : "Submit Payment & Place Order"}
          </button>
        </form>
      </div>
    </div>
  );
}
