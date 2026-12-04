import type { LocalizedText } from "@/types/i18n";

export const siteConfig = {
  name: {
    en: "Mela Karsal Official",
    ur: "میلہ کرسال آفیشل",
    hi: "मेला करसाल ऑफ़िशियल",
  } satisfies LocalizedText,
  brandShort: {
    en: "Mela Karsal",
    ur: "میلہ کرسال",
    hi: "मेला करसाल",
  } satisfies LocalizedText,
  tagline: {
    en: "Urs · Mehfil-e-Mausiqi · Rural Sports",
    ur: "عرسِ مبارک · محفلِ موسیقی · دیہی کھیل",
    hi: "उर्स · महफ़िल-ए-मौसीक़ी · ग्रामीण खेल",
  } satisfies LocalizedText,
  description:
    "Official trilingual website of Mela Karsal (میلہ کرسال / मेला करसाल) — the annual Urs of Darbar Pir Wilayat Shah, Mehfil-e-Mausiqi classical & folk nights, and traditional rural sports in Karsal, Tehsil Chakwal, Punjab.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  year: 2026,
  location: {
    village: {
      en: "Karsal",
      ur: "کرسال",
      hi: "करसाल",
    } satisfies LocalizedText,
    address: {
      en: "Darbar Pir Wilayat Shah, Karsal, Tehsil & District Chakwal, Punjab, Pakistan",
      ur: "دربار پیر ولایت شاہ، کرسال، تحصیل و ضلع چکوال، پنجاب، پاکستان",
      hi: "दरबार पीर विलायत शाह, करसाल, तहसील व ज़िला चकवाल, पंजाब, पाकिस्तान",
    } satisfies LocalizedText,
    lat: 33.0046,
    lng: 72.5838,
  },
  contact: {
    email: "info@melakarsal.example",
    organizerPhone: "+92 300 0000000",
    securityHelpline: "+92 301 0000000",
    medicalDesk: "+92 302 0000000",
  },
  youtubeUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://www.youtube.com/@MelaKarsalOfficial",
  socials: [
    { label: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
} as const;

export const navLinks = [
  { href: "/", key: "home" },
  { href: "/history", key: "history" },
  { href: "/events", key: "events" },
  { href: "/media", key: "media" },
  { href: "/visit", key: "visit" },
] as const;
