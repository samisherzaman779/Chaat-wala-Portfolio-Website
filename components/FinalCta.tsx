import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, GENERIC_ORDER_MESSAGE } from "@/lib/whatsapp";

export default function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container">
        <p className="eyebrow" style={{ justifyContent: "center" }}>
          Craving Chaat?
        </p>
        <h2>Order in the next 5 minutes.</h2>
        <div className="btn-row">
          <a href={buildWhatsAppUrl(GENERIC_ORDER_MESSAGE)} target="_blank" rel="noopener" className="btn-primary" id="finalCtaWa">
            Order on WhatsApp
          </a>
          <a href={`tel:${BUSINESS.phone}`} className="btn-ghost">
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}
