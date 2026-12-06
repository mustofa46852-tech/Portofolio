import { useRef } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { SafeImage } from "../common/SafeImage";
import { ProductPrice } from "./ProductPrice";
import { StockIndicator } from "./StockIndicator";
import { VariantPicker } from "./VariantPicker";
import { getProduct } from "../../data/products";
import { useVariantSelection } from "../../hooks/useVariantSelection";
import { usePurchaseActions } from "../../hooks/usePurchaseActions";
import { isPurchasable } from "../../lib/variants";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import type { Product } from "../../types";

function Body({ product, onClose }: { product: Product; onClose: () => void }) {
  const sel = useVariantSelection(product);
  const { addToCart, buyNow } = usePurchaseActions(product, sel);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggle = useWishlistStore((s) => s.toggle);
  const can = isPurchasable(product);
  return (
    <div className="grid gap-6 p-5 md:grid-cols-2">
      <div className="aspect-[4/5] overflow-hidden rounded-xl bg-surface">
        <SafeImage src={product.image} alt={product.name} width={800} height={1000} />
      </div>
      <div className="space-y-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-muted">{product.brand}</p>
          <h3 className="mt-1 text-3xl">{product.name}</h3>
          <div className="mt-2">
            <ProductPrice product={product} large />
          </div>
        </div>
        <p className="text-sm text-muted">{product.description}</p>
        <StockIndicator product={product} />
        <VariantPicker product={product} sel={sel} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            className="flex-1"
            disabled={!can}
            onClick={() => {
              if (addToCart()) onClose();
            }}
          >
            Tambah ke Keranjang
          </Button>
          <Button
            variant="secondary"
            className="flex-1"
            disabled={!can}
            onClick={() => {
              if (buyNow()) onClose();
            }}
          >
            Pesan Sekarang
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <Link to={`/product/${product.id}`} onClick={onClose} className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">
            Lihat detail produk
          </Link>
          <button type="button" onClick={() => toggle(product.id)} aria-pressed={wished} className="inline-flex min-h-11 items-center gap-2 text-sm">
            <Heart size={16} aria-hidden="true" className={wished ? "fill-current text-danger" : ""} /> {wished ? "Tersimpan" : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function QuickViewModal() {
  const id = useUiStore((s) => s.quickViewId);
  const close = useUiStore((s) => s.closeQuickView);
  const current = getProduct(id ?? undefined);
  const last = useRef<Product | undefined>(undefined);
  if (current) last.current = current;
  const shown = current ?? last.current;
  return (
    <Modal open={!!current} onClose={close} title="Quick View" className="max-w-4xl">
      {shown && <Body key={shown.id} product={shown} onClose={close} />}
    </Modal>
  );
}
