import { Link, useParams } from "react-router-dom";
import { Layers } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { LinkButton } from "../../components/ui/Button";
import { ProductGrid } from "../../components/product/ProductGrid";
import { COLLECTIONS } from "../../config/store";
import { getProduct } from "../../data/products";
import type { Product } from "../../types";

export default function CollectionDetail() {
  const { id } = useParams();
  const collection = COLLECTIONS.find((c) => c.id === id);
  if (!collection) {
    return <EmptyState icon={<Layers size={28} />} title="Koleksi tidak ditemukan" text="Koleksi yang Anda cari tidak tersedia." actionLabel="Lihat Collections" actionTo="/collections" />;
  }

  const products = collection.productIds.map((pid) => {
    const p = getProduct(pid);
    if (!p) console.warn(`[ModernClothes] Collection "${collection.id}" merujuk produk tidak valid: ${pid}`);
    return p;
  }).filter((p): p is Product => !!p);
  const related = COLLECTIONS.filter((c) => c.id !== collection.id);

  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Collections", to: "/collections" }, { label: collection.title }]} />
      {collection.heroImage && (
        <div className="mb-8 aspect-[16/7] overflow-hidden rounded-3xl bg-surface">
          <SafeImage src={collection.heroImage} alt="" priority />
        </div>
      )}
      <header className="mb-10 max-w-2xl">
        <h1 className="text-5xl">{collection.title}</h1>
        <p className="mt-3 text-muted">{collection.description}</p>
      </header>
      {products.length === 0 ? (
        <EmptyState icon={<Layers size={28} />} title="Belum ada produk" text="Koleksi ini belum memiliki produk." actionLabel="Explore Products" actionTo="/shop" />
      ) : (
        <ProductGrid products={products} />
      )}
      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-col">
          <h2 id="related-col" className="mb-6 text-3xl">Koleksi Lainnya</h2>
          <ul className="flex flex-wrap gap-3">
            {related.map((c) => (
              <li key={c.id}>
                <Link to={`/collections/${c.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line px-5 text-sm hover:bg-surface-2">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <div className="mt-16 text-center">
        <LinkButton to="/shop" variant="secondary">Lihat Semua Produk</LinkButton>
      </div>
    </PageContainer>
  );
}
