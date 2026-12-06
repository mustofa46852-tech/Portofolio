import { STORE } from "../config/store";
import { formatCurrency } from "./formatCurrency";
import type { CustomerInfo, Product } from "../types";

export interface OrderLine {
  name: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
}

/** Store number must be international digits only (e.g. 62812...). Empty/invalid = not configured. */
export function getStoreNumber(): string | null {
  const n = STORE.whatsappNumber.replace(/\D/g, "");
  return /^[1-9]\d{7,14}$/.test(n) ? n : null;
}

export function isWhatsAppConfigured(): boolean {
  return getStoreNumber() !== null;
}

export function buildWhatsAppUrl(message: string): string | null {
  const n = getStoreNumber();
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(message)}` : null;
}

export function orderSubtotal(lines: OrderLine[]): number {
  return lines.reduce((s, l) => s + l.price * l.quantity, 0);
}

export function buildOrderMessage(lines: OrderLine[], c: CustomerInfo): string {
  const items = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name}\n   Warna: ${l.color} | Ukuran: ${l.size}\n   ${l.quantity} x ${formatCurrency(l.price)} = ${formatCurrency(l.price * l.quantity)}`,
    )
    .join("\n");
  const rows = [
    `Nama: ${c.name}`,
    `WhatsApp: ${c.whatsapp}`,
    `Alamat: ${c.address}`,
    `Kota/Kabupaten: ${c.city}`,
    c.postalCode ? `Kode Pos: ${c.postalCode}` : "",
    c.notes ? `Catatan: ${c.notes}` : "",
  ].filter(Boolean);
  return [
    `Halo ${STORE.name}, saya ingin memesan:`,
    "",
    "*Pesanan*",
    items,
    "",
    `Subtotal: ${formatCurrency(orderSubtotal(lines))}`,
    "Ongkos kirim: akan dikonfirmasi penjual",
    "",
    "*Data Pemesan*",
    ...rows,
    "",
    "Mohon konfirmasi ketersediaan dan ongkos kirim. Terima kasih.",
  ].join("\n");
}

export function buildInquiryMessage(p: Product): string {
  return `Halo ${STORE.name}, saya ingin bertanya tentang produk: ${p.name} (${p.id}). Apakah tersedia?`;
}
