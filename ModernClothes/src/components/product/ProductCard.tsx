import { Link } from "react-router-dom";
import { Eye, Heart } from "lucide-react";
import { Badge } from "../ui/Badge";
import { SafeImage } from "../common/SafeImage";
import { ProductPrice } from "./ProductPrice";
import { cn } from "../../lib/cn";
import { discountPercent } from "../../lib/formatCurrency";
import { getAvailability } from "../../lib/variants";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import type { Product } from "../../types";

interface Props {
  product: Product;
  /** Editorial bento tile: keeps 4:5 below 1536px, fills the parent's height at >=1536px. */
  fill?: boolean;
  priority?: boolean;
}

export function ProductCard({ product, fill = false, priority = false }: Props) {
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggle = useWishlistStore((s) => s.toggle);
  const openQuickView = useUiStore((s) => s.openQuickView);
  const off = discountPercent(product.price, product.originalPrice);
  const low = getAvailability(product) === "low";

  return (
    <article className="group flex h-full flex-col">
      <div className={cn("relative overflow-hidden rounded-xl bg-surface", fill ? "aspect-[4/5] 2xl:aspect-auto 2xl:min-h-72 2xl:flex-1" : "aspect-[4/5]")}>
        <Link to={`/product/${product.id}`} aria-label={`Lihat ${product.name}`} className="absolute inset-0">
          <SafeImage
            src={product.image}
            alt={product.name}
            priority={priority}
            width={800}
            height={1000}
            sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
            className="transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>
        <div className="pointer-events-none absolute left-2 top-2 flex flex-col items-start gap-1">
          {off > 0 && <Badge>-{off}%</Badge>}
          {low && <Badge tone="warn">Stok terbatas</Badge>}
        </div>
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={wished}
          aria-label={wished ? `Hapus ${product.name} dari Wishlist` : `Simpan ${product.name} ke Wishlist`}
          className="absolute right-2 top-2 grid h-11 w-11 place-items-center rounded-full bg-bg/90 text-fg shadow-soft backdrop-blur hover:bg-bg"
        >
          <Heart size={18} aria-hidden="true" className={wished ? "fill-current text-danger" : ""} />
        </button>
        <button
          type="button"
          onClick={() => openQuickView(product.id)}
          aria-label={`Quick View ${product.name}`}
          className="absolute inset-x-2 bottom-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-bg/95 text-sm font-medium shadow-soft backdrop-blur transition-opacity focus-visible:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
        >
          <Eye size={16} aria-hidden="true" /> Quick View
        </button>
      </div>
      <div className="mt-3 space-y-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{product.brand}</p>
        <h3 className="line-clamp-2 font-sans text-sm font-medium leading-snug tracking-normal">
          <Link to={`/product/${product.id}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <ProductPrice product={product} />
      </div>
    </article>
  );
}
