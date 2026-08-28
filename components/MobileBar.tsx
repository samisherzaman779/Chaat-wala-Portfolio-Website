import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";

export default function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <a href="#home">
        🏠<span>Home</span>
      </a>
      <a href="#menu">
        📋<span>Menu</span>
      </a>
      <a
        href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)}
        target="_blank"
        rel="noopener"
        className="mid"
        id="mobileBarWa"
        aria-label="Order on WhatsApp"
      >
        💬
      </a>
      <a href="#location">
        📍<span>Location</span>
      </a>
      <a href={`tel:${BUSINESS.phone}`}>
        📞<span>Call</span>
      </a>
    </nav>
  );
}
