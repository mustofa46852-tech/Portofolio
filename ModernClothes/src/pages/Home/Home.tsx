import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { SectionHeading } from "../../components/common/SectionHeading";
import { LinkButton } from "../../components/ui/Button";
import { ProductCard } from "../../components/product/ProductCard";
import { ErrorState } from "../../components/common/ErrorState";
import { catalog, getProduct } from "../../data/products";
import { BRAND_INTRO, PHILOSOPHY } from "../../config/content";
import { FEATURED_COLLECTION_LIMIT, NEW_ARRIVAL_PRODUCT_IDS, STORE } from "../../config/store";
import { discountPercent } from "../../lib/formatCurrency";
import { CATEGORIES } from "../../types";
import type { Product } from "../../types";

export default function Home() {
  if (catalog.length === 0) {
    return <ErrorState text="Data produk tidak dapat dimuat. Periksa file products.json." onRetry={() => window.location.reload()} />;
  }

  const featured = catalog.filter((p) => p.isFeatured).slice(0, FEATURED_COLLECTION_LIMIT);
  const hero = featured[0] ?? catalog[0];
  const editorialImage = (catalog.filter((p) => p.isFeatured)[1] ?? catalog[1] ?? hero).image;
  const newArrivals = NEW_ARRIVAL_PRODUCT_IDS.map((id) => getProduct(id)).filter((p): p is Product => !!p);
  const promo = catalog
    .filter((p) => discountPercent(p.price, p.originalPrice) > 0)
    .sort((a, b) => discountPercent(b.price, b.originalPrice) - discountPercent(a.price, a.originalPrice))
    .slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="overflow-hidden">
        <PageContainer className="grid items-center gap-8 py-8 lg:grid-cols-2 lg:gap-14 lg:py-16">
          <div className="order-2 lg:order-1">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">{STORE.name}</p>
            <h1 id="hero-title" className="text-5xl sm:text-6xl lg:text-7xl">
              Trendy Fashion <span className="text-brand-gradient">for Everyone.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">{BRAND_INTRO}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to="/shop" size="lg">
                Shop Now <ArrowRight size={18} aria-hidden="true" />
              </LinkButton>
              <LinkButton to="/collections" variant="secondary" size="lg">
                Explore Collections
              </LinkButton>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-brand-gradient lg:max-w-none">
              <SafeImage src={hero.image} alt={hero.name} priority width={800} height={1000} sizes="(min-width:1024px) 40vw, 90vw" />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Featured Categories */}
      <section aria-labelledby="cat-title" className="py-12">
        <PageContainer>
          <SectionHeading eyebrow="Kategori" title="Belanja Berdasarkan Kategori" linkLabel="Semua produk" linkTo="/shop" />
          <h2 id="cat-title" className="sr-only">Kategori unggulan</h2>
          <ul className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {CATEGORIES.map((c) => {
              const sample = catalog.find((p) => p.category === c);
              const n = catalog.filter((p) => p.category === c).length;
              if (!sample) return null;
              return (
                <li key={c}>
                  <Link to={`/shop?category=${encodeURIComponent(c)}`} className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-surface">
                    <SafeImage src={sample.image} alt="" className="transition-transform duration-500 group-hover:scale-105" width={800} height={1000} />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
                    <span className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <span className="block font-serif text-2xl">{c}</span>
                      <span className="text-sm text-white/85">{n} produk</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </PageContainer>
      </section>

      {/* Featured Collection (max 4) with selective Hybrid Bento at >=1536px */}
      {featured.length > 0 && (
        <section className="py-12">
          <PageContainer>
            <SectionHeading eyebrow="Pilihan Unggulan" title="Featured Collection" linkLabel="Lihat semua" linkTo="/shop" />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4 2xl:grid-rows-2">
              {featured.map((p, i) => (
                <li key={p.id} className={i === 0 ? "min-w-0 2xl:col-span-2 2xl:row-span-2" : "min-w-0"}>
                  <ProductCard product={p} fill={i === 0} />
                </li>
              ))}
              <li className="hidden 2xl:block">
                <Link to="/shop" className="grid h-full min-h-72 place-items-center rounded-xl border border-line bg-surface p-6 text-center hover:bg-surface-2">
                  <span>
                    <span className="block font-serif text-2xl">Lihat Semua Produk</span>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm text-accent">
                      Buka Shop <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
          </PageContainer>
        </section>
      )}

      {/* Editorial Banner */}
      <section className="py-12" aria-labelledby="editorial-title">
        <PageContainer>
          <div className="grid overflow-hidden rounded-3xl bg-brand-gradient text-white md:grid-cols-2">
            <div className="flex flex-col justify-center gap-5 p-8 sm:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80">Editorial</p>
              <h2 id="editorial-title" className="text-4xl sm:text-5xl">
                Modern Style, Everyday Comfort.
              </h2>
              <p className="max-w-md text-white/85">{PHILOSOPHY[0].text} {PHILOSOPHY[1].text}</p>
              <Link to="/about" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-[#112240] hover:bg-white/90">
                Our Story <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="min-h-64 md:min-h-[26rem]">
              <SafeImage src={editorialImage} alt="" width={800} height={1000} />
            </div>
          </div>
        </PageContainer>
      </section>

      {/* New Arrivals: manually configured IDs; hidden until configured */}
      {newArrivals.length > 0 && (
        <section className="py-12">
          <PageContainer>
            <SectionHeading eyebrow="Terbaru" title="New Arrivals" linkLabel="Lihat semua" linkTo="/shop" />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
              {newArrivals.map((p) => (
                <li key={p.id} className="min-w-0">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </PageContainer>
        </section>
      )}

      {/* Promotional Section: discounts come from product data only */}
      {promo.length > 0 && (
        <section className="py-12">
          <PageContainer>
            <SectionHeading eyebrow="Promo" title="Harga Spesial" linkLabel="Belanja sekarang" linkTo="/shop" />
            <ul className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
              {promo.map((p) => (
                <li key={p.id} className="min-w-0">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </PageContainer>
        </section>
      )}

      {/* Brand Story */}
      <section className="py-12" aria-labelledby="story-title">
        <PageContainer>
          <div className="rounded-3xl bg-surface px-6 py-14 sm:px-12">
            <div className="mx-auto max-w-2xl text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">Brand Story</p>
              <h2 id="story-title" className="text-4xl sm:text-5xl">
                Fashion yang mudah dijangkau
              </h2>
              <p className="mt-5 text-muted">{BRAND_INTRO}</p>
            </div>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PHILOSOPHY.map((x) => (
                <li key={x.title} className="border-t border-line pt-4">
                  <h3 className="text-2xl">{x.title}</h3>
                  <p className="mt-2 text-sm text-muted">{x.text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 text-center">
              <LinkButton to="/about" variant="secondary">
                Baca Selengkapnya
              </LinkButton>
            </div>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
