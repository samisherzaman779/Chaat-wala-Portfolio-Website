"use client";

import { useMemo, useState } from "react";
import { BUILDER_CONFIG } from "@/data/builder";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, orderBuilderMessage } from "@/lib/whatsapp";

export default function Builder() {
  const [base, setBase] = useState(BUILDER_CONFIG.base[0].id);
  const [spice, setSpice] = useState(BUILDER_CONFIG.spice[0].id);
  const [toppings, setToppings] = useState<Set<string>>(new Set());

  const total = useMemo(() => {
    let sum = BUILDER_CONFIG.basePrice;
    sum += BUILDER_CONFIG.base.find((o) => o.id === base)?.price || 0;
    sum += BUILDER_CONFIG.spice.find((o) => o.id === spice)?.price || 0;
    toppings.forEach((id) => {
      sum += BUILDER_CONFIG.toppings.find((o) => o.id === id)?.price || 0;
    });
    return sum;
  }, [base, spice, toppings]);

  const fillPct = Math.min(100, Math.round(((total - BUILDER_CONFIG.basePrice) / 150) * 60 + 30));

  function toggleTopping(id: string) {
    setToppings((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  function handleOrder() {
    const baseLabel = BUILDER_CONFIG.base.find((o) => o.id === base)!.label;
    const spiceLabel = BUILDER_CONFIG.spice.find((o) => o.id === spice)!.label;
    const toppingLabels = [...toppings].map((id) => BUILDER_CONFIG.toppings.find((o) => o.id === id)!.label);
    const msg = orderBuilderMessage({ baseLabel, spiceLabel, toppingLabels, total });
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener");
  }

  return (
    <section className="light-section section-pad" id="builder-section">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">Make It Yours</p>
            <h2>Build Your Chaat</h2>
          </div>
          <p className="section-note muted">
            Pick a base, a spice level and your toppings — we&apos;ll calculate the price and send your
            exact order straight to WhatsApp.
          </p>
        </div>

        <div className="builder" data-reveal>
          <div className="builder-plate">
            <div className="plate-visual">
              <div
                className="fill"
                id="builderFill"
                style={{ width: `${fillPct}%`, height: `${fillPct}%` }}
              />
            </div>
            <div className="builder-total" id="builderTotal">
              {BUSINESS.currency} {total}
            </div>
            <button className="btn-primary" id="builderOrderBtn" onClick={handleOrder}>
              Order This Bowl
            </button>
          </div>

          <div>
            <div className="option-group">
              <span className="option-label">01 — Base</span>
              <div className="option-choices" id="baseChoices">
                {BUILDER_CONFIG.base.map((o) => (
                  <button
                    key={o.id}
                    className={`chip${base === o.id ? " selected" : ""}`}
                    data-group="base"
                    data-id={o.id}
                    onClick={() => setBase(o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <span className="option-label">02 — Spice Level</span>
              <div className="option-choices" id="spiceChoices">
                {BUILDER_CONFIG.spice.map((o) => (
                  <button
                    key={o.id}
                    className={`chip${spice === o.id ? " selected" : ""}`}
                    data-group="spice"
                    data-id={o.id}
                    onClick={() => setSpice(o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <span className="option-label">03 — Toppings (choose as many as you like)</span>
              <div className="option-choices" id="toppingChoices">
                {BUILDER_CONFIG.toppings.map((o) => (
                  <button
                    key={o.id}
                    className={`chip multi${toppings.has(o.id) ? " selected" : ""}`}
                    data-group="topping"
                    data-id={o.id}
                    onClick={() => toggleTopping(o.id)}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
