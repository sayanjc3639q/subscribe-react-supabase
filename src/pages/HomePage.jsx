import React from "react";
import { Link } from "react-router-dom";
import clsx from "clsx";
import { ArrowRight, ShieldCheck } from "lucide-react";
import PlanCard from "../components/PlanCard";
import { getImageKitUrl } from "../lib/imagekit";

export default function HomePage({ plans, cycle, setCycle, onAddCart, onToggleWatch, watchIds }) {
  return (
    <div>
      <section className="shop-banner">
        <div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: "rgba(255,255,255,0.14)", padding: "4px 12px", borderRadius: "999px", fontSize: "12px", fontWeight: 700, marginBottom: "12px" }}>
            <ShieldCheck size={13} /> Digital Subscriptions Storefront
          </span>
          <h1>Verified OTT &amp; Music Deals</h1>
          <p>Save on streaming, music, and gaming subscriptions with instant WhatsApp activation and email receipts.</p>
          <Link to="/browse" className="btn white">
            Shop All Deals <ArrowRight size={15} />
          </Link>
        </div>
        <div className="hero-logos">
          <img src={getImageKitUrl("/logos/netflix.svg")} alt="Netflix" />
          <img src={getImageKitUrl("/logos/prime.svg")} alt="Prime Video" />
          <img src={getImageKitUrl("/logos/hotstar.svg")} alt="Hotstar" />
          <img src={getImageKitUrl("/logos/spotify.svg")} alt="Spotify" />
          <img src={getImageKitUrl("/logos/bundle.svg")} alt="Bundles" />
        </div>
      </section>

      <section className="section-head">
        <h2>Today&apos;s Top Deals</h2>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {["monthly", "quarterly", "yearly"].map((c) => (
            <button key={c} className={clsx("btn", cycle === c && "primary")} onClick={() => setCycle(c)}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <div className="listings-grid" style={{ marginBottom: "32px" }}>
        {plans.slice(0, 4).map((p) => (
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

      <section className="section-head">
        <h2>Music, Gaming &amp; Bundles</h2>
        <Link to="/browse">See all &rarr;</Link>
      </section>

      <div className="listings-grid">
        {plans.filter((p) => p.category !== "video").slice(0, 4).map((p) => (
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
    </div>
  );
}
