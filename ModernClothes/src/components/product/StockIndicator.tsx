import { availabilityLabel, getAvailability } from "../../lib/variants";
import { cn } from "../../lib/cn";
import type { Product } from "../../types";

export function StockIndicator({ product }: { product: Product }) {
  const a = getAvailability(product);
  const tone = a === "in" ? "text-success" : a === "low" ? "text-danger" : "text-muted";
  return (
    <p className={cn("text-sm font-medium", tone)}>
      {availabilityLabel[a]}
      {a === "unconfirmed" && <span className="block font-normal text-muted">Varian baru dapat dipesan setelah stok tercatat.</span>}
    </p>
  );
}
