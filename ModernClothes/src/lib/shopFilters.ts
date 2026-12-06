import type { Category, Product } from "../types";

export type SortKey = "featured" | "price-asc" | "price-desc" | "name-asc" | "name-desc";

export interface ShopFilters {
  q: string;
  category: Category | "";
  brands: string[];
  sizes: string[];
  colors: string[];
  min: number | null;
  max: number | null;
  sort: SortKey;
}

export const SORT_OPTIONS: Array<{ value: SortKey; label: string }> = [
  { value: "featured", label: "Unggulan" },
  { value: "price-asc", label: "Harga terendah" },
  { value: "price-desc", label: "Harga tertinggi" },
  { value: "name-asc", label: "Nama A-Z" },
  { value: "name-desc", label: "Nama Z-A" },
];

export function applyFilters(all: Product[], f: ShopFilters): Product[] {
  const q = f.q.trim().toLowerCase();
  const out = all.filter((p) => {
    if (q && !`${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(q)) return false;
    if (f.category && p.category !== f.category) return false;
    if (f.brands.length && !f.brands.includes(p.brand)) return false;
    if (f.sizes.length && !p.sizes.some((s) => f.sizes.includes(s))) return false;
    if (f.colors.length && !p.colors.some((c) => f.colors.includes(c))) return false;
    if (f.min !== null && p.price < f.min) return false;
    if (f.max !== null && p.price > f.max) return false;
    return true;
  });
  const sorted = [...out];
  switch (f.sort) {
    case "featured":
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured)); // stable: keeps data order within groups
      break;
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }
  return sorted;
}

const LETTER_ORDER = ["XS", "S", "M", "L", "XL", "XXL"];

/** Facet lists derived only from product data. */
export function buildFacets(all: Product[]) {
  const uniq = (xs: string[]) => [...new Set(xs)];
  const sizes = uniq(all.flatMap((p) => p.sizes)).sort((a, b) => {
    const ai = LETTER_ORDER.indexOf(a);
    const bi = LETTER_ORDER.indexOf(b);
    if (ai >= 0 && bi >= 0) return ai - bi;
    if (ai >= 0) return -1;
    if (bi >= 0) return 1;
    return Number(a) - Number(b);
  });
  const prices = all.map((p) => p.price);
  return {
    brands: uniq(all.map((p) => p.brand)).sort(),
    sizes,
    colors: uniq(all.flatMap((p) => p.colors)).sort(),
    minPrice: prices.length ? Math.min(...prices) : 0,
    maxPrice: prices.length ? Math.max(...prices) : 0,
  };
}
