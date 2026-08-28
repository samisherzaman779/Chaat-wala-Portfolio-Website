export type ProductCategory = "chaat" | "snacks" | "drinks" | "specials";

export interface Product {
  id: string;
  name: string;
  desc: string;
  price: number;
  category: ProductCategory;
  tags: string[];
  swatch: [string, string];
  available: boolean;
}

export interface GalleryItem {
  id: number;
  label: string;
  swatch: [string, string];
}

export interface Review {
  author: string;
  rating: number;
  text: string;
  source: string;
}

export interface DayHours {
  day: string;
  open: string; // "HH:MM", 24h
  close: string; // "HH:MM", 24h — may exceed 24:00 semantics via wraparound
}

export interface BuilderOption {
  id: string;
  label: string;
  price: number;
}

export interface BuilderConfig {
  base: BuilderOption[];
  spice: BuilderOption[];
  toppings: BuilderOption[];
  basePrice: number;
}

export interface BusinessConfig {
  name: string;
  phone: string;
  whatsapp: string;
  address: string;
  mapsUrl: string;
  timezone: string;
  currency: string;
  hours: DayHours[];
  instagramUrl: string;
  facebookUrl: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
