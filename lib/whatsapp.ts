import { BUSINESS } from "@/data/business";
import type { Product } from "@/types";

/** Builds a wa.me deep link for a given free-text message. */
export function buildWhatsAppUrl(message: string): string {
  const digits = (BUSINESS.whatsapp || "").replace(/[^0-9]/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function orderProductMessage(product: Product): string {
  return `Assalam o Alaikum, I'd like to order:\n1 x ${product.name}\n\nTotal: ${BUSINESS.currency} ${product.price}`;
}

export function orderBuilderMessage(params: {
  baseLabel: string;
  spiceLabel: string;
  toppingLabels: string[];
  total: number;
}): string {
  const { baseLabel, spiceLabel, toppingLabels, total } = params;
  return `Assalam o Alaikum, I'd like to order a custom chaat bowl:\nBase: ${baseLabel}\nSpice: ${spiceLabel}\nToppings: ${
    toppingLabels.length ? toppingLabels.join(", ") : "None"
  }\n\nTotal: ${BUSINESS.currency} ${total}`;
}

export const GENERIC_ORDER_MESSAGE = "Assalam o Alaikum, I'd like to place an order.";
