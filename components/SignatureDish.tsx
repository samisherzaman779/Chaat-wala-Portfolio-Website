"use client";

import { PRODUCTS, SIGNATURE_PRODUCT_ID } from "@/data/products";
import { useUIStore } from "@/store/useUIStore";

export default function SignatureDish() {
  const openProductModal = useUIStore((s) => s.openProductModal);
  const product = PRODUCTS.find((p) => p.id === SIGNATURE_PRODUCT_ID)!;

  return (
    <section className="light-section section-pad" id="signature">
      <div className="container signature-wrap" data-reveal>
        <div className="plate-art">
          <div className="chaat-fill" />
        </div>
        <div>
          <p className="eyebrow">The Signature</p>
          <h2 className="signature-name">{product.name}</h2>
          <p className="muted" style={{ maxWidth: 440, lineHeight: 1.65, fontSize: 16 }}>
            Boiled white chana tossed with onion, tomato, green chilli, tamarind chutney and mint
            chutney, finished with sev and a squeeze of lemon. Our most-ordered dish, every single day.
          </p>
          <div className="tag-row">
            {product.tags.map((tag) => (
              <span className="tag-pill" key={tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className="price-tag">
            Rs. {product.price}
          </div>
          <button className="btn-primary" onClick={() => openProductModal(product.id)}>
            Order This
          </button>
        </div>
      </div>
    </section>
  );
}
