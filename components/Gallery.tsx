"use client";

import { GALLERY } from "@/data/gallery";
import { useUIStore } from "@/store/useUIStore";

export default function Gallery() {
  const openLightbox = useUIStore((s) => s.openLightbox);

  return (
    <section className="light-section section-pad" id="gallery">
      <div className="container">
        <div className="section-head" data-reveal>
          <div>
            <p className="eyebrow">Gallery</p>
            <h2>A Look Inside</h2>
          </div>
          <p className="section-note muted">
            Replace these placeholder tiles with real photos of your food, stall and customers.
          </p>
        </div>
        <div className="gallery-grid" id="galleryGrid" data-reveal>
          {GALLERY.map((g, i) => (
            <button
              key={g.id}
              className="g-item"
              data-index={i}
              style={{ background: `linear-gradient(135deg, ${g.swatch[0]}, ${g.swatch[1]})` }}
              onClick={() => openLightbox(i)}
            >
              <span>{g.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
