import { useMemo, useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { CartLine } from "../../components/cart/CartLine";
import { CartSummary } from "../../components/cart/CartSummary";
import { LinkButton } from "../../components/ui/Button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { validateLines } from "../../lib/cartValidation";
import { selectCartCount, selectCartSubtotal, useCartStore } from "../../store/cartStore";
import { toast } from "../../store/toastStore";
import type { CartItem } from "../../types";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);
  const notice = useCartStore((s) => s.notice);
  const dismissNotice = useCartStore((s) => s.dismissNotice);
  const removeItem = useCartStore((s) => s.removeItem);
  const [pending, setPending] = useState<CartItem | null>(null);
  const lines = useMemo(() => validateLines(items), [items]);
  const hasIssue = lines.some((l) => l.issue);

  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Keranjang" }]} />
      <h1 className="mb-8 text-5xl">Keranjang</h1>
      {notice && (
        <div role="status" className="mb-6 flex items-start justify-between gap-3 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
          <p>{notice}</p>
          <button type="button" aria-label="Tutup pemberitahuan" onClick={dismissNotice} className="shrink-0 p-1">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
      {items.length === 0 ? (
        <EmptyState icon={<ShoppingBag size={28} />} title="Keranjang masih kosong" text="Tambahkan produk favorit Anda untuk mulai menyusun pesanan." actionLabel="Explore Products" actionTo="/shop" />
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
          <ul className="divide-y divide-line border-y border-line">
            {lines.map(({ item, issue }) => (
              <CartLine key={item.variantKey} item={item} issue={issue} onRemove={setPending} />
            ))}
          </ul>
          <aside className="h-fit space-y-5 rounded-2xl bg-surface p-6 lg:sticky lg:top-28" aria-label="Ringkasan pesanan">
            <h2 className="text-2xl">Ringkasan Pesanan</h2>
            <CartSummary count={count} subtotal={subtotal} />
            {hasIssue && <p role="alert" className="text-sm text-danger">Perbaiki item bertanda masalah sebelum melanjutkan ke checkout.</p>}
            <div className="grid gap-3">
              {hasIssue ? (
                <button type="button" disabled className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-on-primary opacity-50">
                  Checkout
                </button>
              ) : (
                <LinkButton to="/checkout" size="lg">Checkout</LinkButton>
              )}
              <LinkButton to="/shop" variant="secondary" size="lg">Continue Shopping</LinkButton>
            </div>
          </aside>
        </div>
      )}
      <ConfirmDialog
        open={pending !== null}
        title="Hapus item?"
        message={pending ? `${pending.name} (${pending.color}, ${pending.size}) akan dihapus dari keranjang.` : ""}
        confirmLabel="Ya, hapus"
        cancelLabel="Batal"
        danger
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending) {
            removeItem(pending.variantKey);
            toast("Item dihapus dari keranjang.", "info");
          }
          setPending(null);
        }}
      />
    </PageContainer>
  );
}
