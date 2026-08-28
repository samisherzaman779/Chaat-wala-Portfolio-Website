import type { BuilderConfig } from "@/types";

export const BUILDER_CONFIG: BuilderConfig = {
  base: [
    { id: "chana", label: "Chana", price: 0 },
    { id: "aloo", label: "Aloo", price: 0 },
    { id: "mixed", label: "Mixed", price: 20 },
  ],
  spice: [
    { id: "mild", label: "Mild", price: 0 },
    { id: "medium", label: "Medium", price: 0 },
    { id: "spicy", label: "Spicy", price: 10 },
  ],
  toppings: [
    { id: "imli", label: "Imli Chutney", price: 15 },
    { id: "chutney", label: "Green Chutney", price: 15 },
    { id: "papri", label: "Papri", price: 20 },
    { id: "sev", label: "Sev", price: 15 },
    { id: "dahi", label: "Dahi", price: 25 },
    { id: "pomegranate", label: "Anar", price: 30 },
  ],
  basePrice: 200,
};
