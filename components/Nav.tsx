"use client";

import { useEffect, useState } from "react";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";
import { useUIStore } from "@/store/useUIStore";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const setMobileNavOpen = useUIStore((s) => s.setMobileNavOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-nav${scrolled ? " scrolled" : ""}`} id="siteNav">
      <div className="nav-inner">
        <a href="#home" className="brand">
          <span className="dot" /> {BUSINESS.name}
        </a>
        <nav className="desktop-links" aria-label="Primary">
          <a href="#menu">Menu</a>
          <a href="#story">Story</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#location">Location</a>
        </nav>
        <a
          href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)}
          target="_blank"
          rel="noopener"
          className="nav-cta"
          id="navOrderBtn"
        >
          Order on WhatsApp
        </a>
        <button
          className="hamburger"
          id="openMobileNav"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobilePanel"
          onClick={() => setMobileNavOpen(true)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </header>
  );
}
