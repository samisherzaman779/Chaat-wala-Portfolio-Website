"use client";

import { useEffect, useRef } from "react";
import { PRODUCTS } from "@/data/products";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, orderProductMessage } from "@/lib/whatsapp";
import { useUIStore } from "@/store/useUIStore";

export default function ProductModal() {
  const activeProductId = useUIStore((s) => s.activeProductId);
  const closeProductModal = useUIStore((s) => s.closeProductModal);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusedEl = useRef<HTMLElement | null>(null);

  const isOpen = !!activeProductId;
  const product = PRODUCTS.find((p) => p.id === activeProductId);

  useEffect(() => {
    if (isOpen) {
      lastFocusedEl.current = document.activeElement as HTMLElement;
      document.body.style.overflow = "hidden";
      closeBtnRef.current?.focus();
    } else {
      document.body.style.overflow = "";
      lastFocusedEl.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeProductModal();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeProductModal]);

  return (
    <div
      className={`modal-overlay${isOpen ? " open" : ""}`}
      id="productModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeProductModal();
      }}
    >
      <div className="modal-box" style={{ position: "relative" }}>
        <button className="modal-close" id="modalCloseBtn" aria-label="Close" ref={closeBtnRef} onClick={closeProductModal}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {product && (
          <>
            <div
              className="modal-swatch"
              id="modalSwatch"
              style={{ background: `linear-gradient(135deg, ${product.swatch[0]}, ${product.swatch[1]})` }}
            />
            <p className="p-cat" id="modalCat">
              {product.category}
              {!product.available ? " · Sold out today" : ""}
            </p>
            <h3 id="modalTitle">{product.name}</h3>
            <p className="muted" id="modalDesc" style={{ lineHeight: 1.6, fontSize: 14.5 }}>
              {product.desc}
            </p>
            <p className="price-tag" id="modalPrice">
              {BUSINESS.currency} {product.price}
            </p>
            <div className="tag-row" id="modalTags">
              {product.tags.map((tag) => (
                <span className="tag-pill" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
            <div className="modal-actions">
              <button
                className="btn-primary"
                id="modalOrderBtn"
                disabled={!product.available}
                onClick={() => {
                  if (product.available) {
                    window.open(buildWhatsAppUrl(orderProductMessage(product)), "_blank", "noopener");
                  }
                }}
              >
                {product.available ? "Order on WhatsApp" : "Currently Unavailable"}
              </button>
              <button className="btn-ghost" id="modalCloseBtn2" onClick={closeProductModal}>
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
