import { Breadcrumb } from "../../components/common/Breadcrumb";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { LinkButton } from "../../components/ui/Button";
import { BRAND_INTRO, PHILOSOPHY, VALUES } from "../../config/content";
import { STORE } from "../../config/store";
import { catalog } from "../../data/products";

export default function About() {
  const feature = catalog.filter((p) => p.isFeatured);
  const heroImg = feature[2]?.image ?? catalog[0]?.image ?? "";
  const editorialImg = feature[3]?.image ?? catalog[1]?.image ?? "";
  return (
    <>
      <section className="overflow-hidden">
        <PageContainer className="grid items-center gap-10 py-10 lg:grid-cols-2 lg:py-16">
          <div>
            <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent">{STORE.name}</p>
            <h1 className="text-6xl sm:text-7xl">Our Story</h1>
            <p className="mt-4 font-serif text-2xl text-brand-gradient">{STORE.tagline}</p>
            <p className="mt-6 max-w-md text-muted">{BRAND_INTRO}</p>
          </div>
          <div className="mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] bg-brand-gradient lg:max-w-none">
            <SafeImage src={heroImg} alt="" priority width={800} height={1000} />
          </div>
        </PageContainer>
      </section>

      <section className="py-14" aria-labelledby="intro-title">
        <PageContainer className="max-w-3xl text-center">
          <h2 id="intro-title" className="text-4xl sm:text-5xl">Fashion modern, pengalaman sederhana</h2>
          <p className="mt-5 text-muted">
            ModernClothes menghadirkan fashion dengan karakter modern dan pengalaman berbelanja yang ringkas: pilih produk, susun pesanan, lalu kirim melalui WhatsApp.
          </p>
        </PageContainer>
      </section>

      <section className="bg-surface py-16" aria-labelledby="philosophy-title">
        <PageContainer>
          <h2 id="philosophy-title" className="mb-10 text-4xl sm:text-5xl">Our Philosophy</h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((x, i) => (
              <li key={x.title} className="border-t border-line pt-4">
                <span className="font-serif text-4xl text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-2xl">{x.title}</h3>
                <p className="mt-2 text-sm text-muted">{x.text}</p>
              </li>
            ))}
          </ol>
        </PageContainer>
      </section>

      <section className="py-16" aria-labelledby="values-title">
        <PageContainer>
          <h2 id="values-title" className="mb-10 text-4xl sm:text-5xl">Our Values</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <li key={v.title} className="rounded-2xl border border-line p-6">
                <h3 className="text-3xl">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </li>
            ))}
          </ul>
        </PageContainer>
      </section>

      <section className="pb-16" aria-label="Brand editorial">
        <PageContainer>
          <div className="grid overflow-hidden rounded-3xl bg-brand-gradient text-white md:grid-cols-[1.2fr_1fr]">
            <div className="flex flex-col justify-center p-8 sm:p-14">
              <p className="font-serif text-4xl leading-tight sm:text-5xl">Style that feels like you.</p>
              <p className="mt-4 text-white/85">Simple. Confident. Everyday.</p>
            </div>
            <div className="min-h-64 md:min-h-[24rem]">
              <SafeImage src={editorialImg} alt="" width={800} height={1000} />
            </div>
          </div>
        </PageContainer>
      </section>

      <section className="pb-8 text-center">
        <PageContainer>
          <h2 className="text-4xl sm:text-5xl">Temukan gaya Anda</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton to="/collections" variant="secondary" size="lg">Explore Collections</LinkButton>
            <LinkButton to="/shop" size="lg">Shop Now</LinkButton>
          </div>
        </PageContainer>
      </section>
    </>
  );
}
