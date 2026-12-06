import { CATEGORIES } from "../types";
import type { Category, Product, VariantInventoryEntry } from "../types";

export interface CatalogIssue {
  productId: string;
  message: string;
}

const isStr = (v: unknown): v is string => typeof v === "string" && v.trim().length > 0;
const isNum = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isStrArr = (v: unknown): v is string[] => Array.isArray(v) && v.every(isStr);

function parseInventory(raw: unknown, colors: string[], sizes: string[], id: string, issues: CatalogIssue[]) {
  const out: VariantInventoryEntry[] = [];
  if (!Array.isArray(raw)) {
    issues.push({ productId: id, message: "variantInventory bukan array; dianggap kosong." });
    return out;
  }
  const seen = new Set<string>();
  raw.forEach((e, i) => {
    const r = e as Record<string, unknown> | null;
    const ok =
      r !== null &&
      typeof r === "object" &&
      isStr(r.color) &&
      isStr(r.size) &&
      isNum(r.stock) &&
      Number.isInteger(r.stock) &&
      r.stock >= 0 &&
      colors.includes(r.color) &&
      sizes.includes(r.size);
    if (!ok) {
      issues.push({ productId: id, message: `variantInventory[${i}] tidak valid; entri diabaikan.` });
      return;
    }
    const key = `${r.color}|${r.size}`;
    if (seen.has(key)) {
      issues.push({ productId: id, message: `variantInventory[${i}] duplikat (${key}); entri diabaikan.` });
      return;
    }
    seen.add(key);
    out.push({ color: r.color as string, size: r.size as string, stock: r.stock as number });
  });
  return out;
}

/** Validates raw JSON. Product values are never altered; invalid products are skipped and reported. */
export function validateProducts(raw: unknown): { products: Product[]; issues: CatalogIssue[] } {
  const issues: CatalogIssue[] = [];
  const products: Product[] = [];
  if (!Array.isArray(raw)) {
    issues.push({ productId: "-", message: "products.json harus berupa array." });
    return { products, issues };
  }
  const ids = new Set<string>();
  raw.forEach((item, i) => {
    const r = item as Record<string, unknown> | null;
    const id = r && isStr(r.id) ? r.id : `index-${i}`;
    if (!r || typeof r !== "object") {
      issues.push({ productId: id, message: "Entri bukan objek." });
      return;
    }
    if (ids.has(id)) {
      issues.push({ productId: id, message: "ID duplikat; entri diabaikan." });
      return;
    }
    const problems: string[] = [];
    if (!isStr(r.id)) problems.push("id");
    if (!isStr(r.name)) problems.push("name");
    if (!(CATEGORIES as readonly string[]).includes(r.category as string)) problems.push("category");
    if (!isStr(r.brand)) problems.push("brand");
    if (!isNum(r.price) || r.price < 0) problems.push("price");
    if (!(r.originalPrice === null || isNum(r.originalPrice))) problems.push("originalPrice");
    if (typeof r.description !== "string") problems.push("description");
    if (!isStr(r.image)) problems.push("image");
    if (!isStrArr(r.colors)) problems.push("colors");
    if (!isStrArr(r.sizes)) problems.push("sizes");
    if (!isNum(r.stock)) problems.push("stock");
    if (typeof r.isFeatured !== "boolean") problems.push("isFeatured");
    if (problems.length) {
      issues.push({ productId: id, message: `Field tidak valid: ${problems.join(", ")}. Produk diabaikan.` });
      return;
    }
    ids.add(id);
    const colors = r.colors as string[];
    const sizes = r.sizes as string[];
    products.push({
      id: r.id as string,
      name: r.name as string,
      category: r.category as Category,
      brand: r.brand as string,
      price: r.price as number,
      originalPrice: r.originalPrice as number | null,
      description: r.description as string,
      image: r.image as string,
      colors,
      sizes,
      stock: r.stock as number,
      isFeatured: r.isFeatured as boolean,
      variantInventory: parseInventory(r.variantInventory, colors, sizes, id, issues),
    });
  });
  return { products, issues };
}
