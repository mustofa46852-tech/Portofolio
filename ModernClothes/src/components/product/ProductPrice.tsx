import { cn } from "../../lib/cn";
import { discountPercent, formatCurrency } from "../../lib/formatCurrency";
import type { Product } from "../../types";

export function ProductPrice({ product, large = false }: { product: Product; large?: boolean }) {
  const off = discountPercent(product.price, product.originalPrice);
  return (
    <p className={cn("flex flex-wrap items-baseline gap-x-2", large ? "text-xl" : "text-sm")}>
      <span className="font-semibold">{formatCurrency(product.price)}</span>
      {off > 0 && product.originalPrice !== null && (
        <>
          <span className="sr-only">Harga sebelum diskon</span>
          <s className="text-muted">{formatCurrency(product.originalPrice)}</s>
        </>
      )}
    </p>
  );
}
