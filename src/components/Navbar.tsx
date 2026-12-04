"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Globe, Menu, X } from "lucide-react";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { navLinks, siteConfig } from "@/lib/site";
import { SUPPORTED_LOCALES } from "@/types/i18n";

function BrandMark() {
  return (
    <span className="relative grid size-10 shrink-0 place-items-center rounded-full border border-accent bg-secondary text-accent shadow-card">
      <svg viewBox="0 0 40 40" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <rect x="9" y="9" width="22" height="22" />
        <rect x="9" y="9" width="22" height="22" transform="rotate(45 20 20)" />
        <circle cx="20" cy="20" r="4" fill="currentColor" />
      </svg>
    </span>
  );
}

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className={`inline-flex items-center rounded-full border border-accent/60 bg-surface p-0.5 shadow-sm ${
        compact ? "w-full justify-between" : ""
      }`}
    >
      {SUPPORTED_LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLocale(item.code)}
            aria-pressed={active}
            lang={item.code}
            className={`rounded-full px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
              compact ? "flex-1 py-2 text-sm" : ""
            } ${
              item.code === "ur" ? "urdu urdu-tight !leading-[1.5]" : item.code === "hi" ? "hindi !leading-[1.4]" : "font-ui"
            } ${
              active
                ? "bg-secondary text-white shadow-sm"
                : "text-secondary hover:bg-primary/10"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { locale, t, pick } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      <div aria-hidden className="glass absolute inset-0 -z-10 border-b border-accent/40" />

      <div className="container-page flex h-[4.75rem] items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-3" aria-label={pick(siteConfig.name)}>
          <BrandMark />
          <span className="leading-tight">
            {locale === "hi" ? (
              <span className="hindi block text-lg font-bold text-secondary">
                {siteConfig.brandShort.hi}
              </span>
            ) : (
              <Urdu as="span" tight className="block text-xl font-semibold text-secondary">
                {siteConfig.brandShort.ur}
              </Urdu>
            )}
            <span className="font-ui block text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
              {locale === "en" ? "Mela Karsal Official" : t.nav.official}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? "bg-secondary text-white"
                  : "text-text hover:bg-primary/10 hover:text-secondary"
              }`}
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <Link href="/events" className="btn btn-primary hidden !px-4 !py-2 text-sm xl:inline-flex">
            {t.nav.viewSchedule}
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid size-11 place-items-center rounded-full border border-accent/50 text-secondary transition hover:bg-primary/10 lg:hidden"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-drawer"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={t.nav.openMenu}>
          <button
            type="button"
            aria-label={t.nav.closeMenu}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-secondary/50 backdrop-blur-sm"
          />
          <aside
            id="mobile-drawer"
            className="drawer-slide absolute end-0 top-0 flex h-full w-[min(21rem,88vw)] flex-col border-s border-accent/60 bg-bg shadow-lift"
          >
            <div className="relative overflow-hidden bg-secondary px-6 pb-6 pt-5 text-white">
              <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.18 }} />
              <div className="relative flex items-start justify-between gap-2">
                <div>
                  <Urdu as="p" tight className="text-3xl text-accent">
                    {siteConfig.brandShort.ur}
                  </Urdu>
                  <p className="font-ui mt-1 text-xs uppercase tracking-[0.18em] text-white/75">
                    {siteConfig.brandShort.en} · {siteConfig.brandShort.hi}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 hover:bg-white/10"
                  aria-label={t.nav.closeMenu}
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <div className="border-b border-accent/30 px-4 py-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-muted">
                <Globe className="size-3.5 text-primary" aria-hidden />
                {t.nav.languageLabel}
              </p>
              <LanguageSwitcher compact />
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-4">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                        isActive(link.href)
                          ? "bg-primary/12 text-secondary ring-1 ring-primary/30"
                          : "text-text hover:bg-primary/8"
                      }`}
                    >
                      <span>{t.nav[link.key]}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-accent/30 p-4">
              <Link href="/visit" className="btn btn-primary w-full">
                {t.nav.planVisit}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
