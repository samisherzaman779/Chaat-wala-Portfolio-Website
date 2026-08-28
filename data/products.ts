import type { Product } from "@/types";
import Image from "next/image";

export const PRODUCTS: Product[] = [
  { id: "chana-special", name: "Special Chana Chat", desc: "Boiled chana, tamarind & mint chutney, sev, lemon.", price: 250, category: "specials", tags: ["Vegetarian", "Best Seller"], swatch: ["#E8482C", "#f2894f"], available: true },
  { id: "papri-chat", name: "Papri Chat", desc: "Crispy papri, potato, yogurt, tamarind chutney, sev.", price: 230, category: "chaat", tags: ["Vegetarian", "Crunchy"], swatch: ["#d7c15a", "#E8482C"], available: true },
  { id: "aloo-chana", name: "Aloo Chana Chat", desc: "Chana and boiled potato tossed with masala and chutneys.", price: 220, category: "chaat", tags: ["Vegetarian"], swatch: ["#4C7A3B", "#d7c15a"], available: true },
  { id: "dahi-baray", name: "Dahi Baray", desc: "Lentil fritters soaked in spiced yogurt and tamarind.", price: 260, category: "specials", tags: ["Vegetarian", "Cold"], swatch: ["#f2894f", "#4C7A3B"], available: true },
  { id: "samosa", name: "Samosa (2 pcs)", desc: "Crispy fried samosas with potato & pea filling.", price: 120, category: "snacks", tags: ["Fried"], swatch: ["#E8482C", "#d7c15a"], available: true },
  { id: "pakora", name: "Mixed Pakora", desc: "Assorted vegetable fritters, served with chutney.", price: 150, category: "snacks", tags: ["Fried", "Vegetarian"], swatch: ["#4C7A3B", "#f2894f"], available: true },
  { id: "lassi", name: "Sweet Lassi", desc: "Chilled, thick, classic sweet yogurt drink.", price: 180, category: "drinks", tags: ["Cold", "Sweet"], swatch: ["#f2894f", "#fffdf7"], available: true },
  { id: "soda", name: "Masala Soda", desc: "Fizzy soda with black salt, lemon and mint.", price: 100, category: "drinks", tags: ["Cold"], swatch: ["#4C7A3B", "#E8482C"], available: true },
  { id: "fruit-chat", name: "Fruit Chaat", desc: "Seasonal fruit tossed with chaat masala and lemon.", price: 200, category: "chaat", tags: ["Vegetarian", "Seasonal"], swatch: ["#d7c15a", "#4C7A3B"], available: false },
];

export const SIGNATURE_PRODUCT_ID = "chana-special";
