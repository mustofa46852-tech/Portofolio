import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import { SafeImage } from "../common/SafeImage";
import { formatCurrency } from "../../lib/formatCurrency";
import { issueMessage } from "../../lib/cartValidation";
import type { LineIssue } from "../../lib/cartValidation";
import { useCartStore } from "../../store/cartStore";
import { toast } from "../../store/toastStore";
import { cn } from "../../lib/cn";
import type { CartItem } from "../../types";

interface Props {
  item: CartItem;
  issue: LineIssue | null;
  compact?: boolean;
  onRemove: (item: CartItem) => void;
}

export function CartLine({ item, issue, compact = false, onRemove }: Props) {
  const setQuantity = useCartStore((s) => s.setQuantity);
  const syncPrice = useCartStore((s) => s.syncPrice);

  const change = (q: number) => {
    const r = setQuantity(item.variantKey, q);
    if (!r.ok) toast(r.reason, "error");
  };

  return (
    <li className={cn("flex gap-4 py-4", !compact && "py-6")}>
      <Link to={`/product/${item.productId}`} className={cn("shrink-0 overflow-hidden rounded-lg bg-surface", compact ? "h-24 w-20" : "h-32 w-28")} aria-label={`Lihat ${item.name}`}>
        <SafeImage src={item.image} alt={item.name} width={224} height={256} />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex justify-between gap-3">
          <div className="min-w-0">
            <p className="line-clamp-2 text-sm font-medium">{item.name}</p>
            <p className="mt-1 text-sm text-muted">
              {item.color} / {item.size}
            </p>
            <p className="mt-1 text-sm">{formatCurrency(item.price)}</p>
          </div>
          {!compact && <p className="shrink-0 font-semibold">{formatCurrency(item.price * item.quantity)}</p>}
        </div>
        {issue && (
          <p role="alert" className="mt-2 text-sm text-danger">
            {issueMessage(issue)}{" "}
            {issue.kind === "price_changed" && (
              <button type="button" onClick={() => syncPrice(item.variantKey)} className="font-medium underline">
                Gunakan harga terbaru
              </button>
            )}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="inline-flex items-center rounded-full border border-line">
            <button type="button" aria-label={`Kurangi jumlah ${item.name}`} disabled={item.quantity <= 1} onClick={() => change(item.quantity - 1)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-surface-2 disabled:opacity-40">
              <Minus size={14} aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">
              {item.quantity}
            </span>
            <button type="button" aria-label={`Tambah jumlah ${item.name}`} onClick={() => change(item.quantity + 1)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-surface-2">
              <Plus size={14} aria-hidden="true" />
            </button>
          </div>
          <button type="button" onClick={() => onRemove(item)} className="inline-flex min-h-10 items-center gap-1.5 px-2 text-sm text-muted hover:text-danger">
            <Trash2 size={15} aria-hidden="true" /> Hapus
          </button>
        </div>
      </div>
    </li>
  );
}
