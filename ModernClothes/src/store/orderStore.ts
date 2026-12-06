import { create } from "zustand";
import type { DirectOrder } from "../types";

/** In-memory Direct Order (Buy Now). Never touches the Cart (design rules 26.8). */
interface OrderState {
  direct: DirectOrder | null;
  setDirect: (d: DirectOrder) => void;
  clearDirect: () => void;
}

export const useOrderStore = create<OrderState>((set) => ({
  direct: null,
  setDirect: (direct) => set({ direct }),
  clearDirect: () => set({ direct: null }),
}));
