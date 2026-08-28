"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (document.readyState === "complete") {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount-triggered entrance animation flag
      setLoaded(true);
      return;
    }
    const onLoad = () => setLoaded(true);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return (
    <section className={`hero${loaded ? " loaded" : ""}`} id="home">
      <div className="container hero-grid">
        <div>
          <p className="eyebrow">Karachi Street Chaat</p>
          <h1 id="heroHeading">
            <span className="line">
              <span>Fresh. Spicy.</span>
            </span>
            <span className="line">
              <span className="accent-word">Made to order.</span>
            </span>
          </h1>
          <p className="hero-sub">
            Real chana chaat and papri chaat, tossed to order with tamarind, mint and papri crunch — the
            way it&apos;s meant to be eaten. No shortcuts, no pre-mix.
          </p>
          <div className="hero-ctas">
            <a href="#menu" className="btn-primary">
              Explore Menu
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a href="#location" className="btn-ghost">
              Find Us
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="plate-ring" />
          <div
            style={{
              width: "78%",
              aspectRatio: "1/1",
              borderRadius: "50%",
              background: "radial-gradient(circle at 35% 30%, #fffdf7, #e8ddc2 75%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 30px 70px -20px rgba(0,0,0,0.6), inset 0 0 0 8px rgba(26,21,18,0.06)",
            }}
          >
            <div
              style={{
                width: "58%",
                height: "58%",
                borderRadius: "50%",
                background:
                  "conic-gradient(from 210deg, #E8482C, #f2894f, #d7c15a, #4C7A3B, #E8482C)",
                boxShadow: "inset 0 8px 20px rgba(0,0,0,0.28)",
              }}
            />
          </div>
          <div className="hero-badge">
            🌶️ <b>Chef&apos;s pick:</b>&nbsp;Special Chana Chat
          </div>
        </div>
      </div>
    </section>
  );
}
