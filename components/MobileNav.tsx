"use client";

import { useEffect, useRef } from "react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";
import { useUIStore } from "@/store/useUIStore";

const LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Story" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#location", label: "Location" },
];

export default function MobileNav() {
  const open = useUIStore((s) => s.mobileNavOpen);
  const setOpen = useUIStore((s) => s.setMobileNavOpen);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) firstLinkRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [setOpen]);

  return (
    <div className={`mobile-panel${open ? " open" : ""}`} id="mobilePanel">
      <div className="mobile-panel-top">
        <span className="brand">
          <span className="dot" /> {BUSINESS.name}
        </span>
        <button className="close-btn" id="closeMobileNav" aria-label="Close menu" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
      {LINKS.map((link, i) => (
        <a
          key={link.href}
          href={link.href}
          ref={i === 0 ? firstLinkRef : undefined}
          onClick={() => setOpen(false)}
        >
          {link.label}
        </a>
      ))}
      <a
        href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)}
        target="_blank"
        rel="noopener"
        className="btn-primary"
        style={{ marginTop: 30, justifyContent: "center" }}
        id="mobileOrderBtn"
        onClick={() => setOpen(false)}
      >
        Order on WhatsApp
      </a>
    </div>
  );
}
