import { Heart } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { Button } from "../../components/ui/Button";
import { ProductCard } from "../../components/product/ProductCard";
import { getProduct } from "../../data/products";
import { useUiStore } from "../../store/uiStore";
import { useWishlistStore } from "../../store/wishlistStore";
import type { Product } from "../../types";

export default function Wishlist() {
  const ids = useWishlistStore((s) => s.ids);
  const openVariantModal = useUiStore((s) => s.openVariantModal);
  const products = ids.map((id) => getProduct(id)).filter((p): p is Product => !!p);

  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
      <header className="mb-8">
        <h1 className="text-5xl">Wishlist</h1>
        <p className="mt-2 text-muted">Produk yang Anda simpan di perangkat ini. Wishlist bukan pesanan.</p>
        <p className="mt-3 text-sm font-medium" role="status" aria-live="polite">{products.length} produk tersimpan</p>
      </header>
      {products.length === 0 ? (
        <EmptyState icon={<Heart size={28} />} title="Wishlist masih kosong" text="Belum ada produk yang disimpan. Tekan ikon hati pada produk untuk menyimpannya." actionLabel="Explore Products" actionTo="/shop" />
      ) : (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.id} className="flex min-w-0 flex-col gap-3">
              <div className="flex-1">
                <ProductCard product={p} />
              </div>
              <Button variant="secondary" size="sm" onClick={() => openVariantModal(p.id, "cart")}>
                Pindah ke Keranjang
              </Button>
            </li>
          ))}
        </ul>
      )}
    </PageContainer>
  );
}
