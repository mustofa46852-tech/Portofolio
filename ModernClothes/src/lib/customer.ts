import type { CustomerInfo } from "../types";

export const emptyCustomer: CustomerInfo = { name: "", whatsapp: "", address: "", city: "", postalCode: "", notes: "" };

export type CustomerErrors = Partial<Record<keyof CustomerInfo, string>>;

export function validateCustomer(c: CustomerInfo): CustomerErrors {
  const e: CustomerErrors = {};
  if (c.name.trim().length < 2) e.name = "Nama lengkap wajib diisi.";
  const digits = c.whatsapp.replace(/[\s()+-]/g, "");
  if (!c.whatsapp.trim()) e.whatsapp = "Nomor WhatsApp wajib diisi.";
  else if (!/^\d{9,15}$/.test(digits)) e.whatsapp = "Nomor WhatsApp tidak valid (9-15 digit, contoh 0812xxxxxxx).";
  if (c.address.trim().length < 10) e.address = "Alamat pengiriman wajib diisi dengan lengkap (min. 10 karakter).";
  if (c.city.trim().length < 2) e.city = "Kota/Kabupaten wajib diisi.";
  if (c.postalCode.trim() && !/^\d{5}$/.test(c.postalCode.trim())) e.postalCode = "Kode pos terdiri dari 5 digit.";
  return e;
}

const FIELDS: Array<keyof CustomerInfo> = ["name", "whatsapp", "address", "city", "postalCode", "notes"];

export function parseCustomer(raw: unknown): CustomerInfo | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const out = { ...emptyCustomer };
  for (const f of FIELDS) {
    const v = r[f];
    if (v !== undefined && typeof v !== "string") return null;
    out[f] = (v as string | undefined) ?? "";
  }
  return out;
}
