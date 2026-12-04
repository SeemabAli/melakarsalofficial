import type { LocalizedText } from "@/types/i18n";

export type PosterCategory = "poster" | "wallpaper";

export interface PosterItem {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  category: PosterCategory;
  dimensions: string;
  aspect: "portrait" | "square" | "tall" | "wide";
  image: string;
  fileName: string;
}

/**
 * Official Mela Karsal posters & wallpapers.
 * Drop real HD JPG/PNG posters into `public/images/posters/` and list them here.
 */
export const posters: PosterItem[] = [
  {
    id: "official-2026-poster",
    title: {
      en: "Mela Karsal 2026 — Official Announcement Poster",
      ur: "میلہ کرسال 2026 — آفیشل اعلانیہ پوسٹر",
      hi: "मेला करसाल 2026 — आधिकारिक घोषणा पोस्टर",
    },
    description: {
      en: "Complete 3-day festival poster featuring Darbar Pir Wilayat Shah Urs, Mehfil-e-Mausiqi, and Chakwal route details.",
      ur: "دربار پیر ولایت شاہ کے عرس، محفلِ موسیقی اور کرسال چکوال کے راستے کی تفصیلات پر مشتمل مکمل پوسٹر۔",
      hi: "दरबार पीर विलायत शाह उर्स, महफ़िल-ए-मौसीक़ी और चकवाल मार्ग विवरण सहित संपूर्ण पोस्टर।",
    },
    category: "poster",
    dimensions: "1080 × 1350",
    aspect: "portrait",
    image: "/images/posters/mela-karsal-2026-official-poster.svg",
    fileName: "mela-karsal-2026-official-poster.svg",
  },
  {
    id: "urs-whatsapp-status",
    title: {
      en: "Urs Pir Wilayat Shah — WhatsApp Status Wallpaper",
      ur: "عرس پیر ولایت شاہ — واٹس ایپ اسٹیٹس وال پیپر",
      hi: "उर्स पीर विलायत शाह — व्हाट्सऐप स्टेटस वॉलपेपर",
    },
    description: {
      en: "Vertical 9:16 mobile wallpaper crafted for WhatsApp Status, Instagram Stories, and phone lock screens.",
      ur: "واٹس ایپ اسٹیٹس، انسٹاگرام اسٹوری اور موبائل اسکرین کے لیے تیار کردہ خصوصی ورٹیکل وال پیپر۔",
      hi: "व्हाट्सऐप स्टेटस, इंस्टाग्राम स्टोरी और मोबाइल स्क्रीन के लिए विशेष 9:16 वर्टिकल वॉलपेपर।",
    },
    category: "wallpaper",
    dimensions: "1080 × 1920",
    aspect: "tall",
    image: "/images/posters/urs-pir-wilayat-shah-status.svg",
    fileName: "urs-pir-wilayat-shah-status.svg",
  },
  {
    id: "mehfil-night-poster",
    title: {
      en: "Mehfil-e-Mausiqi — Sufi & Classical Nights Poster",
      ur: "محفلِ موسیقی — صوفی و کلاسیکی شب پوسٹر",
      hi: "महफ़िल-ए-मौसीक़ी — सूफ़ी व शास्त्रीय रात्रि पोस्टर",
    },
    description: {
      en: "Shareable event artwork announcing the three nights of Qawwali, classical raag, and folk performances.",
      ur: "تین راتوں پر مشتمل قوالی، کلاسیکی راگ اور لوک موسیقی کی محفلوں کا خصوصی پوسٹر۔",
      hi: "तीन रातों की क़व्वाली, शास्त्रीय राग और लोक संगीत प्रस्तुतियों का आकर्षक पोस्टर।",
    },
    category: "poster",
    dimensions: "1080 × 1350",
    aspect: "portrait",
    image: "/images/posters/mehfil-e-mausiqi-night-poster.svg",
    fileName: "mehfil-e-mausiqi-night-poster.svg",
  },
  {
    id: "kabaddi-neza-bazi-poster",
    title: {
      en: "Kabaddi & Neza Bazi Sports Arena Poster",
      ur: "کبڈی اور نیزہ بازی اسپورٹس پوسٹر",
      hi: "कबड्डी एवं नेज़ा बाज़ी खेल पोस्टर",
    },
    description: {
      en: "Square social-media poster celebrating Mela Karsal's Kabaddi championship, tent pegging, and horse shows.",
      ur: "میلہ کرسال کے کبڈی ٹورنامنٹ، نیزہ بازی اور گھڑ سواری کے مقابلوں کا سوشل میڈیا پوسٹر۔",
      hi: "मेला करसाल कबड्डी चैंपियनशिप, नेज़ा बाज़ी और अश्व प्रदर्शनी का सोशल मीडिया पोस्टर।",
    },
    category: "poster",
    dimensions: "1080 × 1080",
    aspect: "square",
    image: "/images/posters/kabaddi-neza-bazi-poster.svg",
    fileName: "kabaddi-neza-bazi-poster.svg",
  },
  {
    id: "official-calligraphy-banner",
    title: {
      en: "Mela Karsal 2026 — Official Calligraphy Cover Banner",
      ur: "میلہ کرسال 2026 — آفیشل خطاطی کور بینر",
      hi: "मेला करसाल 2026 — आधिकारिक कैलीग्राफी कवर बैनर",
    },
    description: {
      en: "Wide cover image ideal for Facebook cover photos, YouTube channel art, and desktop wallpapers.",
      ur: "فیس بک کور فوٹو، یوٹیوب بینر اور ڈیسک ٹاپ وال پیپر کے لیے آفیشل خطاطی بینر۔",
      hi: "फ़ेसबुक कवर फ़ोटो, यूट्यूब चैनल बैनर और डेस्कटॉप वॉलपेपर के लिए आधिकारिक कैलीग्राफी बैनर।",
    },
    category: "wallpaper",
    dimensions: "1024 × 169",
    aspect: "wide",
    image: "/images/posters/mela-karsal-2026-banner-wallpaper.jpg",
    fileName: "mela-karsal-2026-banner-wallpaper.jpg",
  },
];
