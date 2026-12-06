/**
 * Single source of truth for store configuration (design rules 23.4 & 32.3).
 * Every value left empty is PENDING CONFIGURATION: it is hidden from public UI
 * or shown as a non-link fallback. Never put invented values here.
 */
import type { CollectionConfig } from "../types";

export const STORE = {
  name: "ModernClothes",
  tagline: "Trendy Fashion for Everyone.",
  /**
   * PORTFOLIO DEMO VALUES. Replace with the real data before running a real store.
   * WhatsApp number: international format, digits only (no +, spaces or dashes).
   */
  whatsappNumber: "6281200000000",
  /** Demo profile URLs (https://...). Replace with real accounts. Leave a value empty to hide it. */
  social: {
    tiktok: "https://www.tiktok.com/@modernclothes.demo",
    instagram: "https://www.instagram.com/modernclothes.demo",
    facebook: "https://www.facebook.com/modernclothes.demo",
  },
  /** Demo address on the reserved ".example" domain. Replace with a real email. */
  email: "hello@modernclothes.example",
  /** Short public store info. Leave empty to hide. */
  storeInfo: "Toko fashion online. Pemesanan dan konsultasi melalui WhatsApp.",
} as const;

export const LOW_STOCK_THRESHOLD = 10;

/** Manually curated New Arrivals (product IDs). PENDING CONFIGURATION: empty hides the section. */
export const NEW_ARRIVAL_PRODUCT_IDS: string[] = [];

/**
 * Curated collections. PORTFOLIO DEMO: names and groupings are examples built from existing product IDs.
 * Replace freely. `heroImage` is optional (the first product image is used when omitted).
 */
export const COLLECTIONS: CollectionConfig[] = [
  {
    id: "everyday-essentials",
    title: "Everyday Essentials",
    description: "Pilihan dasar yang nyaman dan mudah dipadukan untuk dipakai setiap hari.",
    productIds: ["prod-1", "prod-6", "prod-9", "prod-29", "prod-25", "prod-11", "prod-15", "prod-20"],
  },
  {
    id: "tailored-classics",
    title: "Tailored Classics",
    description: "Potongan rapi dan siluet klasik untuk tampilan yang elegan.",
    productIds: ["prod-2", "prod-26", "prod-30", "prod-3", "prod-31", "prod-32", "prod-16", "prod-8"],
  },
  {
    id: "street-utility",
    title: "Street & Utility",
    description: "Gaya kasual urban dengan detail fungsional.",
    productIds: ["prod-10", "prod-19", "prod-27", "prod-14", "prod-21", "prod-7", "prod-18", "prod-12"],
  },
  {
    id: "active-outdoor",
    title: "Active & Outdoor",
    description: "Perlengkapan untuk bergerak dan beraktivitas di luar ruangan.",
    productIds: ["prod-24", "prod-33", "prod-28", "prod-34", "prod-27", "prod-10"],
  },
];

export const FEATURED_COLLECTION_LIMIT = 4;
export const SHOP_PAGE_SIZE = 12;

export const STORAGE_KEYS = {
  theme: "mc:theme:v1",
  cart: "mc:cart:v1",
  wishlist: "mc:wishlist:v1",
  customer: "mc:customer:v1",
  introSeen: "mc:intro-seen:v1", // sessionStorage
} as const;
