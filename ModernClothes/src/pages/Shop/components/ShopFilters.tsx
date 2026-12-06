import type { ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "../../../components/ui/Button";
import { inputCls } from "../../../components/ui/Field";
import { cn } from "../../../lib/cn";
import { formatCurrency } from "../../../lib/formatCurrency";
import type { buildFacets, ShopFilters as Filters } from "../../../lib/shopFilters";
import { CATEGORIES } from "../../../types";
import type { Category } from "../../../types";

type Facets = ReturnType<typeof buildFacets>;

interface Props {
  filters: Filters;
  facets: Facets;
  update: (patch: Partial<Filters>) => void;
  onReset: () => void;
}

function toggle(list: string[], v: string) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Group({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-line pt-5 first:border-0 first:pt-0">
      <legend className="mb-3 flex w-full items-baseline justify-between">
        <span className="font-serif text-xl">{title}</span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </legend>
      {children}
    </fieldset>
  );
}

function Pill({ label, on, onClick, role }: { label: string; on: boolean; onClick: () => void; role?: "radio" }) {
  return (
    <button
      type="button"
      role={role}
      {...(role ? { "aria-checked": on } : { "aria-pressed": on })}
      onClick={onClick}
      className={cn(
        "min-h-10 rounded-full border px-4 text-sm transition-colors",
        on ? "border-primary bg-primary font-medium text-on-primary" : "border-line bg-bg hover:border-fg",
      )}
    >
      {label}
    </button>
  );
}

export function ShopFilters({ filters, facets, update, onReset }: Props) {
  const commitPrice = (key: "min" | "max", raw: string) => {
    const n = raw.trim() === "" ? null : Number(raw);
    update({ [key]: n !== null && Number.isFinite(n) && n >= 0 ? n : null } as Partial<Filters>);
  };
  const cats: Array<{ v: Category | ""; label: string }> = [{ v: "", label: "Semua" }, ...CATEGORIES.map((c) => ({ v: c as Category, label: c }))];

  return (
    <div className="space-y-5">
      <Group title="Kategori">
        <div role="radiogroup" aria-label="Kategori" className="flex flex-wrap gap-2">
          {cats.map((c) => (
            <Pill key={c.label} role="radio" label={c.label} on={filters.category === c.v} onClick={() => update({ category: c.v })} />
          ))}
        </div>
      </Group>

      <Group title="Harga" hint={`${formatCurrency(facets.minPrice)} - ${formatCurrency(facets.maxPrice)}`}>
        <div className="flex items-center gap-2">
          <input
            aria-label="Harga minimum (Rp)"
            inputMode="numeric"
            defaultValue={filters.min ?? ""}
            key={`min-${filters.min ?? ""}`}
            placeholder="Min"
            onBlur={(e) => commitPrice("min", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && commitPrice("min", e.currentTarget.value)}
            className={cn(inputCls, "min-h-11 rounded-full px-4 text-sm")}
          />
          <span aria-hidden="true" className="text-muted">&ndash;</span>
          <input
            aria-label="Harga maksimum (Rp)"
            inputMode="numeric"
            defaultValue={filters.max ?? ""}
            key={`max-${filters.max ?? ""}`}
            placeholder="Maks"
            onBlur={(e) => commitPrice("max", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && commitPrice("max", e.currentTarget.value)}
            className={cn(inputCls, "min-h-11 rounded-full px-4 text-sm")}
          />
        </div>
      </Group>

      <Group title="Ukuran">
        <div className="flex flex-wrap gap-2">
          {facets.sizes.map((s) => (
            <Pill key={s} label={s} on={filters.sizes.includes(s)} onClick={() => update({ sizes: toggle(filters.sizes, s) })} />
          ))}
        </div>
      </Group>

      <Group title="Brand">
        <div className="flex flex-wrap gap-2">
          {facets.brands.map((b) => (
            <Pill key={b} label={b} on={filters.brands.includes(b)} onClick={() => update({ brands: toggle(filters.brands, b) })} />
          ))}
        </div>
      </Group>

      <Group title="Warna">
        <div className="flex max-h-52 flex-wrap gap-2 overflow-y-auto pr-1">
          {facets.colors.map((c) => (
            <Pill key={c} label={c} on={filters.colors.includes(c)} onClick={() => update({ colors: toggle(filters.colors, c) })} />
          ))}
        </div>
      </Group>

      <Button variant="secondary" className="w-full" onClick={onReset}>
        <RotateCcw size={15} aria-hidden="true" /> Reset Filter
      </Button>
    </div>
  );
}
