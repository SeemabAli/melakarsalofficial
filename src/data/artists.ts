import type { LocalizedText } from "@/types/i18n";
import type { Video } from "@/types/video";

export type DayId = "day-1" | "day-2" | "day-3";

export interface Artist {
  id: string;
  name: LocalizedText;
  gharana: LocalizedText;
  style: LocalizedText;
  dayId: DayId;
  nightLabel: LocalizedText;
  stageTime: string;
  image: string;
  isHeadline?: boolean;
  /** Featured performance opened in VideoModal on "Watch Performance". */
  video: Video;
}

/**
 * Featured Mehfil-e-Mausiqi artists & ensembles.
 * Drop artist portraits into `public/images/artists/` and replace placeholder video IDs
 * with real YouTube video IDs from the Mela Karsal Official channel.
 */
export const artists: Artist[] = [
  {
    id: "qawwali-ensemble",
    name: {
      en: "Ustad Sher Ali & Mehr Ali Qawwal Tradition",
      ur: "استاد شیر علی و مہر علی قوال روایت",
      hi: "उस्ताद शेर अली व मेहर अली क़व्वाल परंपरा",
    },
    gharana: {
      en: "Faisalabad & Patiala Qawwali Gharana",
      ur: "فیصل آباد و پٹیالہ قوالی گھرانہ",
      hi: "फ़ैसलाबाद व पटियाला क़व्वाली घराना",
    },
    style: {
      en: "Sufi Qawwali & Classical Hamd",
      ur: "صوفی قوالی و کلاسیکی کلام",
      hi: "सूफ़ी क़व्वाली एवं शास्त्रीय कलाम",
    },
    dayId: "day-2",
    nightLabel: {
      en: "Day 2 · Main Urs Night",
      ur: "دوسرا دن · عرس کی مرکزی رات",
      hi: "दिन 2 · मुख्य उर्स रात्रि",
    },
    stageTime: "10:00 PM",
    image: "/images/artists/artist-1.svg",
    isHeadline: true,
    video: {
      id: "placeholder-1",
      title: "Mehfil-e-Mausiqi Grand Qawwali Night — Mela Karsal Official",
      description: "Live Sufi Qawwali session at the Mela Karsal Main Pandal.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-12T19:30:00Z",
      viewCount: 1_420_000,
      durationSeconds: 2940,
      category: "mehfil",
      isFallback: true,
    },
  },
  {
    id: "sufi-kalam-vocalist",
    name: {
      en: "Sufi Kalam Vocalist Ensemble",
      ur: "نمایاں صوفی کلام گلوکار منڈلی",
      hi: "प्रमुख सूफ़ी कलाम गायक मंडली",
    },
    gharana: {
      en: "Chakwal & Potohar Sufi Tradition",
      ur: "چکوال و پوٹھوہار صوفی روایت",
      hi: "चकवाल व पोठोहार सूफ़ी परंपरा",
    },
    style: {
      en: "Punjabi Sufi Kalam & Kafi",
      ur: "پنجابی صوفی کلام و کافی",
      hi: "पंजाबी सूफ़ी कलाम एवं काफ़ी",
    },
    dayId: "day-1",
    nightLabel: {
      en: "Day 1 · Opening Night",
      ur: "پہلا دن · افتتاحی رات",
      hi: "दिन 1 · उद्घाटन रात्रि",
    },
    stageTime: "08:30 PM",
    image: "/images/artists/artist-2.svg",
    isHeadline: true,
    video: {
      id: "placeholder-3",
      title: "Classical Raag & Sufi Kalam — Late Night Mehfil-e-Mausiqi",
      description: "Soulful Punjabi Sufi kalam performed under the stars in Karsal.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-14T22:15:00Z",
      viewCount: 895_000,
      durationSeconds: 2510,
      category: "mehfil",
      isFallback: true,
    },
  },
  {
    id: "classical-raag-maestro",
    name: {
      en: "Classical Khayal & Raag Maestro",
      ur: "کلاسیکی خیال و راگ کے استاد",
      hi: "शास्त्रीय ख़याल एवं राग उस्ताद",
    },
    gharana: {
      en: "Sham Chaurasi Classical Gharana",
      ur: "شام چوراسی کلاسیکی گھرانہ",
      hi: "शाम चौरासी शास्त्रीय घराना",
    },
    style: {
      en: "Classical Raag & Thumri",
      ur: "کلاسیکی راگ اور ٹھمری",
      hi: "शास्त्रीय राग एवं ठुमरी",
    },
    dayId: "day-2",
    nightLabel: {
      en: "Day 2 · Main Urs Night",
      ur: "دوسرا دن · عرس کی مرکزی رات",
      hi: "दिन 2 · मुख्य उर्स रात्रि",
    },
    stageTime: "08:30 PM",
    image: "/images/artists/artist-3.svg",
    isHeadline: true,
    video: {
      id: "placeholder-8",
      title: "Ghazal & Khayal Recital — Mela Karsal Main Pandal",
      description: "Classical raag and khayal recital celebrating northern Punjab's gharanas.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-13T23:00:00Z",
      viewCount: 318_000,
      durationSeconds: 2140,
      category: "mehfil",
      isFallback: true,
    },
  },
  {
    id: "potohari-folk-singer",
    name: {
      en: "Potohari & Dhani Folk Heritage Artists",
      ur: "پوٹھوہاری اور دھنی لوک فنکار",
      hi: "पोठोहारी एवं धनी लोक कलाकार",
    },
    gharana: {
      en: "Dhani Folk & Mahiya Tradition",
      ur: "دھنی لوک و ماہیا روایت",
      hi: "धनी लोक व माहिया परंपरा",
    },
    style: {
      en: "Potohari Folk, Tappay & Dohray",
      ur: "پوٹھوہاری لوک گیت، ٹپے اور دوہڑے",
      hi: "पोठोहारी लोकगीत, टप्पे व दोहरे",
    },
    dayId: "day-1",
    nightLabel: {
      en: "Day 1 · Opening Night",
      ur: "پہلا دن · افتتاحی رات",
      hi: "दिन 1 · उद्घाटन रात्रि",
    },
    stageTime: "10:15 PM",
    image: "/images/artists/artist-4.svg",
    isHeadline: true,
    video: {
      id: "placeholder-6",
      title: "Potohari Folk, Dhol & Algoza Night — Mehfil-e-Mausiqi",
      description: "Traditional Potohari folk songs and instruments from Mela Karsal.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-15T21:00:00Z",
      viewCount: 448_000,
      durationSeconds: 1760,
      category: "mehfil",
      isFallback: true,
    },
  },
  {
    id: "ghazal-vocalist",
    name: {
      en: "Ghazal & Semi-Classical Vocalist",
      ur: "غزل اور نیم کلاسیکی گلوکار",
      hi: "ग़ज़ल एवं उप-शास्त्रीय गायक",
    },
    gharana: {
      en: "Lahore & Kasur Gharana Style",
      ur: "لاہور و قصور گھرانہ انداز",
      hi: "लाहौर व कसूर घराना शैली",
    },
    style: {
      en: "Urdu & Punjabi Ghazal",
      ur: "اردو اور پنجابی غزل",
      hi: "उर्दू एवं पंजाबी ग़ज़ल",
    },
    dayId: "day-3",
    nightLabel: {
      en: "Day 3 · Grand Finale Night",
      ur: "تیسرا دن · اختتامی شب",
      hi: "दिन 3 · भव्य समापन रात्रि",
    },
    stageTime: "08:30 PM",
    image: "/images/artists/artist-5.svg",
    video: {
      id: "placeholder-8",
      title: "Ghazal & Khayal Recital — Mela Karsal Main Pandal",
      description: "Intimate ghazal session at Mela Karsal.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-13T23:00:00Z",
      viewCount: 318_000,
      durationSeconds: 2140,
      category: "mehfil",
      isFallback: true,
    },
  },
  {
    id: "dhol-algoza-finale",
    name: {
      en: "Master Dhol, Algoza & Sufi Dhamal Troupe",
      ur: "ماسٹر ڈھول، الغوزہ اور صوفی دھمال",
      hi: "मास्टर ढोल, अलगोज़ा एवं सूफ़ी धमाल दल",
    },
    gharana: {
      en: "Punjab Folk Percussion Tradition",
      ur: "پنجاب لوک ساز روایت",
      hi: "पंजाब लोक वाद्य परंपरा",
    },
    style: {
      en: "Dhol, Algoza & Finale Ensemble",
      ur: "ڈھول، الغوزہ اور اختتامی محفل",
      hi: "ढोल, अलगोज़ा एवं समापन प्रस्तुति",
    },
    dayId: "day-3",
    nightLabel: {
      en: "Day 3 · Grand Finale Night",
      ur: "تیسرا دن · اختتامی شب",
      hi: "दिन 3 · भव्य समापन रात्रि",
    },
    stageTime: "10:30 PM",
    image: "/images/artists/artist-6.svg",
    video: {
      id: "placeholder-10",
      title: "Sufi Dhamal & Finale Mehfil — Closing Night Mela Karsal",
      description: "Closing night performance with dhol, algoza and folk ensemble.",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      publishedAt: "2026-01-20T20:45:00Z",
      viewCount: 229_000,
      durationSeconds: 1490,
      category: "mehfil",
      isFallback: true,
    },
  },
];
