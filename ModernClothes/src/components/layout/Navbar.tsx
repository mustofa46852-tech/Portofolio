import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, Search, ShoppingBag } from "lucide-react";
import { Logo } from "../common/Logo";
import { ThemeToggle } from "./ThemeToggle";
import { NAV_LINKS } from "../../config/content";
import { cn } from "../../lib/cn";
import { selectCartCount, useCartStore } from "../../store/cartStore";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";

function Count({ n }: { n: number }) {
  if (n <= 0) return null;
  return (
    <span className="absolute -right-0.5 -top-0.5 grid min-h-[18px] min-w-[18px] place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-on-primary" aria-hidden="true">
      {n > 99 ? "99+" : n}
    </span>
  );
}

const iconBtn = "relative grid h-11 w-11 place-items-center rounded-full hover:bg-surface-2";

export function Navbar() {
  const cartCount = useCartStore(selectCartCount);
  const wishCount = useWishlistStore((s) => s.ids.length);
  const setNavOpen = useUiStore((s) => s.setNavOpen);
  const setSearchOpen = useUiStore((s) => s.setSearchOpen);
  const setCartOpen = useUiStore((s) => s.setCartOpen);

  const cartBtn = (
    <button type="button" onClick={() => setCartOpen(true)} aria-label={`Buka keranjang, ${cartCount} item`} className={iconBtn}>
      <ShoppingBag size={21} aria-hidden="true" />
      <Count n={cartCount} />
    </button>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      {/* Smartphone + tablet: hamburger | logo | cart */}
      <div className="mx-auto grid max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-3 py-2 lg:hidden">
        <button type="button" onClick={() => setNavOpen(true)} aria-label="Buka menu navigasi" aria-haspopup="dialog" className={iconBtn}>
          <Menu size={22} aria-hidden="true" />
        </button>
        <Logo heightClass="h-9 sm:h-10" priority />
        <div className="flex justify-end">{cartBtn}</div>
      </div>

      {/* Desktop: horizontal navigation */}
      <div className="mx-auto hidden max-w-[1280px] items-center justify-between gap-6 px-6 py-3 lg:flex">
        <Logo heightClass="h-11" priority />
        <nav aria-label="Navigasi utama">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    cn("inline-flex min-h-11 items-center border-b-2 text-sm font-medium tracking-wide transition-colors", isActive ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg")
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Cari produk" className={iconBtn}>
            <Search size={20} aria-hidden="true" />
          </button>
          <Link to="/wishlist" aria-label={`Wishlist, ${wishCount} produk`} className={iconBtn}>
            <Heart size={20} aria-hidden="true" />
            <Count n={wishCount} />
          </Link>
          {cartBtn}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
