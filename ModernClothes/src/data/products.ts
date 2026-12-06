import raw from "./products.json";
import { validateProducts } from "../lib/validateProducts";
import type { Product } from "../types";

const result = validateProducts(raw);

export const catalog: Product[] = result.products;
export const catalogIssues = result.issues;

if (import.meta.env.DEV && catalogIssues.length) {
  console.warn("[ModernClothes] Masalah data produk:", catalogIssues);
}

const byId = new Map(catalog.map((p) => [p.id, p]));
export function getProduct(id: string | undefined): Product | undefined {
  return id ? byId.get(id) : undefined;
}
