import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { ErrorState } from "../../components/common/ErrorState";
import { PageContainer } from "../../components/common/PageContainer";
import { Button } from "../../components/ui/Button";
import { inputCls } from "../../components/ui/Field";
import { Select } from "../../components/ui/Select";
import { Modal } from "../../components/ui/Modal";
import { ProductGrid } from "../../components/product/ProductGrid";
import { ShopFilters } from "./components/ShopFilters";
import { SHOP_PAGE_SIZE } from "../../config/store";
import { catalog } from "../../data/products";
import { useDebounce } from "../../hooks/useDebounce";
import { formatCurrency } from "../../lib/formatCurrency";
import { applyFilters, buildFacets, SORT_OPTIONS } from "../../lib/shopFilters";
import type { ShopFilters as Filters, SortKey } from "../../lib/shopFilters";
import { CATEGORIES } from "../../types";
import type { Category } from "../../types";

const facets = buildFacets(catalog);

const num = (v: string | null) => {
  if (v === null || v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState(false);
  const [visible, setVisible] = useState(SHOP_PAGE_SIZE);

  const filters: Filters = useMemo(() => {
    const cat = params.get("category");
    const sort = params.get("sort");
    return {
      q: params.get("q") ?? "",
      category: (CATEGORIES as readonly string[]).includes(cat ?? "") ? (cat as Category) : "",
      brands: params.getAll("brand"),
      sizes: params.getAll("size"),
      colors: params.getAll("color"),
      min: num(params.get("min")),
      max: num(params.get("max")),
      sort: SORT_OPTIONS.some((o) => o.value === sort) ? (sort as SortKey) : "featured",
    };
  }, [params]);

  const update = (patch: Partial<Filters>) => {
    const f = { ...filters, ...patch };
    const next = new URLSearchParams();
    if (f.q.trim()) next.set("q", f.q);
    if (f.category) next.set("category", f.category);
    f.brands.forEach((b) => next.append("brand", b));
    f.sizes.forEach((s) => next.append("size", s));
    f.colors.forEach((c) => next.append("color", c));
    if (f.min !== null) next.set("min", String(f.min));
    if (f.max !== null) next.set("max", String(f.max));
    if (f.sort !== "featured") next.set("sort", f.sort);
    setParams(next, { replace: true });
  };

  const reset = () => setParams(new URLSearchParams(), { replace: true });

  // Real-time search: input is local, URL follows after a short debounce.
  const [qInput, setQInput] = useState(filters.q);
  const debouncedQ = useDebounce(qInput, 150);
  useEffect(() => {
    if (debouncedQ !== filters.q) update({ q: debouncedQ });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQ]);
  useEffect(() => {
    setQInput(filters.q); // external changes (e.g. header search)
  }, [filters.q]);

  const results = useMemo(() => applyFilters(catalog, filters), [filters]);
  const filterKey = params.toString();
  useEffect(() => setVisible(SHOP_PAGE_SIZE), [filterKey]);

  if (catalog.length === 0) {
    return <ErrorState text="Data produk tidak dapat dimuat. Periksa file products.json." onRetry={() => window.location.reload()} />;
  }

  const chips: Array<{ label: string; remove: () => void }> = [];
  if (filters.q.trim()) chips.push({ label: `Cari: ${filters.q.trim()}`, remove: () => update({ q: "" }) });
  if (filters.category) chips.push({ label: filters.category, remove: () => update({ category: "" }) });
  filters.brands.forEach((b) => chips.push({ label: b, remove: () => update({ brands: filters.brands.filter((x) => x !== b) }) }));
  filters.sizes.forEach((s) => chips.push({ label: `Ukuran ${s}`, remove: () => update({ sizes: filters.sizes.filter((x) => x !== s) }) }));
  filters.colors.forEach((c) => chips.push({ label: c, remove: () => update({ colors: filters.colors.filter((x) => x !== c) }) }));
  if (filters.min !== null) chips.push({ label: `Min ${formatCurrency(filters.min)}`, remove: () => update({ min: null }) });
  if (filters.max !== null) chips.push({ label: `Maks ${formatCurrency(filters.max)}`, remove: () => update({ max: null }) });

  const shown = results.slice(0, visible);

  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Shop" }]} />
      <header className="mb-8">
        <h1 className="text-5xl">Shop</h1>
        <p className="mt-2 text-muted">Seluruh koleksi ModernClothes.</p>
      </header>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input type="search" value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder="Cari nama, kategori, atau brand" aria-label="Cari produk" className={`${inputCls} rounded-full pl-11 pr-11`} />
          {qInput && (
            <button type="button" aria-label="Hapus kata kunci" onClick={() => { setQInput(""); update({ q: "" }); }} className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:bg-surface-2">
              <X size={16} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" className="lg:hidden" onClick={() => setSheet(true)}>
            <SlidersHorizontal size={16} aria-hidden="true" /> Filter
            {chips.length > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold text-on-primary">{chips.length}</span>}
          </Button>
          <Select
            className="flex-1 sm:w-64 sm:flex-none"
            label="Urutkan produk"
            value={filters.sort}
            options={SORT_OPTIONS}
            onChange={(v) => update({ sort: v })}
          />
        </div>
      </div>

      {chips.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filter aktif">
          {chips.map((c) => (
            <button key={c.label} type="button" onClick={c.remove} aria-label={`Hapus filter ${c.label}`} className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface-2 px-3 text-sm hover:bg-line">
              {c.label} <X size={13} aria-hidden="true" />
            </button>
          ))}
          <button type="button" onClick={reset} className="min-h-9 px-2 text-sm font-medium underline underline-offset-4">
            Reset Filter
          </button>
        </div>
      )}

      <div className="mt-8 flex gap-10">
        <aside aria-label="Filter produk" className="sticky top-28 hidden max-h-[calc(100vh-8rem)] w-64 shrink-0 self-start overflow-y-auto pr-2 lg:block">
          <ShopFilters filters={filters} facets={facets} update={update} onReset={reset} />
        </aside>

        <section className="min-w-0 flex-1" aria-label="Daftar produk">
          <p className="mb-5 text-sm text-muted" role="status" aria-live="polite">
            {results.length} dari {catalog.length} produk
          </p>
          {results.length === 0 ? (
            <EmptyState icon={<Search size={28} />} title="Produk tidak ditemukan" text="Coba ubah kata kunci pencarian atau hapus sebagian filter.">
              <Button className="mt-6" onClick={reset}>
                Hapus Semua Filter
              </Button>
            </EmptyState>
          ) : (
            <>
              <ProductGrid products={shown} />
              {results.length > shown.length && (
                <div className="mt-12 text-center">
                  <Button variant="secondary" size="lg" onClick={() => setVisible((v) => v + SHOP_PAGE_SIZE)}>
                    Tampilkan lebih banyak ({results.length - shown.length} lagi)
                  </Button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <Modal open={sheet} onClose={() => setSheet(false)} title="Filter" placement="bottom">
        <div className="p-5">
          <ShopFilters filters={filters} facets={facets} update={update} onReset={reset} />
          <Button className="mt-6 w-full" onClick={() => setSheet(false)}>
            Lihat {results.length} produk
          </Button>
        </div>
      </Modal>
    </PageContainer>
  );
}
