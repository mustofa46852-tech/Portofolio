import { LOW_STOCK_THRESHOLD } from "../config/store";
import type { Availability, Product } from "../types";

export const variantKey = (productId: string, color: string, size: string) => `${productId}|${color}|${size}`;

/** Stock of a combination. Anything not recorded in variantInventory counts as 0 (unavailable). */
export function getVariantStock(p: Product, color: string, size: string): number {
  return p.variantInventory.find((e) => e.color === color && e.size === size)?.stock ?? 0;
}

export function hasInventoryData(p: Product): boolean {
  return p.variantInventory.length > 0;
}

export function totalRecordedStock(p: Product): number {
  return p.variantInventory.reduce((n, e) => n + e.stock, 0);
}

export function getAvailability(p: Product): Availability {
  if (!hasInventoryData(p)) return "unconfirmed";
  const total = totalRecordedStock(p);
  if (total <= 0) return "out";
  return total <= LOW_STOCK_THRESHOLD ? "low" : "in";
}

export function isPurchasable(p: Product): boolean {
  return totalRecordedStock(p) > 0;
}

/** Whether a color can be chosen, optionally given an already selected size. */
export function isColorAvailable(p: Product, color: string, size?: string): boolean {
  return p.variantInventory.some((e) => e.color === color && e.stock > 0 && (!size || e.size === size));
}

export function isSizeAvailable(p: Product, size: string, color?: string): boolean {
  return p.variantInventory.some((e) => e.size === size && e.stock > 0 && (!color || e.color === color));
}

export const availabilityLabel: Record<Availability, string> = {
  unconfirmed: "Ketersediaan varian belum dikonfirmasi",
  out: "Stok habis",
  low: "Stok terbatas",
  in: "Tersedia",
};
