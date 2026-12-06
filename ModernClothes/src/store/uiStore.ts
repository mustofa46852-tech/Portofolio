import { create } from "zustand";

export type VariantIntent = "cart" | "direct";

interface UiState {
  navOpen: boolean;
  searchOpen: boolean;
  cartOpen: boolean;
  quickViewId: string | null;
  variantModal: { productId: string; intent: VariantIntent } | null;
  setNavOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setCartOpen: (v: boolean) => void;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  openVariantModal: (productId: string, intent: VariantIntent) => void;
  closeVariantModal: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  navOpen: false,
  searchOpen: false,
  cartOpen: false,
  quickViewId: null,
  variantModal: null,
  setNavOpen: (navOpen) => set({ navOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen, navOpen: false }),
  setCartOpen: (cartOpen) => set({ cartOpen, navOpen: false }),
  openQuickView: (quickViewId) => set({ quickViewId }),
  closeQuickView: () => set({ quickViewId: null }),
  openVariantModal: (productId, intent) => set({ variantModal: { productId, intent }, quickViewId: null }),
  closeVariantModal: () => set({ variantModal: null }),
}));
