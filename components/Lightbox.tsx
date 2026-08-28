"use client";

import { useEffect, useRef } from "react";
import { GALLERY } from "@/data/gallery";
import { useUIStore } from "@/store/useUIStore";

export default function Lightbox() {
  const lightboxIndex = useUIStore((s) => s.lightboxIndex);
  const closeLightbox = useUIStore((s) => s.closeLightbox);
  const setLightboxIndex = useUIStore((s) => s.setLightboxIndex);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const isOpen = lightboxIndex !== null;
  const g = isOpen ? GALLERY[lightboxIndex!] : null;

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    if (isOpen) closeBtnRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") setLightboxIndex((lightboxIndex! - 1 + GALLERY.length) % GALLERY.length);
      if (e.key === "ArrowRight") setLightboxIndex((lightboxIndex! + 1) % GALLERY.length);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, lightboxIndex, closeLightbox, setLightboxIndex]);

  return (
    <div className={`lightbox${isOpen ? " open" : ""}`} id="lightbox" role="dialog" aria-modal="true">
      <button
        className="lb-nav prev"
        id="lbPrev"
        aria-label="Previous image"
        onClick={() => setLightboxIndex(((lightboxIndex ?? 0) - 1 + GALLERY.length) % GALLERY.length)}
      >
        ‹
      </button>
      <div
        className="lb-frame"
        id="lbFrame"
        style={{
          borderRadius: 12,
          background: g ? `linear-gradient(135deg, ${g.swatch[0]}, ${g.swatch[1]})` : undefined,
        }}
      />
      <button
        className="lb-nav next"
        id="lbNext"
        aria-label="Next image"
        onClick={() => setLightboxIndex(((lightboxIndex ?? 0) + 1) % GALLERY.length)}
      >
        ›
      </button>
      <div className="lb-controls">
        <button
          className="modal-close"
          id="lbClose"
          aria-label="Close gallery"
          style={{ position: "static", color: "#fff" }}
          ref={closeBtnRef}
          onClick={closeLightbox}
        >
          ✕
        </button>
      </div>
      <div className="lb-caption" id="lbCaption">
        {g ? `${g.label} — ${lightboxIndex! + 1} / ${GALLERY.length}` : ""}
      </div>
    </div>
  );
}
