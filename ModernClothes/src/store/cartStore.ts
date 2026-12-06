import { create } from "zustand";
import { STORAGE_KEYS } from "../config/store";
import { getProduct } from "../data/products";
import { readJson, writeJson } from "../lib/storage";
import { getVariantStock, variantKey } from "../lib/variants";
import { toast } from "./toastStore";
import type { CartItem, Product } from "../types";

const isStr = (v: unknown): v is string => typeof v === "string" && v.length > 0;

function parseItem(raw: unknown): CartItem | null {
  const r = raw as Record<string, unknown> | null;
  if (!r || typeof r !== "object") return null;
  const { productId, name, image, price, color, size, quantity } = r;
  if (!isStr(productId) || !isStr(name) || !isStr(image) || !isStr(color) || !isStr(size)) return null;
  if (typeof price !== "number" || !Number.isFinite(price) || price < 0) return null;
  if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) return null;
  return { variantKey: variantKey(productId, color, size), productId, name, image, price, color, size, quantity };
}

let dropped = 0;
function parseCart(raw: unknown): CartItem[] | null {
  const items = (raw as { items?: unknown } | null)?.items;
  if (!Array.isArray(items)) return null;
  const out: CartItem[] = [];
  for (const it of items) {
    const p = parseItem(it);
    if (p) out.push(p);
    else dropped++;
  }
  return out;
}

const loaded = readJson(STORAGE_KEYS.cart, parseCart);
const initialNotice =
  loaded.status === "corrupt"
    ? "Data keranjang tersimpan rusak dan telah diatur ulang."
    : dropped > 0
      ? `${dropped} item keranjang yang tidak valid telah dibuang.`
      : null;

export type AddResult = { ok: true } | { ok: false; reason: string };

interface CartState {
  items: CartItem[];
  notice: string | null;
  dismissNotice: () => void;
  addItem: (p: Product, color: string, size: string, quantity: number) => AddResult;
  setQuantity: (key: string, quantity: number) => AddResult;
  removeItem: (key: string) => void;
  syncPrice: (key: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: loaded.value ?? [],
  notice: initialNotice,
  dismissNotice: () => set({ notice: null }),
  addItem: (p, color, size, quantity) => {
    const stock = getVariantStock(p, color, size);
    if (stock <= 0) return { ok: false, reason: "Varian ini belum tercatat tersedia." };
    const key = variantKey(p.id, color, size);
    const existing = get().items.find((i) => i.variantKey === key);
    const total = (existing?.quantity ?? 0) + quantity;
    if (quantity < 1) return { ok: false, reason: "Jumlah minimal 1." };
    if (total > stock) return { ok: false, reason: `Stok varian tercatat ${stock}; di keranjang sudah ada ${existing?.quantity ?? 0}.` };
    if (existing) {
      set({ items: get().items.map((i) => (i.variantKey === key ? { ...i, quantity: total } : i)) });
    } else {
      set({ items: [...get().items, { variantKey: key, productId: p.id, name: p.name, image: p.image, price: p.price, color, size, quantity }] });
    }
    return { ok: true };
  },
  setQuantity: (key, quantity) => {
    const item = get().items.find((i) => i.variantKey === key);
    if (!item) return { ok: false, reason: "Item tidak ditemukan." };
    const p = getProduct(item.productId);
    const stock = p ? getVariantStock(p, item.color, item.size) : 0;
    if (quantity < 1) return { ok: false, reason: "Jumlah minimal 1." };
    if (quantity > stock) return { ok: false, reason: `Stok varian tercatat hanya ${stock}.` };
    set({ items: get().items.map((i) => (i.variantKey === key ? { ...i, quantity } : i)) });
    return { ok: true };
  },
  removeItem: (key) => set({ items: get().items.filter((i) => i.variantKey !== key) }),
  syncPrice: (key) => {
    set({
      items: get().items.map((i) => {
        const p = getProduct(i.productId);
        return i.variantKey === key && p ? { ...i, price: p.price, name: p.name } : i;
      }),
    });
  },
  clear: () => set({ items: [] }),
}));

useCartStore.subscribe((s, prev) => {
  if (s.items === prev.items) return;
  if (!writeJson(STORAGE_KEYS.cart, { v: 1, items: s.items })) {
    toast("Keranjang tidak dapat disimpan di browser ini; hanya berlaku untuk sesi ini.", "error");
  }
});

export const selectCartCount = (s: CartState) => s.items.reduce((n, i) => n + i.quantity, 0);
export const selectCartSubtotal = (s: CartState) => s.items.reduce((n, i) => n + i.price * i.quantity, 0);
