import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { COLLECTIONS } from "../../config/store";
import { getProduct } from "../../data/products";

export default function Collections() {
  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Collections" }]} />
      <header className="mb-10">
        <h1 className="text-5xl">Collections</h1>
        <p className="mt-2 max-w-xl text-muted">Kurasi produk pilihan ModernClothes.</p>
      </header>
      {COLLECTIONS.length === 0 ? (
        <EmptyState icon={<Layers size={28} />} title="Koleksi sedang disiapkan" text="Kurasi koleksi akan segera hadir. Sementara itu, jelajahi seluruh produk kami di Shop." actionLabel="Explore Products" actionTo="/shop" />
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((c) => {
            const first = getProduct(c.productIds.find((id) => getProduct(id)));
            const img = c.heroImage || first?.image || "";
            return (
              <li key={c.id}>
                <Link to={`/collections/${c.id}`} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                    <SafeImage src={img} alt="" className="transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <h2 className="mt-4 text-3xl">{c.title}</h2>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{c.description}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </PageContainer>
  );
}
