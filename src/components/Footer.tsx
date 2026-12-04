"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, Wifi } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/BrandIcons";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { navLinks, siteConfig } from "@/lib/site";

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
} as const;

export function Footer() {
  const { t, pick } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative isolate mt-auto overflow-hidden bg-secondary text-white">
      <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.1 }} />
      <div aria-hidden className="relative h-1.5 bg-accent" />
      <div aria-hidden className="relative mt-0.5 h-px bg-accent/50" />

      <div className="container-page relative grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Urdu as="p" tight className="text-5xl text-accent">
            {siteConfig.brandShort.ur}
          </Urdu>
          <p className="font-ui mt-1 text-sm font-semibold uppercase tracking-[0.2em] text-white/85">
            {siteConfig.name.en} · <span className="hindi normal-case tracking-normal">{siteConfig.brandShort.hi}</span>
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">{t.footer.about}</p>

          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-white/10 px-3.5 py-1.5 text-xs text-accent">
            <Wifi className="size-3.5 shrink-0" aria-hidden />
            {t.footer.offlineBadge}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Mela Karsal Official on YouTube"
              className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:border-accent hover:bg-accent hover:text-secondary"
            >
              <YoutubeIcon className="size-5" />
            </a>
            {siteConfig.socials.map((s) => {
              const Icon = socialIcons[s.label as keyof typeof socialIcons];
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Mela Karsal on ${s.label}`}
                  className="grid size-11 place-items-center rounded-full border border-white/25 transition hover:border-accent hover:bg-accent hover:text-secondary"
                >
                  {Icon && <Icon className="size-5" />}
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            {t.footer.quickLinks}
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 transition hover:text-white hover:underline">
                  {t.nav[link.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            {t.footer.findUs}
          </h2>
          <address className="mt-5 space-y-4 text-sm not-italic text-white/80">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>{pick(siteConfig.location.address)}</span>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={`mailto:${siteConfig.contact.email}`} className="font-ui hover:text-white hover:underline">
                {siteConfig.contact.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a
                href={`tel:${siteConfig.contact.organizerPhone.replace(/\s/g, "")}`}
                dir="ltr"
                className="font-ui hover:text-white hover:underline"
              >
                {siteConfig.contact.organizerPhone}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/65 sm:flex-row">
          <p>
            © <span className="font-ui">{year}</span> {pick(siteConfig.name)}. {t.footer.rights}
          </p>
          <Urdu as="p" tight className="text-sm text-white/80">
            کرسال، تحصیل و ضلع چکوال، پنجاب
          </Urdu>
        </div>
      </div>
    </footer>
  );
}
