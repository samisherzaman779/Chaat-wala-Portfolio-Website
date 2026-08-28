"use client";

import { useState } from "react";
import { PRODUCTS } from "@/data/products";
import { BUSINESS } from "@/data/business";
import { useUIStore } from "@/store/useUIStore";
import type { ProductCategory } from "@/types";

const FILTERS: { cat: ProductCategory | "all"; label: string }[] = [
  { cat: "all", label: "All" },
  { cat: "chaat", label: "Chaat" },
  { cat: "snacks", label: "Snacks" },
  { cat: "drinks", label: "Drinks" },
  { cat: "specials", label: "Specials" },
];

export default function Menu() {
  const [activeFilter, setActiveFilter] = useState<ProductCategory | "all">("all");
  const openProductModal = useUIStore((s) => s.openProductModal);

  const visibleProducts =
    activeFilter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section className="section-pad" id="menu">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">The Menu</p>
            <h2>What&apos;s Fresh Today</h2>
          </div>
          <p className="section-note">
            Everything is prepared fresh in small batches — if a dish is marked unavailable, it&apos;s
            already sold out for the day.
          </p>
        </div>

        <div className="filter-row" id="filterRow" data-reveal>
          {FILTERS.map((f) => (
            <button
              key={f.cat}
              className={`filter-btn${activeFilter === f.cat ? " active" : ""}`}
              data-cat={f.cat}
              onClick={() => setActiveFilter(f.cat)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="menu-grid" id="menuGrid" data-reveal>
          {visibleProducts.map((p) => (
            <button
              key={p.id}
              className="product-card"
              data-cat={p.category}
              onClick={() => openProductModal(p.id)}
              aria-disabled={!p.available}
              style={
                {
                  "--sw1": p.swatch[0],
                  "--sw2": p.swatch[1],
                } as React.CSSProperties
              }
            >
              <div className="swatch" />
              <div className="p-cat">
                {p.category}
                {!p.available ? " · Sold out today" : ""}
              </div>
              <div className="p-name">{p.name}</div>
              <div className="p-desc">{p.desc}</div>
              <div className="p-foot">
                <span className="p-price">
                  {BUSINESS.currency} {p.price}
                </span>
                <span style={{ fontSize: 12, color: "var(--muted-dark)" }}>
                  {p.available ? "View →" : "Unavailable"}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
