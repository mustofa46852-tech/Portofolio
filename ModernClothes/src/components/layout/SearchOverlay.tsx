import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, X } from "lucide-react";
import { Modal } from "../ui/Modal";
import { SafeImage } from "../common/SafeImage";
import { catalog } from "../../data/products";
import { useDebounce } from "../../hooks/useDebounce";
import { formatCurrency } from "../../lib/formatCurrency";
import { useUiStore } from "../../store/uiStore";

function Body({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const term = useDebounce(q, 120).trim().toLowerCase();
  const results = term ? catalog.filter((p) => `${p.name} ${p.category} ${p.brand}`.toLowerCase().includes(term)) : [];
  return (
    <div className="p-4">
      <div className="relative">
        <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Cari nama, kategori, atau brand"
          aria-label="Cari produk"
          className="min-h-12 w-full rounded-full border border-line bg-bg pl-11 pr-11 text-base"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="Hapus kata kunci" className="absolute right-1.5 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full hover:bg-surface-2">
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="mt-4" aria-live="polite">
        {!term && <p className="py-6 text-center text-sm text-muted">Ketik untuk mencari produk.</p>}
        {term && results.length === 0 && <p className="py-6 text-center text-sm text-muted">Tidak ada produk untuk "{q.trim()}". Coba kata kunci lain.</p>}
        {results.length > 0 && (
          <>
            <p className="mb-2 text-sm text-muted">{results.length} produk ditemukan</p>
            <ul className="divide-y divide-line">
              {results.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <Link to={`/product/${p.id}`} onClick={onClose} className="flex items-center gap-3 py-2 hover:bg-surface">
                    <span className="h-16 w-14 shrink-0 overflow-hidden rounded-md bg-surface">
                      <SafeImage src={p.image} alt={p.name} width={112} height={128} />
                    </span>
                    <span className="min-w-0">
                      <span className="line-clamp-1 block text-sm font-medium">{p.name}</span>
                      <span className="block text-sm text-muted">{formatCurrency(p.price)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={`/shop?q=${encodeURIComponent(q.trim())}`} onClick={onClose} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">
              Lihat semua hasil di Shop
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export function SearchOverlay() {
  const open = useUiStore((s) => s.searchOpen);
  const setOpen = useUiStore((s) => s.setSearchOpen);
  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Cari Produk" className="max-w-xl">
      <Body onClose={() => setOpen(false)} />
    </Modal>
  );
}
