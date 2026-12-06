import { useRef } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { SafeImage } from "../common/SafeImage";
import { ProductPrice } from "./ProductPrice";
import { VariantPicker } from "./VariantPicker";
import { getProduct } from "../../data/products";
import { useVariantSelection } from "../../hooks/useVariantSelection";
import { usePurchaseActions } from "../../hooks/usePurchaseActions";
import { isPurchasable } from "../../lib/variants";
import { useUiStore } from "../../store/uiStore";
import type { VariantIntent } from "../../store/uiStore";
import type { Product } from "../../types";

function Body({ product, intent, onClose }: { product: Product; intent: VariantIntent; onClose: () => void }) {
  const sel = useVariantSelection(product);
  const { addToCart, buyNow } = usePurchaseActions(product, sel);
  const can = isPurchasable(product);
  return (
    <div className="space-y-5 p-5">
      <div className="flex gap-4">
        <div className="h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-surface">
          <SafeImage src={product.image} alt={product.name} width={192} height={224} />
        </div>
        <div>
          <h3 className="text-2xl">{product.name}</h3>
          <ProductPrice product={product} large />
        </div>
      </div>
      <VariantPicker product={product} sel={sel} />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onClose}>
          Batal
        </Button>
        <Button
          disabled={!can}
          onClick={() => {
            const ok = intent === "cart" ? addToCart() : buyNow();
            if (ok) onClose();
          }}
        >
          {intent === "cart" ? "Tambah ke Keranjang" : "Lanjut Pesan"}
        </Button>
      </div>
    </div>
  );
}

export function VariantModal() {
  const state = useUiStore((s) => s.variantModal);
  const close = useUiStore((s) => s.closeVariantModal);
  const current = getProduct(state?.productId);
  const last = useRef<{ product: Product; intent: VariantIntent } | undefined>(undefined);
  if (current && state) last.current = { product: current, intent: state.intent };
  const shown = current && state ? { product: current, intent: state.intent } : last.current;
  return (
    <Modal open={!!(current && state)} onClose={close} title="Pilih Varian" className="max-w-lg">
      {shown && <Body key={shown.product.id} product={shown.product} intent={shown.intent} onClose={close} />}
    </Modal>
  );
}
