import { useCallback, useState } from "react";
import { getVariantStock, isPurchasable } from "../lib/variants";
import type { Product } from "../types";

export interface VariantSelection {
  color: string;
  size: string;
  quantity: number;
  error: string | null;
  stock: number;
  setColor: (c: string) => void;
  setSize: (s: string) => void;
  setQuantity: (q: number) => void;
  /** Validates the whole selection against variantInventory. Sets error text when invalid. */
  validate: () => { color: string; size: string; quantity: number } | null;
  reset: () => void;
}

export function useVariantSelection(product: Product): VariantSelection {
  const [color, setColorState] = useState("");
  const [size, setSizeState] = useState("");
  const [quantity, setQuantityState] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const stock = color && size ? getVariantStock(product, color, size) : 0;

  const clampTo = (c: string, s: string) => {
    const st = c && s ? getVariantStock(product, c, s) : 0;
    setQuantityState((q) => (st > 0 ? Math.min(Math.max(1, q), st) : 1));
  };

  const setColor = (c: string) => {
    setColorState(c);
    setError(null);
    clampTo(c, size);
  };
  const setSize = (s: string) => {
    setSizeState(s);
    setError(null);
    clampTo(color, s);
  };
  const setQuantity = (q: number) => {
    setError(null);
    setQuantityState(Math.max(1, stock > 0 ? Math.min(q, stock) : q));
  };

  const validate = useCallback(() => {
    if (!isPurchasable(product)) {
      setError("Ketersediaan varian produk ini belum dikonfirmasi, sehingga belum dapat dipesan.");
      return null;
    }
    if (product.colors.length && !color) {
      setError("Pilih warna terlebih dahulu.");
      return null;
    }
    if (product.sizes.length && !size) {
      setError("Pilih ukuran terlebih dahulu.");
      return null;
    }
    const st = getVariantStock(product, color, size);
    if (st <= 0) {
      setError("Kombinasi warna dan ukuran ini tidak tersedia.");
      return null;
    }
    if (quantity < 1 || quantity > st) {
      setError(`Jumlah harus antara 1 dan ${st}.`);
      return null;
    }
    setError(null);
    return { color, size, quantity };
  }, [product, color, size, quantity]);

  const reset = () => {
    setColorState("");
    setSizeState("");
    setQuantityState(1);
    setError(null);
  };

  return { color, size, quantity, error, stock, setColor, setSize, setQuantity, validate, reset };
}
