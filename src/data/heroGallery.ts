import type { LocalizedText } from "@/types/i18n";

export interface HeroSlide {
  id: string;
  src: string;
  /** Use "top" for portraits so faces are never cropped, "center" for emblems/landscapes. */
  position?: "top" | "center";
  /** Use "contain" for square crests so edges are never clipped. */
  fit?: "cover" | "contain";
  tag: LocalizedText;
  caption: LocalizedText;
}

/**
 * Hero sliding gallery photos.
 * Drop additional festival photos into `public/images/hero/` and add entries here.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "mela-moment-1",
    src: "/images/hero/mela-1.jpg",
    position: "top",
    fit: "cover",
    tag: {
      en: "Mela Karsal · 2026",
      ur: "میلہ کرسال · 2026",
      hi: "मेला करसाल · 2026",
    },
    caption: {
      en: "Tradition, Grace & Warm Hospitality at Karsal Sharif",
      ur: "کرسال شریف کی روایت، وقار اور والہانہ مہمان نوازی",
      hi: "करसाल शरीफ़ की परंपरा, गरिमा और आत्मीय आतिथ्य",
    },
  },
  {
    id: "mela-moment-2",
    src: "/images/hero/mela-2.jpg",
    position: "top",
    fit: "cover",
    tag: {
      en: "Darbar Pir Wilayat Shah",
      ur: "دربار پیر ولایت شاہ",
      hi: "दरबार पीर विलायत शाह",
    },
    caption: {
      en: "Moments of Devotion & Heritage from the Annual Gathering",
      ur: "سالانہ عرس اور ثقافتی اجتماع کے یادگار لمحات",
      hi: "वार्षिक उर्स एवं सांस्कृतिक समागम के यादगार क्षण",
    },
  },
  {
    id: "mela-official-crest",
    src: "/images/mela-karsal-logo.jpg",
    position: "center",
    fit: "cover",
    tag: {
      en: "Official Emblem · 2026",
      ur: "آفیشل نشان · 2026",
      hi: "आधिकारिक प्रतीक · 2026",
    },
    caption: {
      en: "Mela Karsal Official — Urs, Mehfil-e-Mausiqi & Rural Sports",
      ur: "میلہ کرسال آفیشل — عرسِ مبارک، محفلِ موسیقی اور دیہی کھیل",
      hi: "मेला करसाल ऑफ़िशियल — उर्स, महफ़िल-ए-मौसीक़ी एवं ग्रामीण खेल",
    },
  },
];
