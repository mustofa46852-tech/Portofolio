import { create } from "zustand";
import { STORAGE_KEYS } from "../config/store";
import { getProduct } from "../data/products";
import { readJson, writeJson } from "../lib/storage";
import { toast } from "./toastStore";

function parse(raw: unknown): string[] | null {
  const ids = (raw as { ids?: unknown } | null)?.ids;
  if (!Array.isArray(ids)) return null;
  const clean = [...new Set(ids.filter((x): x is string => typeof x === "string"))];
  return clean.filter((id) => getProduct(id)); // drop IDs no longer in the catalog
}

const loaded = readJson(STORAGE_KEYS.wishlist, parse);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  ids: loaded.value ?? [],
  has: (id) => get().ids.includes(id),
  toggle: (id) => {
    const p = getProduct(id);
    if (!p) return;
    const had = get().ids.includes(id);
    set({ ids: had ? get().ids.filter((x) => x !== id) : [...get().ids, id] });
    toast(had ? `${p.name} dihapus dari Wishlist.` : `${p.name} disimpan ke Wishlist.`, "info");
  },
  remove: (id) => set({ ids: get().ids.filter((x) => x !== id) }),
}));

useWishlistStore.subscribe((s, prev) => {
  if (s.ids === prev.ids) return;
  if (!writeJson(STORAGE_KEYS.wishlist, { v: 1, ids: s.ids })) {
    toast("Wishlist tidak dapat disimpan di browser ini; hanya berlaku untuk sesi ini.", "error");
  }
});
