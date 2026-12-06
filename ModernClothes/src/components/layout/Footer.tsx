import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";
import { Logo } from "../common/Logo";
import { NAV_LINKS } from "../../config/content";
import { STORE } from "../../config/store";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "../../lib/whatsapp";

const SOCIALS = [
  { label: "Instagram", url: STORE.social.instagram },
  { label: "TikTok", url: STORE.social.tiktok },
  { label: "Facebook", url: STORE.social.facebook },
].filter((s) => /^https:\/\//.test(s.url));

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(STORE.email);
const linkCls = "inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-fg";
const head = "mb-3 font-serif text-xl";

export function Footer() {
  const wa = isWhatsAppConfigured() ? buildWhatsAppUrl(`Halo ${STORE.name}, saya ingin bertanya.`) : null;
  return (
    <footer className="mt-24 border-t border-line bg-surface">
      {/* Centered on smartphone, left-aligned from 640px */}
      <div className="mx-auto grid max-w-[1280px] gap-12 px-4 py-14 text-center sm:grid-cols-2 sm:px-6 sm:text-left lg:grid-cols-4">
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <Logo heightClass="h-12" />
          <p className="font-serif text-2xl">{STORE.tagline}</p>
          <p className="max-w-xs text-sm text-muted">Koleksi fashion modern dengan pemesanan yang sederhana melalui WhatsApp.</p>
        </div>

        <nav aria-label="Navigasi footer">
          <h2 className={head}>Navigasi</h2>
          <ul>
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={head}>Customer Support</h2>
          {STORE.storeInfo && <p className="mx-auto max-w-xs text-sm text-muted sm:mx-0">{STORE.storeInfo}</p>}
          <ul className="mt-2">
            <li>
              <Link to="/contact" className={linkCls}>
                Halaman Contact
              </Link>
            </li>
            {wa && (
              <li>
                <a href={wa} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  <MessageCircle size={15} aria-hidden="true" /> Chat WhatsApp <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            )}
            {EMAIL_OK && (
              <li>
                <a href={`mailto:${STORE.email}`} className={linkCls}>
                  <Mail size={15} aria-hidden="true" /> {STORE.email}
                </a>
              </li>
            )}
          </ul>
        </div>

        {SOCIALS.length > 0 && (
          <div>
            <h2 className={head}>Ikuti Kami</h2>
            <p className="mx-auto max-w-xs text-sm text-muted sm:mx-0">Ikuti kami untuk kabar produk terbaru dan inspirasi gaya.</p>
            <ul className="mx-auto mt-4 grid max-w-xs grid-cols-3 gap-2 sm:mx-0 sm:max-w-none sm:grid-cols-1 lg:grid-cols-2">
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center justify-center rounded-full border border-line px-2 text-sm hover:bg-surface-2">
                    {s.label}
                    <span className="sr-only"> (membuka tab baru)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-[1280px] px-4 py-5 text-center text-xs text-muted sm:px-6">
          &copy; {new Date().getFullYear()} {STORE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
