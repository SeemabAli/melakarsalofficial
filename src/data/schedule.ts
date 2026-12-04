import type { LocalizedText } from "@/types/i18n";
import type { DayId } from "@/data/artists";

export interface ScheduleItem {
  id: string;
  time: string;
  title: LocalizedText;
  description: LocalizedText;
  venue: LocalizedText;
}

export interface FestivalDay {
  id: DayId;
  label: LocalizedText;
  dateLabel: LocalizedText;
  theme: LocalizedText;
  urs: ScheduleItem[];
  music: ScheduleItem[];
  sports: ScheduleItem[];
}

export const festivalDays: FestivalDay[] = [
  {
    id: "day-1",
    label: { en: "Day 1", ur: "پہلا دن", hi: "दिन 1" },
    dateLabel: {
      en: "Day 1 · Opening of Annual Urs 2026",
      ur: "پہلا دن · سالانہ عرسِ مبارک 2026 کا آغاز",
      hi: "दिन 1 · वार्षिक उर्स 2026 का शुभारंभ",
    },
    theme: {
      en: "Opening Rituals & Welcome",
      ur: "افتتاحی رسومات اور خوش آمدید",
      hi: "उद्घाटन अनुष्ठान एवं स्वागत",
    },
    urs: [
      {
        id: "d1-flag",
        time: "09:00 AM",
        title: {
          en: "Flag Hoisting & Opening Dua",
          ur: "پرچم کشائی اور افتتاحی دعا",
          hi: "ध्वजारोहण एवं उद्घाटन दुआ",
        },
        description: {
          en: "Ceremonial flag hoisting led by the Sajjada Nasheen with collective prayers for peace, harmony, and prosperity.",
          ur: "سجادہ نشین کی سرپرستی میں پرچم کشائی اور امن، بھائی چارے اور خوشحالی کے لیے اجتماعی دعا۔",
          hi: "सज्जादा नशीन के नेतृत्व में ध्वजारोहण तथा शांति, सद्भाव और समृद्धि के लिए सामूहिक दुआ।",
        },
        venue: {
          en: "Darbar Pir Wilayat Shah",
          ur: "دربار پیر ولایت شاہ",
          hi: "दरबार पीर विलायत शाह",
        },
      },
      {
        id: "d1-quran",
        time: "01:30 PM",
        title: {
          en: "Quran Khwani & Mehfil-e-Naat",
          ur: "قرآن خوانی اور محفلِ نعت",
          hi: "क़ुरआन ख़्वानी एवं महफ़िल-ए-नात",
        },
        description: {
          en: "Recitation of the Holy Quran and soulful Naat recitals in the main Darbar courtyard.",
          ur: "دربار کے مرکزی صحن میں تلاوتِ قرآن پاک اور نعت خوانی کی روح پرور محفل۔",
          hi: "मुख्य दरबार प्रांगण में पवित्र क़ुरआन पाठ और भावपूर्ण नात गायन।",
        },
        venue: {
          en: "Darbar Courtyard",
          ur: "صحنِ دربار",
          hi: "दरबार प्रांगण",
        },
      },
      {
        id: "d1-langar",
        time: "All Day",
        title: {
          en: "Continuous Community Langar",
          ur: "لنگرِ عام کا آغاز",
          hi: "निरंतर सामुदायिक लंगर",
        },
        description: {
          en: "Free hot meals served continuously to every pilgrim and guest at Langar Khana.",
          ur: "لنگر خانہ میں ہر زائر اور مہمان کے لیے دن رات مفت گرم کھانے کا اہتمام۔",
          hi: "लंगर खाना में प्रत्येक श्रद्धालु और अतिथि के लिए दिन-रात निःशुल्क गर्म भोजन।",
        },
        venue: {
          en: "Langar Khana",
          ur: "لنگر خانہ",
          hi: "लंगर खाना",
        },
      },
    ],
    music: [
      {
        id: "d1-sufi",
        time: "08:30 PM",
        title: {
          en: "Opening Sufi Kalam Night",
          ur: "افتتاحی صوفی کلام شب",
          hi: "उद्घाटन सूफ़ी कलाम रात्रि",
        },
        description: {
          en: "Devotional Punjabi Sufi poetry and Kafi recitals setting the musical mood in the Main Pandal.",
          ur: "مرکزی پنڈال میں بزرگانِ پنجاب کے صوفیانہ کلام اور کافیوں کی سحر انگیز پیشکش۔",
          hi: "मुख्य पंडाल में पंजाबी सूफ़ी काव्य और काफ़ी गायन की भावपूर्ण प्रस्तुति।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
      {
        id: "d1-folk",
        time: "10:15 PM",
        title: {
          en: "Potohari & Dhani Folk Session",
          ur: "پوٹھوہاری اور دھنی لوک موسیقی",
          hi: "पोठोहारी एवं धनी लोक संगीत सत्र",
        },
        description: {
          en: "Traditional Dhani melodies, tappay, and algoza-dhol folk performances.",
          ur: "دھنی اور پوٹھوہار کے روایتی لوک گیت، ٹپے، دوہڑے اور الغوزہ کی دھنیں۔",
          hi: "धनी और पोठोहार के पारंपरिक लोकगीत, टप्पे, दोहरे और अलगोज़ा प्रस्तुति।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
    ],
    sports: [
      {
        id: "d1-kabaddi",
        time: "03:00 PM",
        title: {
          en: "Circle Kabaddi — Opening Qualifiers",
          ur: "سرکل کبڈی — ابتدائی مقابلے",
          hi: "सर्कल कबड्डी — प्रारंभिक मुक़ाबले",
        },
        description: {
          en: "Village teams from Tehsil Chakwal and neighboring districts compete in opening knockout matches.",
          ur: "تحصیل چکوال اور ملحقہ اضلاع کی ٹیموں کے درمیان کبڈی کے ابتدائی مقابلے۔",
          hi: "तहसील चकवाल और आसपास के ज़िलों की टीमों के बीच रोमांचक प्रारंभिक मुक़ाबले।",
        },
        venue: {
          en: "Kabaddi & Neza Bazi Sports Arena",
          ur: "کبڈی و نیزہ بازی اسپورٹس ایرینا",
          hi: "कबड्डी व नेज़ा बाज़ी खेल अखाड़ा",
        },
      },
      {
        id: "d1-livestock",
        time: "04:45 PM",
        title: {
          en: "Dhani Horse & Livestock Parade",
          ur: "دھنی گھوڑوں اور مویشیوں کی نمائش",
          hi: "धनी अश्व एवं पशु प्रदर्शनी परेड",
        },
        description: {
          en: "Showcase of prized Dhani cattle and decorated horses celebrating northern Punjab's rural pride.",
          ur: "اعلیٰ نسل کے دھنی مویشیوں اور سجے ہوئے گھوڑوں کی روایتی نمائش۔",
          hi: "उच्च नस्ल के धनी पशुओं और सजे हुए घोड़ों की पारंपरिक ग्रामीण प्रदर्शनी।",
        },
        venue: {
          en: "Sports Arena Track",
          ur: "اسپورٹس ایرینا ٹریک",
          hi: "खेल मैदान ट्रैक",
        },
      },
    ],
  },
  {
    id: "day-2",
    label: { en: "Day 2", ur: "دوسرا دن", hi: "दिन 2" },
    dateLabel: {
      en: "Day 2 · Principal Urs Day",
      ur: "دوسرا دن · عرس کا مرکزی دن",
      hi: "दिन 2 · मुख्य उर्स दिवस",
    },
    theme: {
      en: "Chadar Poshi, Grand Qawwali & Neza Bazi",
      ur: "چادر پوشی، عظیم الشان قوالی اور نیزہ بازی",
      hi: "चादर पोशी, भव्य क़व्वाली एवं नेज़ा बाज़ी",
    },
    urs: [
      {
        id: "d2-ghusl",
        time: "10:00 AM",
        title: {
          en: "Ceremonial Ghusl with Rose Water",
          ur: "عرقِ گلاب سے رسمِ غسل",
          hi: "गुलाब जल से पारंपरिक ग़ुस्ल",
        },
        description: {
          en: "Traditional Ghusl ceremony of the shrine performed in reverence by the Sajjada Nasheen and elders.",
          ur: "سجادہ نشین اور عمائدین کی موجودگی میں دربار کی روایتی رسمِ غسل۔",
          hi: "सज्जादा नशीन और बुजुर्गों की उपस्थिति में दरबार का पारंपरिक ग़ुस्ल अनुष्ठान।",
        },
        venue: {
          en: "Darbar Pir Wilayat Shah",
          ur: "دربار پیر ولایت شاہ",
          hi: "दरबार पीर विलायत शाह",
        },
      },
      {
        id: "d2-chadar",
        time: "02:00 PM",
        title: {
          en: "Grand Chadar Poshi Procession",
          ur: "چادر پوشی کا عظیم جلوس",
          hi: "भव्य चादर पोशी जुलूस",
        },
        description: {
          en: "Embroidered chadars arrive from surrounding villages accompanied by dhol rhythms, rose petals, and devotional chants.",
          ur: "قریبی بستیوں سے زائرین ڈھول کی تھاپ اور پھولوں کی پتیوں کے ساتھ چادریں لے کر دربار حاضر ہوتے ہیں۔",
          hi: "आसपास के गाँवों से श्रद्धालु ढोल और फूलों की वर्षा के साथ कढ़ाईदार चादरें लेकर दरबार पहुँचते हैं।",
        },
        venue: {
          en: "Main Approach Road to Darbar",
          ur: "مرکزی شاہراہ تا دربار",
          hi: "मुख्य मार्ग से दरबार तक",
        },
      },
      {
        id: "d2-sama",
        time: "05:30 PM",
        title: {
          en: "Mehfil-e-Sama & Collective Dua",
          ur: "محفلِ سماع اور مرکزی دعا",
          hi: "महफ़िल-ए-समा एवं सामूहिक दुआ",
        },
        description: {
          en: "Spiritual sama gathering followed by the central Urs Dua and distribution of special Langar.",
          ur: "روحانی محفلِ سماع اور اس کے بعد عرس کی مرکزی اجتماعی دعا اور خصوصی لنگر۔",
          hi: "आध्यात्मिक समा सभा के पश्चात मुख्य उर्स दुआ और विशेष लंगर वितरण।",
        },
        venue: {
          en: "Darbar Courtyard",
          ur: "صحنِ دربار",
          hi: "दरबार प्रांगण",
        },
      },
    ],
    music: [
      {
        id: "d2-raag",
        time: "08:30 PM",
        title: {
          en: "Classical Raag & Khayal Recital",
          ur: "کلاسیکی راگ اور خیال گائیکی",
          hi: "शास्त्रीय राग एवं ख़याल प्रस्तुति",
        },
        description: {
          en: "Evening classical raga performance honoring Punjab's storied Sham Chaurasi and Patiala gharanas.",
          ur: "شام چوراسی اور پٹیالہ گھرانوں کی کلاسیکی راگ داری کی یادگار نشست۔",
          hi: "पंजाब के प्रतिष्ठित शाम चौरासी व पटियाला घरानों को समर्पित शास्त्रीय राग सभा।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
      {
        id: "d2-qawwali",
        time: "10:00 PM",
        title: {
          en: "Grand Sufi Qawwali Night",
          ur: "عظیم الشان صوفی قوالی نائٹ",
          hi: "भव्य सूफ़ी क़व्वाली रात्रि",
        },
        description: {
          en: "Headline Qawwali ensemble performing iconic Sufi kalam late into the night.",
          ur: "نامور قوال پارٹی کی جانب سے رات گئے تک معروف صوفیانہ کلام اور قوالی۔",
          hi: "शीर्ष क़व्वाली दल द्वारा देर रात तक प्रसिद्ध सूफ़ी कलाम की प्रस्तुति।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
    ],
    sports: [
      {
        id: "d2-nezabazi",
        time: "11:00 AM",
        title: {
          en: "Neza Bazi (Tent Pegging) Heats",
          ur: "نیزہ بازی کے مقابلے",
          hi: "नेज़ा बाज़ी (टेंट पेगिंग) राउंड",
        },
        description: {
          en: "Master riders gallop at full speed to lift wooden pegs on the tip of their lances.",
          ur: "ماہر شہسوار تیز رفتار گھوڑوں پر نیزے کی نوک سے کلے نکالنے کا شاندار مظاہرہ کرتے ہیں۔",
          hi: "कुशल घुड़सवार तेज़ गति से दौड़ते घोड़ों पर भाले की नोक से निशाना साधते हैं।",
        },
        venue: {
          en: "Kabaddi & Neza Bazi Sports Arena",
          ur: "کبڈی و نیزہ بازی اسپورٹس ایرینا",
          hi: "कबड्डी व नेज़ा बाज़ी खेल अखाड़ा",
        },
      },
      {
        id: "d2-kabaddi-sf",
        time: "03:30 PM",
        title: {
          en: "Circle Kabaddi — Semi-Finals",
          ur: "سرکل کبڈی — سیمی فائنل",
          hi: "सर्कल कबड्डी — सेमी-फ़ाइनल",
        },
        description: {
          en: "Top four regional squads clash for a coveted spot in the championship final.",
          ur: "چار مضبوط ترین ٹیموں کے درمیان فائنل میں رسائی کے لیے سنسنی خیز مقابلے۔",
          hi: "चैंपियनशिप फ़ाइनल में स्थान बनाने के लिए शीर्ष चार टीमों के बीच कड़ा मुक़ाबला।",
        },
        venue: {
          en: "Kabaddi & Neza Bazi Sports Arena",
          ur: "کبڈی و نیزہ بازی اسپورٹس ایرینا",
          hi: "कबड्डी व नेज़ा बाज़ी खेल अखाड़ा",
        },
      },
    ],
  },
  {
    id: "day-3",
    label: { en: "Day 3", ur: "تیسرا دن", hi: "दिन 3" },
    dateLabel: {
      en: "Day 3 · Championship Finals & Concluding Dua",
      ur: "تیسرا دن · فائنل مقابلے اور اختتامی دعا",
      hi: "दिन 3 · फ़ाइनल मुक़ाबले एवं समापन दुआ",
    },
    theme: {
      en: "Concluding Dua, Finals & Grand Finale Night",
      ur: "ختمِ قرآن، فائنل مقابلے اور اختتامی محفل",
      hi: "ख़त्म-ए-क़ुरआन, फ़ाइनल एवं भव्य समापन",
    },
    urs: [
      {
        id: "d3-khatm",
        time: "10:30 AM",
        title: {
          en: "Khatm-e-Quran & Naat Recitation",
          ur: "ختمِ قرآن اور محفلِ نعت",
          hi: "ख़त्म-ए-क़ुरआन एवं नात सभा",
        },
        description: {
          en: "Concluding recitation of the Holy Quran joined by scholars, elders, and devotees.",
          ur: "علمائے کرام، عمائدین اور زائرین کی شرکت سے اختتامی ختمِ قرآن۔",
          hi: "विद्वानों, बुजुर्गों और श्रद्धालुओं की उपस्थिति में समापन क़ुरआन पाठ।",
        },
        venue: {
          en: "Darbar Pir Wilayat Shah",
          ur: "دربار پیر ولایت شاہ",
          hi: "दरबार पीर विलायत शाह",
        },
      },
      {
        id: "d3-dua",
        time: "01:00 PM",
        title: {
          en: "Concluding Urs Dua & Grand Langar",
          ur: "اختتامی اجتماعی دعا اور عظیم لنگر",
          hi: "समापन उर्स दुआ एवं महा-लंगर",
        },
        description: {
          en: "Final collective Dua by the Sajjada Nasheen followed by communal farewell Langar.",
          ur: "سجادہ نشین کی اختتامی دعا اور تمام مہمانوں کے لیے خصوصی الوداعی لنگر۔",
          hi: "सज्जादा नशीन द्वारा अंतिम सामूहिक दुआ और सभी अतिथियों के लिए समापन लंगर।",
        },
        venue: {
          en: "Darbar & Langar Khana",
          ur: "دربار اور لنگر خانہ",
          hi: "दरबार एवं लंगर खाना",
        },
      },
    ],
    music: [
      {
        id: "d3-ghazal",
        time: "08:30 PM",
        title: {
          en: "Ghazal & Semi-Classical Evening",
          ur: "غزل اور نیم کلاسیکی شام",
          hi: "ग़ज़ल एवं उप-शास्त्रीय संध्या",
        },
        description: {
          en: "Poetic Urdu and Punjabi ghazals accompanied by harmonium, tabla, and sarangi.",
          ur: "ہارمونیم، طبلہ اور سارنگی کے ساتھ اردو اور پنجابی غزلوں کی خوبصورت محفل۔",
          hi: "हारमोनियम, तबला और सारंगी की संगत में उर्दू व पंजाबी ग़ज़लों की प्रस्तुति।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
      {
        id: "d3-finale",
        time: "10:30 PM",
        title: {
          en: "Grand Finale: Dhol, Algoza & Sufi Ensemble",
          ur: "اختتامی محفل: ڈھول، الغوزہ اور صوفی دھمال",
          hi: "भव्य समापन: ढोल, अलगोज़ा एवं सूफ़ी प्रस्तुति",
        },
        description: {
          en: "Festive closing night bringing together folk percussionists and guest vocalists.",
          ur: "لوک سازندوں اور مہمان فنکاروں کے ساتھ میلہ کرسال کی یادگار اختتامی شب۔",
          hi: "लोक वादकों और अतिथि गायकों के साथ मेला करसाल की यादगार समापन रात्रि।",
        },
        venue: {
          en: "Mehfil-e-Mausiqi Main Pandal",
          ur: "محفلِ موسیقی مرکزی پنڈال",
          hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
        },
      },
    ],
    sports: [
      {
        id: "d3-neza-final",
        time: "12:00 PM",
        title: {
          en: "Neza Bazi Championship Final & Horse Dance",
          ur: "نیزہ بازی فائنل اور گھوڑوں کا رقص",
          hi: "नेज़ा बाज़ी फ़ाइनल एवं अश्व नृत्य",
        },
        description: {
          en: "Finals of individual and four-rider tent pegging followed by traditional dancing horses.",
          ur: "انفرادی و ٹیم نیزہ بازی کے فائنل اور روایتی تربیت یافتہ گھوڑوں کا دلکش رقص۔",
          hi: "व्यक्तिगत और टीम नेज़ा बाज़ी फ़ाइनल के बाद पारंपरिक अश्व नृत्य प्रदर्शन।",
        },
        venue: {
          en: "Kabaddi & Neza Bazi Sports Arena",
          ur: "کبڈی و نیزہ بازی اسپورٹس ایرینا",
          hi: "कबड्डी व नेज़ा बाज़ी खेल अखाड़ा",
        },
      },
      {
        id: "d3-kabaddi-final",
        time: "04:00 PM",
        title: {
          en: "Mela Karsal Kabaddi Final & Trophy Ceremony",
          ur: "میلہ کرسال کبڈی فائنل اور تقسیمِ انعامات",
          hi: "मेला करसाल कबड्डी फ़ाइनल एवं पुरस्कार वितरण",
        },
        description: {
          en: "The championship Kabaddi showdown followed by trophy presentation by community elders.",
          ur: "کبڈی چیمپئن شپ کا عظیم فائنل اور عمائدین کے ہاتھوں ٹرافی و انعامات کی تقسیم۔",
          hi: "चैंपियनशिप कबड्डी फ़ाइनल के पश्चात स्थानीय बुजुर्गों द्वारा ट्रॉफ़ी व पुरस्कार वितरण।",
        },
        venue: {
          en: "Kabaddi & Neza Bazi Sports Arena",
          ur: "کبڈی و نیزہ بازی اسپورٹس ایرینا",
          hi: "कबड्डी व नेज़ा बाज़ी खेल अखाड़ा",
        },
      },
    ],
  },
];
