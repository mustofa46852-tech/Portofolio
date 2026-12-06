import { NavLink } from "react-router-dom";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { Modal } from "../ui/Modal";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_LINKS } from "../../config/content";
import { cn } from "../../lib/cn";
import { selectCartCount, useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";

const row = "flex min-h-12 w-full items-center gap-3 rounded-lg px-3 text-left text-sm hover:bg-surface-2";

export function NavDrawer() {
  const open = useUiStore((s) => s.navOpen);
  const setNavOpen = useUiStore((s) => s.setNavOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const setCartOpen = useUiStore((s) => s.setCartOpen);
  const cartCount = useCartStore(selectCartCount);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const close = () => setNavOpen(false);

  return (
    <Modal open={open} onClose={close} title="Menu" placement="left">
      <div className="space-y-6 p-4">
        <nav aria-label="Navigasi utama">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Navigasi</p>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.to === "/"} onClick={close} className={({ isActive }) => cn(row, "font-serif text-xl", isActive && "bg-surface text-accent")}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Pencarian</p>
          <button type="button" className={row} onClick={() => setSearchOpen(true)}>
            <Search size={18} aria-hidden="true" /> Cari produk
          </button>
        </div>
        <div>
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Belanja</p>
          <NavLink to="/wishlist" onClick={close} className={row}>
            <Heart size={18} aria-hidden="true" /> Wishlist {wishCount > 0 && <span className="ml-auto text-muted">{wishCount}</span>}
          </NavLink>
          <button type="button" className={row} onClick={() => setCartOpen(true)}>
            <ShoppingBag size={18} aria-hidden="true" /> Keranjang {cartCount > 0 && <span className="ml-auto text-muted">{cartCount}</span>}
          </button>
        </div>
        <div>
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Tampilan</p>
          <ThemeToggle withLabel />
        </div>
      </div>
    </Modal>
  );
}
