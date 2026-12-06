import { useMemo, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { Modal } from "../ui/Modal";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { LinkButton } from "../ui/Button";
import { CartLine } from "../cart/CartLine";
import { CartSummary } from "../cart/CartSummary";
import { validateLines } from "../../lib/cartValidation";
import { selectCartCount, selectCartSubtotal, useCartStore } from "../../store/cartStore";
import { toast } from "../../store/toastStore";
import { useUiStore } from "../../store/uiStore";
import type { CartItem } from "../../types";

export function CartDrawer() {
  const open = useUiStore((s) => s.cartOpen);
  const setOpen = useUiStore((s) => s.setCartOpen);
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectCartSubtotal);
  const removeItem = useCartStore((s) => s.removeItem);
  const [pending, setPending] = useState<CartItem | null>(null);
  const lines = useMemo(() => validateLines(items), [items]);
  const close = () => setOpen(false);

  return (
    <>
      <Modal open={open} onClose={close} title="Keranjang" placement="right">
        {items.length === 0 ? (
          <div className="flex flex-col items-center px-6 py-16 text-center">
            <ShoppingBag size={36} className="text-accent" aria-hidden="true" />
            <p className="mt-4 font-serif text-2xl">Keranjang masih kosong</p>
            <LinkButton to="/shop" onClick={close} className="mt-6">
              Explore Products
            </LinkButton>
          </div>
        ) : (
          <div className="flex min-h-full flex-col">
            <ul className="flex-1 divide-y divide-line px-5">
              {lines.map(({ item, issue }) => (
                <CartLine key={item.variantKey} item={item} issue={issue} compact onRemove={setPending} />
              ))}
            </ul>
            <div className="sticky bottom-0 space-y-4 border-t border-line bg-bg p-5">
              <CartSummary count={count} subtotal={subtotal} />
              <div className="grid grid-cols-2 gap-3">
                <LinkButton to="/cart" variant="secondary" onClick={close}>
                  Lihat Keranjang
                </LinkButton>
                <LinkButton to="/checkout" onClick={close}>
                  Checkout
                </LinkButton>
              </div>
            </div>
          </div>
        )}
      </Modal>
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
    </>
  );
}
