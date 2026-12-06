import { useState } from "react";
import { Ruler } from "lucide-react";
import { Modal } from "../ui/Modal";
import { SIZE_CHARTS } from "../../data/sizeGuide";
import type { Product } from "../../types";

/** Size chart for the product's category, limited to the sizes this product actually has. */
export function SizeGuide({ product }: { product: Product }) {
  const [open, setOpen] = useState(false);
  const chart = SIZE_CHARTS[product.category];
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
        <Ruler size={16} aria-hidden="true" /> Panduan ukuran
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Panduan Ukuran" className="max-w-md">
        <div className="space-y-5 p-5 text-sm">
          <div>
            <h3 className="font-serif text-2xl">{chart.title}</h3>
            <p className="mt-1 text-muted">{chart.unitNote}</p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full text-left">
              <caption className="sr-only">{chart.title}</caption>
              <thead className="bg-surface">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Ukuran</th>
                  {chart.columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.sizes.map((s) => {
                  const row = chart.rows[s];
                  return (
                    <tr key={s} className="border-t border-line">
                      <th scope="row" className="px-4 py-3 font-medium">{s}</th>
                      {chart.columns.map((c, i) => (
                        <td key={c} className="px-4 py-3 tabular-nums">{row ? row[i] : "-"}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div>
            <p className="mb-2 font-medium">Cara mengukur</p>
            <ul className="list-disc space-y-1 pl-5 text-muted">
              {chart.howToMeasure.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <p className="text-muted">Ukuran bersifat referensi dan dapat berbeda 1-2 cm. Hubungi penjual melalui WhatsApp bila ragu memilih ukuran.</p>
        </div>
      </Modal>
    </>
  );
}
