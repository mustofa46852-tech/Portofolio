import { useNavigate } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { useOrderStore } from "../store/orderStore";
import { toast } from "../store/toastStore";
import type { VariantSelection } from "./useVariantSelection";
import type { Product } from "../types";

/** Shared Add to Cart / Buy Now behaviour so Quick View, Product Detail and the Variant modal never diverge. */
export function usePurchaseActions(product: Product, sel: VariantSelection) {
  const navigate = useNavigate();

  const addToCart = (): boolean => {
    const v = sel.validate();
    if (!v) return false;
    const r = useCartStore.getState().addItem(product, v.color, v.size, v.quantity);
    if (!r.ok) {
      toast(r.reason, "error");
      return false;
    }
    toast(`${product.name} (${v.color}, ${v.size}) ditambahkan ke keranjang.`);
    return true;
  };

  const buyNow = (): boolean => {
    const v = sel.validate();
    if (!v) return false;
    useOrderStore.getState().setDirect({ productId: product.id, color: v.color, size: v.size, quantity: v.quantity });
    navigate("/checkout?mode=direct");
    return true;
  };

  return { addToCart, buyNow };
}
