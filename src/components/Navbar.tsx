"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Globe, Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { navLinks, siteConfig } from "@/lib/site";
import { SUPPORTED_LOCALES, type Locale } from "@/types/i18n";

const LOCALE_META: Record<Locale, { short: string; full: string; sub: string }> = {
  en: { short: "EN", full: "English", sub: "English" },
  ur: { short: "اردو", full: "اردو", sub: "Urdu" },
  hi: { short: "हिंदी", full: "हिंदी", sub: "Hindi" },
};

function LanguageDropdown() {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const current = LOCALE_META[locale];

  return (
    <div ref={containerRef} className="relative z-40">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border-0 px-3.5 text-sm font-medium text-secondary transition-all duration-200 touch-manipulation ${open
          ? "bg-primary/15 text-secondary shadow-xs"
          : "bg-primary/[0.08] hover:bg-primary/[0.15]"
          }`}
      >
        <Globe className="size-4 shrink-0 text-primary" aria-hidden />
        <span
          className={
            locale === "ur"
              ? "urdu urdu-tight text-sm !leading-[1.5]"
              : locale === "hi"
                ? "hindi text-sm !leading-[1.4]"
                : "font-ui text-xs font-semibold sm:text-sm"
          }
        >
          <span className="sm:hidden">{current.short}</span>
          <span className="hidden sm:inline">{current.full}</span>
        </span>
        <ChevronDown
          className={`size-3.5 shrink-0 text-primary/80 transition-transform duration-200 ${open ? "rotate-180 text-primary" : ""
            }`}
          aria-hidden
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.nav.languageLabel}
          className="absolute end-0 top-full z-50 mt-2.5 w-44 animate-modal-in overflow-hidden rounded-2xl border border-primary/15 bg-surface p-1.5 shadow-[0_16px_40px_-10px_rgba(11,79,108,0.2)]"
        >
          {SUPPORTED_LOCALES.map((item) => {
            const meta = LOCALE_META[item.code];
            const selected = locale === item.code;
            return (
              <li key={item.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setLocale(item.code);
                    setOpen(false);
                  }}
                  lang={item.code}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-start text-sm transition-colors ${selected
                    ? "bg-primary/12 font-semibold text-secondary"
                    : "text-text hover:bg-primary/[0.06] hover:text-secondary"
                    }`}
                >
                  <span className="flex flex-col">
                    <span
                      className={
                        item.code === "ur"
                          ? "urdu urdu-tight text-base !leading-[1.6]"
                          : item.code === "hi"
                            ? "hindi text-sm !leading-[1.4]"
                            : "font-ui font-medium"
                      }
                    >
                      {meta.full}
                    </span>
                    {item.code !== "en" && (
                      <span className="font-ui text-[0.68rem] text-muted">{meta.sub}</span>
                    )}
                  </span>
                  {selected && <Check className="size-4 shrink-0 text-primary" aria-hidden />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { t, pick } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const mobileDrawer =
    mounted && open
      ? createPortal(
        <div
          className="fixed inset-0 z-[9999] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.openMenu}
        >
          <button
            type="button"
            aria-label={t.nav.closeMenu}
            onClick={() => setOpen(false)}
            className="fixed inset-0 cursor-pointer bg-secondary/40 backdrop-blur-xs"
          />

          <aside
            id="mobile-drawer"
            className="drawer-slide fixed end-0 top-0 z-10 flex h-dvh w-[min(19.5rem,85vw)] flex-col bg-surface shadow-2xl"
          >
            {/* Clean Image-Only Drawer Header */}
            <div className="flex items-center justify-between border-b border-primary/12 px-5 py-3.5">
              <Link href="/" onClick={() => setOpen(false)} aria-label={pick(siteConfig.name)}>
                <Image
                  src="/images/mela-karsal-navbar-logo.png"
                  alt="Mela Karsal Official"
                  width={866}
                  height={582}
                  unoptimized
                  className="h-11 w-auto object-contain"
                />
              </Link>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.nav.closeMenu}
                className="grid size-9 cursor-pointer place-items-center rounded-full bg-primary/[0.08] text-secondary transition hover:bg-primary/15 active:scale-95"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Clean Mobile Nav List */}
            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {navLinks.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${active
                          ? "bg-primary/12 font-semibold text-primary"
                          : "text-secondary hover:bg-primary/[0.06] hover:text-primary"
                          }`}
                      >
                        <span>{t.nav[link.key]}</span>
                        {active && <span className="size-2 rounded-full bg-primary" aria-hidden />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Footer CTA */}
            <div className="border-t border-primary/12 p-4">
              <Link
                href="/visit"
                onClick={() => setOpen(false)}
                className="btn btn-primary w-full !rounded-full !py-3 text-sm"
              >
                {t.nav.planVisit}
              </Link>
            </div>
          </aside>
        </div>,
        document.body,
      )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${scrolled
          ? "border-primary/15 bg-surface/94 shadow-[0_8px_28px_-14px_rgba(11,79,108,0.2)] backdrop-blur-xl"
          : "border-primary/10 bg-surface/85 backdrop-blur-lg"
          }`}
      >
        <div className="container-page flex h-[4.75rem] items-center justify-between gap-4">
          {/* Left: Sharp Official Logo Only (No Text Heading) */}
          <Link
            href="/"
            className="group flex shrink-0 items-center py-1"
            aria-label={pick(siteConfig.name)}
          >
            <Image
              src="/images/mela-karsal-navbar-logo.png"
              alt="Mela Karsal Official"
              width={866}
              height={582}
              priority
              unoptimized
              className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04] sm:h-14"
            />
          </Link>

          {/* Center: Clean Modern Nav Links with Smooth Underline Hover */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 after:absolute after:inset-x-4 after:bottom-0.5 after:h-[2px] after:rounded-full after:bg-primary after:transition-transform after:duration-250 ${active
                    ? "font-semibold text-secondary after:scale-x-100"
                    : "text-secondary/75 hover:bg-primary/[0.07] hover:text-secondary after:origin-center after:scale-x-0 hover:after:scale-x-100"
                    }`}
                >
                  {t.nav[link.key]}
                </Link>
              );
            })}
          </nav>

          {/* Right: Borderless Modern Language Dropdown + CTA + Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2.5">
            <LanguageDropdown />

            <Link
              href="/events"
              className="hidden h-10 items-center justify-center rounded-full bg-secondary px-5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-primary hover:shadow-sm lg:inline-flex"
            >
              {t.nav.viewSchedule}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 bg-primary/[0.08] text-secondary transition hover:bg-primary/[0.16] hover:text-primary active:scale-95 touch-manipulation lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </header>

      {mobileDrawer}
    </>
  );
}
