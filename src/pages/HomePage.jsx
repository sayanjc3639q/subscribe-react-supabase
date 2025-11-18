import React, { useState } from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import {
  ArrowRight,
  Tv,
  Music,
  Gamepad2,
  Cpu,
  Layers,
  ShieldCheck,
  Mail,
  QrCode,
  LifeBuoy,
  CheckCircle2
} from "lucide-react";
import PlanCard from "../components/PlanCard";
import { getImageKitUrl } from "../lib/imagekit";
import { useShopStore } from "../store/useShopStore";

const CATEGORY_META = [
  { key: "video", title: "Entertainment", desc: "4K OTT & live sports", icon: Tv },
  { key: "music", title: "Music", desc: "Ad-free lossless audio", icon: Music },
  { key: "gaming", title: "Gaming", desc: "Console, PC & Nitro passes", icon: Gamepad2 },
  { key: "productivity", title: "AI & Productivity", desc: "ChatGPT, Canva, Figma & Notion", icon: Cpu },
  { key: "bundle", title: "Premium Bundles", desc: "Multi-app combo savings", icon: Layers }
];

const HERO_BRANDS = [
  { id: "netflix-4k", name: "Netflix 4K", logo: "/logos/netflix.svg" },
  { id: "spotify-ind", name: "Spotify", logo: "/logos/spotify.svg" },
  { id: "chatgpt-plus", name: "ChatGPT+", logo: "/logos/chatgpt.svg" },
  { id: "prime-video", name: "Prime Video", logo: "/logos/prime.svg" },
  { id: "canva-pro", name: "Canva Pro", logo: "/logos/canva.svg" },
  { id: "xbox-pass", name: "Xbox Pass", logo: "/logos/xbox.svg" }
];

export default function HomePage({ plans, cycle, setCycle, onAddCart, onToggleWatch, watchIds }) {
  const { loading } = useShopStore();
  const [dealCat, setDealCat] = useState("all");
  const [dealSort, setDealSort] = useState("featured");

  const priceKey = cycle === "yearly" ? "price_yearly" : cycle === "quarterly" ? "price_quarterly" : "price_monthly";

  let dealPlans = plans.filter((p) => dealCat === "all" || p.category === dealCat);
  if (dealSort === "low") dealPlans = [...dealPlans].sort((a, b) => a[priceKey] - b[priceKey]);
  if (dealSort === "high") dealPlans = [...dealPlans].sort((a, b) => b[priceKey] - a[priceKey]);
  if (dealSort === "discount") {
    dealPlans = [...dealPlans].sort(
      (a, b) => (b.old_price - b[priceKey]) / b.old_price - (a.old_price - a[priceKey]) / a.old_price
    );
  }

  const bundles = plans.filter((p) => p.category === "bundle");

  return (
    <div>
      {/* Hero Section (F-Pattern Heatmap: Headline + Primary CTA top-left) */}
      <section className="hero-grid">
        <div>
          <h1>Your Digital World. One Better Price.</h1>
          <p className="hero-lead">
            Discover verified OTT, music, gaming, and AI subscriptions with transparent UPI checkout and email credential delivery.
          </p>
          <div className="hero-ctas">
            <Link to="/browse" className="btn lg primary">
              Explore Deals <ArrowRight size={16} />
            </Link>
            <a href="#featured-categories" className="btn lg">
              Explore Categories
            </a>
          </div>
          <div className="hero-trust-row">
            <span><CheckCircle2 size={14} color="var(--green)" /> Pay via UPI + UTR</span>
            <span><CheckCircle2 size={14} color="var(--green)" /> Credentials Emailed via Resend</span>
            <span><CheckCircle2 size={14} color="var(--green)" /> Replacement Support</span>
          </div>
        </div>

        <div className="hero-showcase" aria-label="Featured subscription brands">
          {HERO_BRANDS.map((brand) => (
            <Link key={brand.id} to={`/item/${brand.id}`} className="showcase-tile">
              <img src={getImageKitUrl(brand.logo, { width: 120 })} alt={brand.name} />
              <span>{brand.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section id="featured-categories" className="section-block">
        <div className="section-head">
          <h2 className="section-title">Browse by Category</h2>
          <Link to="/browse" className="btn">View All &rarr;</Link>
        </div>

        <div className="categories-grid">
          {CATEGORY_META.map((cat) => {
            const Icon = cat.icon;
            const count = plans.filter((p) => p.category === cat.key).length;
            return (
              <Link key={cat.key} to={`/browse?cat=${cat.key}`} className="category-tile">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Icon size={20} color="var(--accent)" />
                  <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 600 }}>{count} plans</span>
                </div>
                <strong style={{ fontSize: "16px" }}>{cat.title}</strong>
                <span style={{ fontSize: "13px", color: "var(--muted)" }}>{cat.desc}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Deals */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">Today&apos;s Top Deals</h2>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
            <div className="segmented-control" role="group" aria-label="Billing duration">
              {["monthly", "quarterly", "yearly"].map((c) => (
                <button
                  key={c}
                  type="button"
                  className={clsx("segmented-btn", cycle === c && "active")}
                  onClick={() => setCycle(c)}
                >
                  {c}
                </button>
              ))}
            </div>

            <select
              value={dealSort}
              onChange={(e) => setDealSort(e.target.value)}
              aria-label="Sort featured deals"
              style={{
                padding: "9px 12px",
                borderRadius: "8px",
                border: "1px solid var(--border-strong)",
                background: "var(--surface-2)",
                color: "var(--text)",
                fontSize: "13px"
              }}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="discount">Highest Discount</option>
            </select>
          </div>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "18px" }}>
          {[
            { key: "all", label: "All" },
            { key: "video", label: "Entertainment" },
            { key: "music", label: "Music" },
            { key: "gaming", label: "Gaming" },
            { key: "productivity", label: "AI & Tools" },
            { key: "bundle", label: "Bundles" }
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={clsx("btn", dealCat === tab.key && "primary")}
              onClick={() => setDealCat(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="listings-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="item-card" style={{ height: "280px" }}>
                <div className="skeleton" style={{ height: "120px" }} />
                <div className="skeleton" style={{ height: "20px", width: "75%" }} />
                <div className="skeleton" style={{ height: "38px" }} />
              </div>
            ))}
          </div>
        ) : (
          <div className="listings-grid">
            {dealPlans.slice(0, 8).map((p) => (
              <PlanCard
                key={p.id}
                plan={p}
                cycle={cycle}
                onAddCart={onAddCart}
                onToggleWatch={onToggleWatch}
                isWatched={watchIds.includes(p.id)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Special Offers & Bundles */}
      {bundles.length > 0 && (
        <section className="section-block">
          <div className="section-head">
            <h2 className="section-title">Combo Bundles</h2>
            <Link to="/browse?cat=bundle" className="btn">All Bundles &rarr;</Link>
          </div>

          <div className="bundles-grid">
            {bundles.map((b) => {
              const bundlePrice = b[priceKey];
              const savings = Math.max(0, b.old_price - bundlePrice);
              return (
                <div key={b.id} className="bundle-card">
                  <div>
                    <Link to={`/item/${b.id}`} style={{ fontSize: "17px", fontWeight: 700, color: "var(--text)", display: "block", marginBottom: "6px" }}>
                      {b.title}
                    </Link>
                    <p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "12px" }}>{b.description}</p>
                    <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "5px", fontSize: "13px", color: "var(--text-secondary)" }}>
                      {(b.features || []).map((f, idx) => (
                        <li key={idx} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <CheckCircle2 size={14} color="var(--green)" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "12px" }}>
                    <div>
                      <div className="price-block">
                        <span className="item-price">Rs. {bundlePrice}</span>
                        <span className="old-price">Rs. {b.old_price}</span>
                      </div>
                      {savings > 0 && (
                        <span style={{ fontSize: "12px", color: "var(--green)", fontWeight: 600 }}>
                          Save Rs. {savings} vs MRP
                        </span>
                      )}
                    </div>
                    <button type="button" className="btn primary" onClick={() => onAddCart(b.id)}>
                      Add Bundle
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* How to Redeem & Support */}
      <section className="section-block">
        <div className="section-head">
          <h2 className="section-title">How to Redeem &amp; Support</h2>
          <Link to="/support" className="btn">Need Help? Support &amp; FAQs &rarr;</Link>
        </div>

        <div className="trust-grid">
          <div className="trust-card">
            <QrCode size={22} color="var(--accent)" />
            <strong>1. Pay via UPI</strong>
            <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Scan the merchant UPI QR or copy the UPI ID at checkout and complete your transfer.
            </p>
          </div>
          <div className="trust-card">
            <ShieldCheck size={22} color="var(--accent)" />
            <strong>2. Submit 12-Digit UTR</strong>
            <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Enter your UPI UTR reference number so our admin can verify your payment.
            </p>
          </div>
          <div className="trust-card">
            <Mail size={22} color="var(--accent)" />
            <strong>3. Receive Credentials</strong>
            <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Get your subscription User ID, Password/PIN, and setup guide directly in your email.
            </p>
          </div>
          <div className="trust-card">
            <LifeBuoy size={22} color="var(--accent)" />
            <strong>4. Easy Support &amp; Warranty</strong>
            <p style={{ fontSize: "13.5px", color: "var(--muted)" }}>
              Daily WhatsApp &amp; email support (9 AM – 11 PM IST) with full-term replacement coverage.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
