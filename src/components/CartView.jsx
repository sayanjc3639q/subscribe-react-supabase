import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { toast } from "sonner";
import {
  Copy,
  QrCode,
  ShieldCheck,
  Trash2,
  ExternalLink,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Clock
} from "lucide-react";
import { submitOrder } from "../services/ottService";
import { sendOrderEmail } from "../services/emailService";
import { getImageKitUrl } from "../lib/imagekit";
import { useAuthStore } from "../store/useAuthStore";

const STEPS = [
  { num: 1, label: "1. Cart Review" },
  { num: 2, label: "2. Customer Info" },
  { num: 3, label: "3. Payment & UTR" },
  { num: 4, label: "4. Confirmation" }
];

function getPriceForCycle(plan, itemCycle) {
  if (itemCycle === "yearly") return plan.price_yearly;
  if (itemCycle === "quarterly") return plan.price_quarterly;
  return plan.price_monthly;
}

export default function CartView({
  plans,
  cartItems,
  onUpdateQty,
  onUpdateCycle,
  onRemove,
  onClear,
  onOrderSaved
}) {
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [promo, setPromo] = useState("");
  const [discountPct, setDiscountPct] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!email) setEmail(user.email);
    }
  }, [user]);

  const enrichedItems = cartItems
    .map((ci) => {
      const plan = plans.find((p) => p.id === ci.id);
      if (!plan) return null;
      const unitPrice = getPriceForCycle(plan, ci.cycle);
      return {
        ...plan,
        quantity: ci.quantity,
        itemCycle: ci.cycle,
        unitPrice,
        lineTotal: unitPrice * ci.quantity
      };
    })
    .filter(Boolean);

  const subtotal = enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const discount = Math.round(subtotal * (discountPct / 100));
  const total = Math.max(0, subtotal - discount);

  const upiId = import.meta.env.VITE_UPI_ID || "subscribe.store@okicici";
  const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=SUBsCRIBE%20Store&am=${total}&cu=INR&tn=${encodeURIComponent("OTT Subscription Purchase")}`;

  const copyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    toast.success(`Copied UPI ID: ${upiId}`);
  };

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === "WELCOME10") {
      setDiscountPct(10);
      toast.success("Promo code WELCOME10 applied (10% OFF)");
    } else {
      setDiscountPct(0);
      toast.error("Invalid promo code");
    }
  };

  const handleCustomerNext = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in your name, email, and WhatsApp number");
      return;
    }
    setStep(3);
  };

  const handleSubmitPayment = async (e) => {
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
      items: enrichedItems.map((i) => ({
        id: i.id,
        title: i.title,
        quantity: i.quantity,
        price: i.unitPrice,
        cycle: i.itemCycle
      })),
      total_amount: total,
      promo_code: discountPct > 0 ? promo.trim().toUpperCase() : null,
      payment_method: "UPI",
      utr_number: cleanUtr,
      status: "pending_verification"
    };

    const res = await submitOrder(payload);
    const itemsSummary = enrichedItems
      .map((i) => `- ${i.title} x${i.quantity} (${i.itemCycle}): Rs. ${i.lineTotal}`)
      .join("\n");

    await sendOrderEmail({
      to: email.trim(),
      customerName: name.trim(),
      itemsSummary,
      total,
      utrNumber: cleanUtr
    });

    setSubmitting(false);
    setConfirmedOrder(res.order);
    onClear();
    await onOrderSaved();
    setStep(4);
    toast.success("Order submitted! Status: Pending Admin Verification.");
  };

  if (step === 4 && confirmedOrder) {
    return (
      <div className="glass-panel" style={{ maxWidth: "620px", margin: "0 auto" }}>
        <div className="stepper">
          {STEPS.map((s) => (
            <span key={s.num} className="step-pill done">
              <CheckCircle2 size={13} /> {s.label}
            </span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
          <Clock size={24} color="var(--yellow)" />
          <h2>Order #{confirmedOrder.id} Recorded — Pending Verification</h2>
        </div>
        <p style={{ color: "var(--muted)", marginBottom: "16px", fontSize: "14px" }}>
          We recorded your UPI UTR <code style={{ color: "var(--text)" }}>{confirmedOrder.utr_number}</code> for{" "}
          <strong>Rs. {confirmedOrder.total_amount}</strong>. Payment is <strong>not yet verified</strong>; an admin will confirm the transfer and email your User ID &amp; Password to{" "}
          <strong>{confirmedOrder.customer_email}</strong>.
        </p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <Link to="/orders" className="btn primary">View Order Status</Link>
          <Link to="/browse" className="btn">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="glass-panel">
        <h2>Your Cart is Empty</h2>
        <p style={{ color: "var(--muted)", margin: "8px 0 16px" }}>
          Add a subscription from the storefront to start your purchase.
        </p>
        <Link to="/browse" className="btn primary">Explore Deals</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="stepper" aria-label="Checkout progress">
        {STEPS.map((s) => (
          <span
            key={s.num}
            className={clsx("step-pill", step === s.num && "active", step > s.num && "done")}
          >
            {s.label}
          </span>
        ))}
      </div>

      <div className="cart-grid">
        {/* Left Column: Active Step */}
        <div className="glass-panel">
          {step === 1 && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                <h2>Review Your Cart ({enrichedItems.length})</h2>
                <Link to="/browse" className="btn">Continue Shopping</Link>
              </div>
              {enrichedItems.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "14px 0",
                    borderBottom: "1px solid var(--border)",
                    gap: "12px",
                    flexWrap: "wrap"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", minWidth: "220px" }}>
                    <img src={getImageKitUrl(item.logo, { width: 100 })} alt={item.title} style={{ width: "44px", height: "44px" }} />
                    <div>
                      <Link to={`/item/${item.id}`} style={{ fontWeight: 700, color: "var(--text)" }}>
                        {item.title}
                      </Link>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                        <select
                          value={item.itemCycle}
                          onChange={(e) => onUpdateCycle(item.id, e.target.value)}
                          aria-label={`Billing cycle for ${item.title}`}
                          style={{
                            padding: "4px 8px",
                            borderRadius: "6px",
                            border: "1px solid var(--border-strong)",
                            background: "var(--surface-2)",
                            color: "var(--text)",
                            fontSize: "12px"
                          }}
                        >
                          <option value="monthly">Monthly (Rs. {item.price_monthly})</option>
                          <option value="quarterly">Quarterly (Rs. {item.price_quarterly})</option>
                          <option value="yearly">Yearly (Rs. {item.price_yearly})</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                      <button type="button" className="btn" style={{ padding: "5px 8px" }} onClick={() => onUpdateQty(item.id, -1)} aria-label="Decrease quantity">
                        <Minus size={12} />
                      </button>
                      <span style={{ minWidth: "20px", textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                      <button type="button" className="btn" style={{ padding: "5px 8px" }} onClick={() => onUpdateQty(item.id, 1)} aria-label="Increase quantity">
                        <Plus size={12} />
                      </button>
                    </div>
                    <strong style={{ minWidth: "68px", textAlign: "right" }}>Rs. {item.lineTotal}</strong>
                    <button type="button" className="btn danger" style={{ padding: "6px 9px" }} onClick={() => onRemove(item.id)} aria-label="Remove item">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}

          {step === 2 && (
            <form className="form-col" style={{ marginTop: 0 }} onSubmit={handleCustomerNext}>
              <h2>Customer Information</h2>
              <p style={{ fontSize: "13px", color: "var(--muted)" }}>
                Your subscription User ID &amp; Password will be delivered to this email once verified.
              </p>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" required />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" required />
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="WhatsApp Number (10 digits)" required />
              <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                <button type="button" className="btn" onClick={() => setStep(1)}>
                  <ArrowLeft size={14} /> Back to Cart
                </button>
                <button type="submit" className="btn primary">
                  Continue to UPI Payment <ArrowRight size={14} />
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form className="form-col" style={{ marginTop: 0 }} onSubmit={handleSubmitPayment}>
              <h2>UPI Payment &amp; UTR Verification</h2>
              <div className="upi-box">
                <div style={{ fontSize: "13px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px" }}>
                  <QrCode size={15} color="var(--accent)" /> Pay Rs. {total} via UPI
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

              <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
                <button type="button" className="btn" onClick={() => setStep(2)}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button type="submit" className="btn primary" disabled={submitting}>
                  <ShieldCheck size={15} /> {submitting ? "Submitting..." : "Submit UTR & Place Order"}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="glass-panel">
          <h3 style={{ marginBottom: "12px" }}>Order Summary</h3>
          <div style={{ display: "flex", gap: "8px", marginBottom: "14px" }}>
            <input
              value={promo}
              onChange={(e) => setPromo(e.target.value)}
              placeholder="Promo (WELCOME10)"
              style={{
                flex: 1,
                padding: "8px 10px",
                border: "1px solid var(--border-strong)",
                borderRadius: "6px",
                background: "var(--surface-muted)",
                color: "var(--text)"
              }}
            />
            <button type="button" className="btn" onClick={applyPromo}>Apply</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13.5px", paddingBottom: "12px", borderBottom: "1px solid var(--border)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)" }}>
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            {discount > 0 && (
              <div style={{ display: "flex", justifyContent: "space-between", color: "var(--green)" }}>
                <span>Promo Discount ({discountPct}%)</span>
                <span>- Rs. {discount}</span>
              </div>
            )}
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "14px 0" }}>
            <strong>Total Payable</strong>
            <span style={{ fontSize: "24px", fontWeight: 800 }}>Rs. {total}</span>
          </div>

          {step === 1 && (
            <button type="button" className="btn lg primary" style={{ width: "100%" }} onClick={() => setStep(2)}>
              Proceed to Checkout <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
