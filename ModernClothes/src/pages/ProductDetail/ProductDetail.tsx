import { useParams } from "react-router-dom";
import { Heart, MessageCircle, PackageSearch } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { Button } from "../../components/ui/Button";
import { ProductCard } from "../../components/product/ProductCard";
import { ProductPrice } from "../../components/product/ProductPrice";
import { SizeGuide } from "../../components/product/SizeGuide";
import { StockIndicator } from "../../components/product/StockIndicator";
import { VariantPicker } from "../../components/product/VariantPicker";
import { catalog, getProduct } from "../../data/products";
import { usePurchaseActions } from "../../hooks/usePurchaseActions";
import { useVariantSelection } from "../../hooks/useVariantSelection";
import { buildInquiryMessage, buildWhatsAppUrl } from "../../lib/whatsapp";
import { formatCurrency } from "../../lib/formatCurrency";
import { isPurchasable } from "../../lib/variants";
import { useWishlistStore } from "../../store/wishlistStore";
import type { Product } from "../../types";

function Detail({ product }: { product: Product }) {
  const sel = useVariantSelection(product);
  const { addToCart, buyNow } = usePurchaseActions(product, sel);
  const wished = useWishlistStore((s) => s.ids.includes(product.id));
  const toggle = useWishlistStore((s) => s.toggle);
  const can = isPurchasable(product);
  const inquiryUrl = buildWhatsAppUrl(buildInquiryMessage(product));
  const related = catalog.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const focusPicker = () => document.getElementById("variant-picker")?.scrollIntoView({ block: "center", behavior: "smooth" });
  const run = (fn: () => boolean) => () => {
    if (!fn()) focusPicker();
  };

  return (
    <PageContainer className="py-8 pb-28 sm:py-12 md:pb-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop", to: "/shop" }, { label: product.category, to: `/shop?category=${encodeURIComponent(product.category)}` }, { label: product.name }]} />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
        <div className="mx-auto w-full max-w-xl lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
            <SafeImage src={product.image} alt={product.name} priority width={800} height={1000} sizes="(min-width:1024px) 50vw, 100vw" />
          </div>
        </div>
        <div className="space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">{product.brand}</p>
            <h1 className="mt-2 text-4xl sm:text-5xl">{product.name}</h1>
            <div className="mt-3">
              <ProductPrice product={product} large />
            </div>
          </div>
          <p className="text-muted">{product.description}</p>
          <StockIndicator product={product} />
          <div id="variant-picker" className="scroll-mt-28">
            <VariantPicker product={product} sel={sel} />
          </div>
          <SizeGuide product={product} />
          <div className="hidden gap-3 md:flex">
            <Button size="lg" className="flex-1" disabled={!can} onClick={run(addToCart)}>
              Tambah ke Keranjang
            </Button>
            <Button size="lg" variant="secondary" className="flex-1" disabled={!can} onClick={run(buyNow)}>
              Pesan Sekarang
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-6">
            <button type="button" onClick={() => toggle(product.id)} aria-pressed={wished} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm hover:bg-surface-2">
              <Heart size={16} aria-hidden="true" className={wished ? "fill-current text-danger" : ""} /> {wished ? "Tersimpan di Wishlist" : "Simpan ke Wishlist"}
            </button>
            {inquiryUrl ? (
              <a href={inquiryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-5 text-sm hover:bg-surface-2">
                <MessageCircle size={16} aria-hidden="true" /> Tanya via WhatsApp <span className="sr-only">(membuka tab baru)</span>
              </a>
            ) : (
              <p className="text-sm text-muted">Kontak WhatsApp toko akan segera tersedia.</p>
            )}
          </div>
          <p className="text-xs text-muted">Informasi stok di website bukan jaminan stok real-time. Penjual mengonfirmasi ketersediaan akhir melalui WhatsApp.</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-8 text-3xl sm:text-4xl">Produk Terkait</h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
            {related.map((p) => (
              <li key={p.id} className="min-w-0">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Mobile sticky purchase bar: same validation path as the main buttons */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 px-3 py-2.5 backdrop-blur md:hidden">
        <div className="flex items-center gap-3">
          <p className="shrink-0 text-sm font-semibold">{formatCurrency(product.price)}</p>
          <Button size="sm" className="flex-1" disabled={!can} onClick={run(addToCart)}>
            Keranjang
          </Button>
          <Button size="sm" variant="secondary" className="flex-1" disabled={!can} onClick={run(buyNow)}>
            Pesan
          </Button>
        </div>
      </div>
    </PageContainer>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const product = getProduct(id);
  if (!product) {
    return <EmptyState icon={<PackageSearch size={28} />} title="Produk tidak ditemukan" text="Produk yang Anda cari tidak tersedia." actionLabel="Explore Products" actionTo="/shop" />;
  }
  return <Detail key={product.id} product={product} />;
}
