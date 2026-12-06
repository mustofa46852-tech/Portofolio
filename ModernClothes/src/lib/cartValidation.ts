import { getProduct } from "../data/products";
import { getVariantStock } from "./variants";
import type { CartItem } from "../types";

export type LineIssue =
  | { kind: "not_found" }
  | { kind: "variant_unavailable" }
  | { kind: "insufficient_stock"; available: number }
  | { kind: "price_changed"; currentPrice: number };

export interface ValidatedLine {
  item: CartItem;
  issue: LineIssue | null;
}

/** Re-checks a line against the current catalog: product, variant, stock and price. */
export function validateLine(item: CartItem): LineIssue | null {
  const p = getProduct(item.productId);
  if (!p) return { kind: "not_found" };
  if (!p.colors.includes(item.color) || !p.sizes.includes(item.size)) return { kind: "variant_unavailable" };
  const stock = getVariantStock(p, item.color, item.size);
  if (stock <= 0) return { kind: "variant_unavailable" };
  if (item.quantity > stock) return { kind: "insufficient_stock", available: stock };
  if (item.price !== p.price) return { kind: "price_changed", currentPrice: p.price };
  return null;
}

export function validateLines(items: CartItem[]): ValidatedLine[] {
  return items.map((item) => ({ item, issue: validateLine(item) }));
}

export function issueMessage(issue: LineIssue): string {
  switch (issue.kind) {
    case "not_found":
      return "Produk tidak ditemukan lagi. Hapus item ini.";
    case "variant_unavailable":
      return "Varian ini belum tercatat tersedia atau stoknya habis. Hapus item atau pilih varian lain.";
    case "insufficient_stock":
      return `Jumlah melebihi stok varian yang tercatat (${issue.available}). Kurangi jumlahnya.`;
    case "price_changed":
      return "Harga produk berubah. Gunakan harga terbaru untuk melanjutkan.";
  }
}
