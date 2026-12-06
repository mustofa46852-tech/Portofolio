import { formatCurrency } from "../../lib/formatCurrency";

export function CartSummary({ count, subtotal }: { count: number; subtotal: number }) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex justify-between">
        <dt className="text-muted">Total kuantitas</dt>
        <dd>{count}</dd>
      </div>
      <div className="flex justify-between text-base font-semibold">
        <dt>Subtotal</dt>
        <dd>{formatCurrency(subtotal)}</dd>
      </div>
      <p className="pt-1 text-xs text-muted">Ongkos kirim dan ketersediaan akhir dikonfirmasi penjual melalui WhatsApp.</p>
    </dl>
  );
}
