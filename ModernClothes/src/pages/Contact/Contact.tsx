import { ExternalLink, Mail, MessageCircle } from "lucide-react";
import { Breadcrumb } from "../../components/common/Breadcrumb";
import { PageContainer } from "../../components/common/PageContainer";
import { buttonClass, LinkButton } from "../../components/ui/Button";
import { CONTACT_TOPICS } from "../../config/content";
import { STORE } from "../../config/store";
import { buildWhatsAppUrl, isWhatsAppConfigured } from "../../lib/whatsapp";

const SOCIALS = [
  { label: "TikTok", url: STORE.social.tiktok },
  { label: "Instagram", url: STORE.social.instagram },
  { label: "Facebook", url: STORE.social.facebook },
].filter((s) => /^https:\/\//.test(s.url));

const EMAIL_OK = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(STORE.email);

export default function Contact() {
  const wa = isWhatsAppConfigured() ? buildWhatsAppUrl(`Halo ${STORE.name}, saya ingin bertanya.`) : null;
  return (
    <PageContainer className="py-8 sm:py-12">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <header className="mb-12 max-w-2xl">
        <h1 className="text-6xl">Get in Touch</h1>
        <p className="mt-4 text-lg text-muted">Ada pertanyaan tentang produk atau pesanan? Hubungi kami, kami senang membantu.</p>
      </header>

      <section aria-labelledby="wa-title" className="rounded-3xl bg-brand-gradient p-8 text-white sm:p-12">
        <MessageCircle size={32} aria-hidden="true" />
        <h2 id="wa-title" className="mt-4 text-4xl">{STORE.name} di WhatsApp</h2>
        <p className="mt-2 max-w-lg text-white/85">WhatsApp adalah kanal utama untuk pertanyaan produk dan pemesanan.</p>
        {wa ? (
          <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-8 font-medium text-[#112240] hover:bg-white/90">
            Contact via WhatsApp <ExternalLink size={16} aria-hidden="true" />
            <span className="sr-only">(membuka tab baru)</span>
          </a>
        ) : (
          <p className="mt-6 inline-block rounded-full border border-white/50 px-6 py-3 text-sm">Kontak WhatsApp akan segera tersedia.</p>
        )}
      </section>

      {(SOCIALS.length > 0 || EMAIL_OK) && (
        <section aria-labelledby="social-title" className="mt-12">
          <h2 id="social-title" className="mb-5 text-3xl">Social &amp; Information</h2>
          <ul className="flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
                  {s.label} <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">(membuka tab baru)</span>
                </a>
              </li>
            ))}
            {EMAIL_OK && (
              <li>
                <a href={`mailto:${STORE.email}`} className={buttonClass("secondary")}>
                  <Mail size={16} aria-hidden="true" /> {STORE.email}
                </a>
              </li>
            )}
          </ul>
        </section>
      )}

      <section aria-labelledby="topics-title" className="mt-12">
        <h2 id="topics-title" className="mb-5 text-3xl">Apa yang bisa kami bantu?</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {CONTACT_TOPICS.map((t) => (
            <li key={t} className="rounded-xl border border-line px-5 py-4">{t}</li>
          ))}
        </ul>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <LinkButton to="/shop" size="lg">Shop Now</LinkButton>
      </div>
    </PageContainer>
  );
}
