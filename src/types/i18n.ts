export type Locale = "en" | "ur" | "hi";

export type LocalizedText = Record<Locale, string>;

export const SUPPORTED_LOCALES: { code: Locale; label: string; nativeLabel: string; dir: "ltr" | "rtl" }[] = [
  { code: "en", label: "EN", nativeLabel: "English", dir: "ltr" },
  { code: "ur", label: "اردو", nativeLabel: "اردو", dir: "rtl" },
  { code: "hi", label: "हिंदी", nativeLabel: "हिंदी", dir: "ltr" },
];
