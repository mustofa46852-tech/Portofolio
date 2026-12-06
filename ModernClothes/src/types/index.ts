export const CATEGORIES = ["T-Shirts", "Outerwear", "Pants", "Footwear"] as const;
export type Category = (typeof CATEGORIES)[number];

/** One recorded stock entry for a color + size combination. Filled by the Project Owner. */
export interface VariantInventoryEntry {
  color: string;
  size: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  brand: string;
  price: number;
  originalPrice: number | null;
  description: string;
  image: string;
  colors: string[];
  sizes: string[];
  stock: number; // legacy product-level number; NEVER used to infer variant stock
  isFeatured: boolean;
  variantInventory: VariantInventoryEntry[];
}

export type Availability = "unconfirmed" | "out" | "low" | "in";

export interface CartItem {
  variantKey: string;
  productId: string;
  name: string;
  image: string;
  price: number; // snapshot at time of adding
  color: string;
  size: string;
  quantity: number;
}

export interface CustomerInfo {
  name: string;
  whatsapp: string;
  address: string;
  city: string;
  postalCode: string;
  notes: string;
}

export interface DirectOrder {
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

export interface CollectionConfig {
  id: string;
  title: string;
  description: string;
  heroImage?: string;
  productIds: string[];
}
