import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { toast } from "sonner";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  ShoppingCart,
  Heart,
  Zap,
  Star,
  ChevronDown,
  ChevronUp,
  BookOpen,
  LifeBuoy
} from "lucide-react";
import { getImageKitUrl } from "../lib/imagekit";
import PlanCard from "../components/PlanCard";

const FAQS = [
  {
    q: "How do I receive my login credentials?",
    a: "After paying via UPI and submitting your 12-digit UTR at checkout, our admin verifies the transfer and emails your User ID and Password/PIN via Resend."
  },
  {
    q: "Can I change the account password or profile PIN?",
    a: "No. Changing account passwords, billing emails, or sharing logins beyond the allowed device limit voids your replacement warranty."
  },
  {
    q: "What if my subscription stops working mid-term?",
    a: "Every active plan includes full-term replacement support. Message us on WhatsApp or open a ticket on the Customer Support page with your Order ID."
  }
];

const DEFAULT_REVIEWS = [
  {
    id: "r1",
    author: "Rohan S.",
    rating: 5,
    comment: "Submitted UPI UTR and received my login credentials by email within 15 minutes. Works smoothly on TV and phone."
  },
  {
    id: "r2",
    author: "Ananya M.",
    rating: 5,
    comment: "Clear pricing and helpful WhatsApp support when I had a question about device login."
  }
];

export default function DetailPage({ plans, cycle, onAddCart, onToggleWatch, watchIds }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedCycle, setSelectedCycle] = useState(cycle || "monthly");
  const [openFaq, setOpenFaq] = useState(0);

  const [reviews, setReviews] = useState(DEFAULT_REVIEWS);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(`subscribe_reviews_${id}`) || "null");
    setReviews(saved && saved.length > 0 ? saved : DEFAULT_REVIEWS);
  }, [id]);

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
    const msg = `Hi SUBsCRIBE! I have a question / want to order:\nItem: ${plan.title} (${selectedCycle})\nPrice: Rs. ${price}`;
    window.open(`https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewText.trim()) return;
    const next = [
      { id: `r-${Date.now()}`, author: reviewName.trim(), rating: Number(reviewRating), comment: reviewText.trim() },
      ...reviews
    ];
    setReviews(next);
    localStorage.setItem(`subscribe_reviews_${id}`, JSON.stringify(next));
    setReviewName("");
    setReviewText("");
    toast.success("Thank you! Your review has been added.");
  };

  return (
    <div>
      <Link to="/browse" style={{ display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "16px", fontSize: "14px", fontWeight: 600 }}>
        <ArrowLeft size={15} /> Back to listings
      </Link>

      {/* Main Product Overview */}
      <div className="glass-panel detail-grid" style={{ marginBottom: "28px" }}>
        <div className="item-thumb" style={{ height: "280px", padding: "32px" }}>
          {discountPct > 0 && <span className="discount-tag">{discountPct}% OFF</span>}
          <img src={getImageKitUrl(plan.logo, { width: 320 })} alt={plan.title} style={{ width: "136px", height: "136px" }} />
        </div>

        <div>
          <h1 style={{ fontSize: "30px", marginBottom: "6px", letterSpacing: "-0.6px" }}>{plan.title}</h1>
          <p style={{ fontSize: "13.5px", color: "var(--muted)", marginBottom: "16px" }}>
            Seller: <strong style={{ color: "var(--text)" }}>{plan.seller}</strong> &bull; {plan.sold} orders &bull; Replacement Warranty Included
          </p>

          <div style={{ marginBottom: "18px" }}>
            <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--muted)", marginBottom: "8px", textTransform: "uppercase" }}>
              Choose Plan Duration
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "10px" }}>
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
                  style={{ flexDirection: "column", alignItems: "flex-start", padding: "12px 16px", gap: "2px" }}
                >
                  <span style={{ fontSize: "12px", opacity: 0.85 }}>{opt.label}</span>
                  <span style={{ fontSize: "18px", fontWeight: 800 }}>Rs. {opt.val}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="price-block" style={{ marginBottom: "14px" }}>
            <span style={{ fontSize: "34px", fontWeight: 800 }}>Rs. {price}</span>
            {plan.old_price > price && <span className="old-price" style={{ fontSize: "17px" }}>Rs. {plan.old_price}</span>}
          </div>

          <p style={{ fontSize: "15px", color: "var(--text-secondary)", marginBottom: "16px" }}>{plan.description}</p>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px", marginBottom: "22px", fontSize: "14px" }}>
            {(plan.features || []).map((f, idx) => (
              <li key={idx} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="var(--green)" /> {f}
              </li>
            ))}
          </ul>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button type="button" className="btn lg primary" onClick={handleBuyNow}>
              <Zap size={16} /> Buy Now
            </button>
            <button type="button" className="btn lg" onClick={() => onAddCart(plan.id, selectedCycle)}>
              <ShoppingCart size={16} /> Add to Cart
            </button>
            <button type="button" className={clsx("btn lg", watched && "danger")} onClick={() => onToggleWatch(plan.id)}>
              <Heart size={16} fill={watched ? "currentColor" : "none"} />
              {watched ? "Saved" : "Watchlist"}
            </button>
            <button type="button" className="btn lg whatsapp" onClick={orderWa}>
              <MessageCircle size={16} /> Support on WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* How to Redeem Guide & Easy Support */}
      <div className="cart-grid" style={{ marginBottom: "28px" }}>
        <div className="glass-panel">
          <h2 style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px", fontSize: "20px" }}>
            <BookOpen size={19} color="var(--accent)" /> How to Redeem This Subscription
          </h2>
          <div>
            <div className="redeem-step">
              <span className="step-num">1</span>
              <div>
                <strong>Select Duration &amp; Checkout</strong>
                <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
                  Pick Monthly, Quarterly, or Yearly above and click <em>Buy Now</em> to open checkout.
                </p>
              </div>
            </div>
            <div className="redeem-step">
              <span className="step-num">2</span>
              <div>
                <strong>Pay via UPI &amp; Copy Your 12-Digit UTR</strong>
                <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
                  Scan the merchant UPI QR or copy the UPI ID, complete the payment, and enter the 12-digit UTR number.
                </p>
              </div>
            </div>
            <div className="redeem-step">
              <span className="step-num">3</span>
              <div>
                <strong>Receive User ID &amp; Password via Email</strong>
                <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
                  Once our admin verifies your UTR, your login credentials and profile PIN are emailed to you via Resend.
                </p>
              </div>
            </div>
            <div className="redeem-step">
              <span className="step-num">4</span>
              <div>
                <strong>Log In &amp; Follow Fair-Use Rules</strong>
                <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
                  Sign in on your supported device using the provided profile/slot without changing the account password.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel">
          <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>FAQs &amp; Easy Support</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "18px" }}>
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
                      fontSize: "14px",
                      cursor: "pointer",
                      textAlign: "left"
                    }}
                  >
                    {item.q}
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && <p style={{ fontSize: "13px", color: "var(--muted)", marginTop: "8px" }}>{item.a}</p>}
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link to="/support" className="btn" style={{ flex: 1 }}>
              <LifeBuoy size={15} /> Open Support Center
            </Link>
            <button type="button" className="btn whatsapp" style={{ flex: 1 }} onClick={orderWa}>
              <MessageCircle size={15} /> Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>

      {/* Customer Reviews */}
      <div className="glass-panel" style={{ marginBottom: "36px" }}>
        <h2 style={{ fontSize: "20px", marginBottom: "14px" }}>Customer Reviews ({reviews.length})</h2>
        <div className="cart-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {reviews.map((rev) => (
              <div key={rev.id} className="review-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>{rev.author}</strong>
                  <span style={{ display: "inline-flex", gap: "2px", color: "var(--yellow)" }}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} size={13} fill="currentColor" />
                    ))}
                  </span>
                </div>
                <p style={{ fontSize: "13.5px", color: "var(--text-secondary)" }}>{rev.comment}</p>
              </div>
            ))}
          </div>

          <form className="form-col" style={{ marginTop: 0 }} onSubmit={handleAddReview}>
            <strong style={{ fontSize: "15px" }}>Leave a Review</strong>
            <input
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              placeholder="Your Name"
              required
            />
            <select value={reviewRating} onChange={(e) => setReviewRating(e.target.value)}>
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Good</option>
              <option value={3}>3 Stars — Average</option>
              <option value={2}>2 Stars — Below Average</option>
              <option value={1}>1 Star — Poor</option>
            </select>
            <textarea
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your experience with activation and support..."
              required
            />
            <button type="submit" className="btn primary">Submit Review</button>
          </form>
        </div>
      </div>

      {/* Related Subscriptions */}
      {related.length > 0 && (
        <section>
          <div className="section-head">
            <h2 className="section-title">Related Subscriptions</h2>
            <Link to={`/browse?cat=${plan.category}`} className="btn">View All &rarr;</Link>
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
