"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { translations, type TranslationDictionary } from "@/data/translations";
import type { Locale, LocalizedText } from "@/types/i18n";

const STORAGE_KEY = "mela-karsal-locale";
const VALID_LOCALES = new Set<Locale>(["en", "ur", "hi"]);

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  dir: "ltr" | "rtl";
  isUrdu: boolean;
  isHindi: boolean;
  t: TranslationDictionary;
  pick: (text: LocalizedText) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function applyDocumentLocale(locale: Locale) {
  const html = document.documentElement;
  html.lang = locale;
  html.dir = locale === "ur" ? "rtl" : "ltr";
  html.dataset.lang = locale;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Always start in "en" on SSR/initial hydration to avoid hydration mismatch,
  // then restore saved preference from localStorage on mount.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
      if (saved && VALID_LOCALES.has(saved)) {
        setLocaleState(saved);
        applyDocumentLocale(saved);
      } else {
        applyDocumentLocale("en");
      }
    } catch {
      applyDocumentLocale("en");
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    applyDocumentLocale(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, []);

  const pick = useCallback((text: LocalizedText) => text[locale], [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      dir: locale === "ur" ? "rtl" : "ltr",
      isUrdu: locale === "ur",
      isHindi: locale === "hi",
      t: translations[locale],
      pick,
    }),
    [locale, setLocale, pick],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within a LanguageProvider");
  return ctx;
}
