import { Minus, Plus } from "lucide-react";
import { cn } from "../../lib/cn";
import { isColorAvailable, isPurchasable, isSizeAvailable } from "../../lib/variants";
import type { VariantSelection } from "../../hooks/useVariantSelection";
import type { Product } from "../../types";

function Chip({ label, selected, disabled, onClick }: { label: string; selected: boolean; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        "min-h-11 min-w-11 rounded-full border px-4 text-sm transition-colors",
        selected ? "border-primary bg-primary text-on-primary" : "border-line hover:border-fg",
        disabled && "line-through opacity-40",
      )}
    >
      {label}
    </button>
  );
}

export function VariantPicker({ product, sel }: { product: Product; sel: VariantSelection }) {
  const purchasable = isPurchasable(product);
  return (
    <div className="space-y-5">
      {product.colors.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">
            Warna{sel.color && <span className="ml-2 font-normal text-muted">{sel.color}</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <Chip key={c} label={c} selected={sel.color === c} disabled={!isColorAvailable(product, c, sel.size || undefined)} onClick={() => sel.setColor(sel.color === c ? "" : c)} />
            ))}
          </div>
        </fieldset>
      )}
      {product.sizes.length > 0 && (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">
            Ukuran{sel.size && <span className="ml-2 font-normal text-muted">{sel.size}</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <Chip key={s} label={s} selected={sel.size === s} disabled={!isSizeAvailable(product, s, sel.color || undefined)} onClick={() => sel.setSize(sel.size === s ? "" : s)} />
            ))}
          </div>
        </fieldset>
      )}
      <div>
        <p className="mb-2 text-sm font-medium">Jumlah</p>
        <div className="inline-flex items-center rounded-full border border-line">
          <button type="button" aria-label="Kurangi jumlah" disabled={sel.quantity <= 1} onClick={() => sel.setQuantity(sel.quantity - 1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-40">
            <Minus size={16} aria-hidden="true" />
          </button>
          <span className="w-10 text-center tabular-nums" aria-live="polite">
            {sel.quantity}
          </span>
          <button type="button" aria-label="Tambah jumlah" disabled={sel.stock <= 0 || sel.quantity >= sel.stock} onClick={() => sel.setQuantity(sel.quantity + 1)} className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-40">
            <Plus size={16} aria-hidden="true" />
          </button>
        </div>
        {sel.color && sel.size && sel.stock > 0 && <p className="mt-2 text-sm text-muted">Stok varian tercatat: {sel.stock}</p>}
      </div>
      {!purchasable && (
        <p role="note" className="rounded-lg bg-surface px-4 py-3 text-sm text-muted">
          Ketersediaan varian produk ini belum dikonfirmasi, sehingga belum dapat ditambahkan ke keranjang atau dipesan. Anda tetap dapat bertanya melalui WhatsApp.
        </p>
      )}
      {sel.error && (
        <p role="alert" className="text-sm font-medium text-danger">
          {sel.error}
        </p>
      )}
    </div>
  );
}
