import { useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ClipboardCheck, ShoppingBag } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { EmptyState } from "../../components/common/EmptyState";
import { PageContainer } from "../../components/common/PageContainer";
import { SafeImage } from "../../components/common/SafeImage";
import { Button } from "../../components/ui/Button";
import { ConfirmDialog } from "../../components/ui/ConfirmDialog";
import { Field, inputCls } from "../../components/ui/Field";
import { Modal } from "../../components/ui/Modal";
import { getProduct } from "../../data/products";
import { issueMessage, validateLines } from "../../lib/cartValidation";
import { validateCustomer } from "../../lib/customer";
import type { CustomerErrors } from "../../lib/customer";
import { formatCurrency } from "../../lib/formatCurrency";
import { storageAvailable } from "../../lib/storage";
import { buildOrderMessage, buildWhatsAppUrl, isWhatsAppConfigured, orderSubtotal } from "../../lib/whatsapp";
import { useCartStore } from "../../store/cartStore";
import { initialCustomer, useCustomerStore } from "../../store/customerStore";
import { useOrderStore } from "../../store/orderStore";
import { toast } from "../../store/toastStore";
import type { CartItem, CustomerInfo } from "../../types";

type Handoff = { url: string | null; message: string; popupBlocked: boolean };

export default function Checkout() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const mode: "direct" | "cart" = params.get("mode") === "direct" ? "direct" : "cart";
  const direct = useOrderStore((s) => s.direct);
  const clearDirect = useOrderStore((s) => s.clearDirect);
  const cartItems = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clear);
  const saved = useCustomerStore((s) => s.saved);
  const saveCustomer = useCustomerStore((s) => s.save);
  const clearSaved = useCustomerStore((s) => s.clearSaved);

  const [customer, setCustomer] = useState<CustomerInfo>(initialCustomer);
  const [errors, setErrors] = useState<CustomerErrors>({});
  const [remember, setRemember] = useState(saved !== null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [handoff, setHandoff] = useState<Handoff | null>(null);
  const [locked, setLocked] = useState(false);
  const lockRef = useRef(false); // synchronous guard against double clicks

  const source: CartItem[] = useMemo(() => {
    if (mode === "cart") return cartItems;
    const p = direct ? getProduct(direct.productId) : undefined;
    if (!direct || !p) return [];
    return [{ variantKey: `direct|${p.id}`, productId: p.id, name: p.name, image: p.image, price: p.price, color: direct.color, size: direct.size, quantity: direct.quantity }];
  }, [mode, cartItems, direct]);

  const lines = useMemo(() => validateLines(source), [source]);
  const hasIssue = lines.some((l) => l.issue);
  const subtotal = orderSubtotal(source);
  const waReady = isWhatsAppConfigured();
  const storageOk = storageAvailable();
  const orderLines = source.map((i) => ({ name: i.name, color: i.color, size: i.size, quantity: i.quantity, price: i.price }));

  if (source.length === 0 && !handoff) {
    return mode === "direct" ? (
      <EmptyState icon={<ShoppingBag size={28} />} title="Tidak ada pesanan langsung" text="Pilih produk dan varian terlebih dahulu untuk memesan langsung." actionLabel="Explore Products" actionTo="/shop" />
    ) : (
      <EmptyState icon={<ShoppingBag size={28} />} title="Keranjang masih kosong" text="Tambahkan produk ke keranjang sebelum checkout." actionLabel="Explore Products" actionTo="/shop" />
    );
  }

  const set = (k: keyof CustomerInfo) => (e: { target: { value: string } }) => {
    setCustomer((c) => ({ ...c, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onReview = (e: FormEvent) => {
    e.preventDefault();
    if (hasIssue) {
      toast("Perbaiki item bermasalah terlebih dahulu.", "error");
      return;
    }
    const errs = validateCustomer(customer);
    setErrors(errs);
    if (Object.keys(errs).length) {
      toast("Lengkapi data pemesan yang ditandai.", "error");
      return;
    }
    if (remember) {
      if (!saveCustomer(customer)) toast("Data tidak dapat disimpan di browser ini; hanya dipakai untuk sesi ini.", "error");
    } else if (saved) {
      clearSaved();
    }
    setReviewOpen(true);
  };

  const handleConfirm = () => {
    if (lockRef.current) return;
    // Re-validate right before handoff (design rules 26.4 / 26.8).
    const fresh = validateLines(source);
    const problem = fresh.find((l) => l.issue);
    if (problem?.issue) {
      toast(issueMessage(problem.issue), "error");
      setReviewOpen(false);
      return;
    }
    const errs = validateCustomer(customer);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setReviewOpen(false);
      return;
    }
    const message = buildOrderMessage(orderLines, customer);
    const url = buildWhatsAppUrl(message);
    if (!url) {
      setHandoff({ url: null, message, popupBlocked: false });
      return;
    }
    lockRef.current = true;
    setLocked(true);
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    setHandoff({ url, message, popupBlocked: !w });
    window.setTimeout(() => {
      lockRef.current = false;
      setLocked(false);
    }, 4000);
  };

  const reopen = () => {
    if (lockRef.current || !handoff?.url) return;
    lockRef.current = true;
    setLocked(true);
    const w = window.open(handoff.url, "_blank");
    if (w) w.opener = null;
    window.setTimeout(() => {
      lockRef.current = false;
      setLocked(false);
    }, 4000);
  };

  const copy = async () => {
    if (!handoff) return;
    try {
      await navigator.clipboard.writeText(handoff.message);
      toast("Ringkasan pesan disalin.");
    } catch {
      toast("Tidak dapat menyalin otomatis. Salin teks pada kotak di bawah secara manual.", "error");
    }
  };

  const finishOrder = () => {
    if (mode === "cart") clearCart();
    else clearDirect();
    setHandoff(null);
    setReviewOpen(false);
    toast("Keranjang/pesanan dibersihkan. Terima kasih!", "info");
    navigate("/shop");
  };

  const confirmCancel = () => {
    setCancelOpen(false);
    setReviewOpen(false);
    if (mode === "direct" && direct) navigate(`/product/${direct.productId}`);
    else navigate("/cart");
  };

  const deleteSaved = () => {
    clearSaved();
    setRemember(false);
    setCustomer({ name: "", whatsapp: "", address: "", city: "", postalCode: "", notes: "" });
    setErrors({});
    toast("Data pelanggan tersimpan dihapus.", "info");
  };

  const fieldProps = (k: keyof CustomerInfo) => ({
    id: `f-${k}`,
    value: customer[k],
    onChange: set(k),
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `f-${k}-error` : undefined,
    className: inputCls,
  });

  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: mode === "cart" ? "Keranjang" : "Produk", to: mode === "cart" ? "/cart" : "/shop" }, { label: "Checkout" }]} />
      <h1 className="mb-2 text-5xl">Checkout</h1>
      <p className="mb-8 max-w-xl text-muted">
        {mode === "direct" ? "Pesan Langsung" : "Pesanan dari Keranjang"}. Pesanan dikirim melalui WhatsApp setelah Anda memeriksa dan mengonfirmasinya. Tidak ada pembayaran otomatis di website ini.
      </p>

      <div className="grid gap-10 lg:grid-cols-[1fr_24rem]">
        <form onSubmit={onReview} noValidate className="space-y-5" aria-label="Data pemesan">
          <h2 className="text-3xl">Data Pemesan</h2>
          <Field id="f-name" label="Nama lengkap" required error={errors.name}>
            <input {...fieldProps("name")} autoComplete="name" />
          </Field>
          <Field id="f-whatsapp" label="Nomor WhatsApp" required error={errors.whatsapp} hint="Contoh: 0812xxxxxxxx">
            <input {...fieldProps("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" />
          </Field>
          <Field id="f-address" label="Alamat pengiriman" required error={errors.address}>
            <textarea {...fieldProps("address")} rows={3} autoComplete="street-address" className={`${inputCls} py-3`} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="f-city" label="Kota/Kabupaten" required error={errors.city}>
              <input {...fieldProps("city")} autoComplete="address-level2" />
            </Field>
            <Field id="f-postalCode" label="Kode pos" error={errors.postalCode}>
              <input {...fieldProps("postalCode")} inputMode="numeric" autoComplete="postal-code" />
            </Field>
          </div>
          <Field id="f-notes" label="Catatan pesanan" hint="Misalnya permintaan khusus untuk penjual.">
            <textarea {...fieldProps("notes")} rows={2} className={`${inputCls} py-3`} />
          </Field>

          <div className="rounded-lg bg-surface p-4 text-sm">
            <label className="flex cursor-pointer items-start gap-3">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} disabled={!storageOk} className="mt-1 h-4 w-4 accent-[var(--accent)]" />
              <span>
                Simpan data ini di browser saya untuk pengisian otomatis berikutnya. Data hanya disimpan di perangkat ini dan tidak dikirim ke server ModernClothes.
              </span>
            </label>
            {!storageOk && <p className="mt-2 text-muted">Penyimpanan browser tidak tersedia. Data hanya dipakai pada sesi ini dan tidak tersimpan.</p>}
            {saved && (
              <button type="button" onClick={deleteSaved} className="mt-3 min-h-10 text-sm font-medium text-danger underline underline-offset-4">
                Hapus data tersimpan
              </button>
            )}
          </div>

          <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={hasIssue}>
            <ClipboardCheck size={18} aria-hidden="true" /> Tinjau Pesanan
          </Button>
        </form>

        <aside className="h-fit space-y-4 rounded-2xl bg-surface p-6 lg:sticky lg:top-28" aria-label="Ringkasan pesanan">
          <h2 className="text-2xl">Ringkasan Pesanan</h2>
          <ul className="divide-y divide-line">
            {lines.map(({ item, issue }) => (
              <li key={item.variantKey} className="flex gap-3 py-3">
                <span className="h-20 w-16 shrink-0 overflow-hidden rounded-md bg-surface-2">
                  <SafeImage src={item.image} alt={item.name} width={128} height={160} />
                </span>
                <div className="min-w-0 flex-1 text-sm">
                  <p className="line-clamp-2 font-medium">{item.name}</p>
                  <p className="text-muted">{item.color} / {item.size} &middot; {item.quantity} x {formatCurrency(item.price)}</p>
                  {issue && <p role="alert" className="mt-1 text-danger">{issueMessage(issue)}</p>}
                </div>
                <p className="text-sm font-semibold">{formatCurrency(item.price * item.quantity)}</p>
              </li>
            ))}
          </ul>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between text-base font-semibold">
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            <p className="pt-1 text-xs text-muted">Ongkos kirim akan dikonfirmasi penjual melalui WhatsApp.</p>
          </dl>
          {hasIssue && <p role="alert" className="text-sm text-danger">Ada item yang perlu diperbaiki sebelum pesanan dapat dikirim. Kembali ke {mode === "cart" ? "keranjang" : "halaman produk"}.</p>}
        </aside>
      </div>

      {/* Verification / handoff modal */}
      <Modal open={reviewOpen} onClose={() => (handoff ? undefined : setReviewOpen(false))} title={handoff ? "WhatsApp Dibuka" : "Verifikasi Pesanan"} className="max-w-2xl">
        {!handoff ? (
          <div className="space-y-6 p-5">
            <ul className="divide-y divide-line text-sm">
              {source.map((i) => (
                <li key={i.variantKey} className="flex justify-between gap-4 py-3">
                  <span>
                    <span className="block font-medium">{i.name}</span>
                    <span className="text-muted">{i.color} / {i.size} &middot; {i.quantity} x {formatCurrency(i.price)}</span>
                  </span>
                  <span className="font-semibold">{formatCurrency(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between text-base font-semibold">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <p className="text-sm text-muted">Ongkos kirim belum termasuk dan akan dikonfirmasi penjual melalui WhatsApp.</p>
            <dl className="space-y-1 rounded-lg bg-surface p-4 text-sm">
              <div><dt className="inline font-medium">Nama: </dt><dd className="inline">{customer.name}</dd></div>
              <div><dt className="inline font-medium">WhatsApp: </dt><dd className="inline">{customer.whatsapp}</dd></div>
              <div><dt className="inline font-medium">Alamat: </dt><dd className="inline">{customer.address}, {customer.city} {customer.postalCode}</dd></div>
              {customer.notes && <div><dt className="inline font-medium">Catatan: </dt><dd className="inline">{customer.notes}</dd></div>}
            </dl>
            {!waReady && (
              <p role="alert" className="rounded-lg border border-danger p-3 text-sm text-danger">
                Nomor WhatsApp toko belum dikonfigurasi, sehingga pesanan belum dapat dikirim. Anda dapat menyalin ringkasan pesan.
              </p>
            )}
            <p className="text-sm text-muted">Pesanan baru terkirim setelah Anda menekan tombol kirim di WhatsApp. Membuka WhatsApp tidak berarti pesanan sudah diterima atau stok terkunci.</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button variant="secondary" onClick={() => setReviewOpen(false)}>Kembali Edit</Button>
                <Button variant="danger" onClick={() => setCancelOpen(true)}>Batal Memesan</Button>
              </div>
              {waReady ? (
                <Button disabled={locked} onClick={handleConfirm}>{locked ? "Membuka WhatsApp..." : "Konfirmasi & Pesan via WhatsApp"}</Button>
              ) : (
                <Button onClick={() => setHandoff({ url: null, message: buildOrderMessage(orderLines, customer), popupBlocked: false })}>Lihat Ringkasan Pesan</Button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-5 p-5">
            {handoff.url ? (
              <p className="text-sm">
                {handoff.popupBlocked
                  ? "Browser memblokir pembukaan WhatsApp. Gunakan tombol Buka WhatsApp di bawah atau salin pesan secara manual."
                  : "WhatsApp dibuka dengan pesan yang sudah disiapkan. Pesanan belum terkirim sampai Anda menekan tombol kirim di aplikasi WhatsApp."}
              </p>
            ) : (
              <p className="text-sm">Nomor WhatsApp toko belum dikonfigurasi. Salin ringkasan pesan di bawah dan kirim secara manual setelah nomor tersedia.</p>
            )}
            <label className="block text-sm font-medium" htmlFor="order-msg">Ringkasan pesan</label>
            <textarea id="order-msg" readOnly rows={10} value={handoff.message} onFocus={(e) => e.currentTarget.select()} className={`${inputCls} py-3 font-mono text-xs`} />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {handoff.url && <Button disabled={locked} onClick={reopen}>Buka WhatsApp</Button>}
              <Button variant="secondary" onClick={copy}>Salin Pesan</Button>
              <Button variant="ghost" onClick={() => { setHandoff(null); setReviewOpen(false); }}>Tutup</Button>
            </div>
            <div className="border-t border-line pt-4 text-sm">
              <p className="mb-3 text-muted">Setelah Anda benar-benar mengirim pesan di WhatsApp, Anda dapat membersihkan {mode === "cart" ? "keranjang" : "pesanan ini"}. Keranjang tidak dihapus otomatis.</p>
              <Button variant="secondary" onClick={finishOrder}>Pesan sudah saya kirim, bersihkan {mode === "cart" ? "keranjang" : "pesanan"}</Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={cancelOpen}
        title="Batalkan pemesanan?"
        message="Batalkan proses pemesanan? Pesanan belum dikirim ke WhatsApp. Anda yakin ingin membatalkannya?"
        confirmLabel="Ya, Batalkan"
        cancelLabel="Kembali ke Verifikasi"
        danger
        onCancel={() => setCancelOpen(false)}
        onConfirm={confirmCancel}
      />
    </PageContainer>
  );
}
