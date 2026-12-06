import type { Product } from "../../types";
import { ProductCard } from "./ProductCard";

/** Standard catalog grid: 2 cols (<768), 3 cols (768-1023), 4 cols (>=1024). */
export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id} className="min-w-0">
          <ProductCard product={p} priority={i < 2} />
        </li>
      ))}
    </ul>
  );
}
