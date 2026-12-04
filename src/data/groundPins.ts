import type { LocalizedText } from "@/types/i18n";

export type GroundPinIcon = "darbar" | "langar" | "pandal" | "arena" | "family" | "parking";

export interface GroundPin {
  id: string;
  number: number;
  icon: GroundPinIcon;
  color: string;
  /** SVG coordinates inside the 1000 x 640 venue map viewBox */
  x: number;
  y: number;
  name: LocalizedText;
  shortLabel: LocalizedText;
  description: LocalizedText;
  timings: LocalizedText;
  facilities: Record<"en" | "ur" | "hi", string[]>;
}

export const groundPins: GroundPin[] = [
  {
    id: "darbar",
    number: 1,
    icon: "darbar",
    color: "#0B4F6C",
    x: 290,
    y: 195,
    name: {
      en: "Darbar Pir Wilayat Shah (Shrine)",
      ur: "دربار پیر ولایت شاہ (مزارِ مبارک)",
      hi: "दरबार पीर विलायत शाह (पावन स्थल)",
    },
    shortLabel: {
      en: "Darbar Shrine",
      ur: "دربار شریف",
      hi: "दरबार शरीफ़",
    },
    description: {
      en: "The sacred center of Mela Karsal hosting flag hoisting, Quran Khwani, Ghusl, Chadar Poshi processions, and collective Urs prayers.",
      ur: "میلہ کرسال کا روحانی مرکز جہاں پرچم کشائی، قرآن خوانی، رسمِ غسل، چادر پوشی اور اجتماعی دعا کا انعقاد ہوتا ہے۔",
      hi: "मेला करसाल का आध्यात्मिक केंद्र जहाँ ध्वजारोहण, क़ुरआन ख़्वानी, ग़ुस्ल, चादर पोशी और सामूहिक दुआ होती है।",
    },
    timings: {
      en: "Open 24 Hours · Main Rites 09:00 AM – 06:00 PM",
      ur: "24 گھنٹے کھلا · مرکزی رسومات صبح 9 تا شام 6 بجے",
      hi: "24 घंटे खुला · मुख्य अनुष्ठान सुबह 9 – शाम 6 बजे",
    },
    facilities: {
      en: ["Ablution (Wudu) area", "Shoe deposit counters", "Separate entry lanes", "Volunteer guides"],
      ur: ["وضو خانہ", "جوتا گھر کاؤنٹر", "علیحدہ داخلی راستے", "رضاکار رہنمائی"],
      hi: ["वज़ू व्यवस्था", "जूता घर काउंटर", "पृथक प्रवेश मार्ग", "स्वयंसेवक मार्गदर्शन"],
    },
  },
  {
    id: "langar",
    number: 2,
    icon: "langar",
    color: "#00A693",
    x: 195,
    y: 350,
    name: {
      en: "Langar Khana (Community Dining)",
      ur: "لنگر خانہ (اجتماعی طعام)",
      hi: "लंगर खाना (सामुदायिक भोजन)",
    },
    shortLabel: {
      en: "Langar Khana",
      ur: "لنگر خانہ",
      hi: "लंगर खाना",
    },
    description: {
      en: "Shaded open-air dining halls and cauldrons serving freshly prepared free meals and drinking water to all visitors throughout the Urs.",
      ur: "سایہ دار ہال اور دیگیں جہاں عرس کے تمام ایام میں ہر زائر کو مفت تازہ کھانا اور ٹھنڈا پانی پیش کیا جاتا ہے۔",
      hi: "छायादार भोजन क्षेत्र जहाँ पूरे उर्स के दौरान सभी श्रद्धालुओं को निःशुल्क ताज़ा भोजन व पेयजल परोसा जाता है।",
    },
    timings: {
      en: "Continuous Service · 07:00 AM – 11:30 PM",
      ur: "مسلسل خدمت · صبح 7 تا رات 11:30 بجے",
      hi: "निरंतर सेवा · सुबह 7:00 – रात 11:30 बजे",
    },
    facilities: {
      en: ["Free hot meals", "Filtered drinking water", "Hand-wash stations", "Dedicated family serving line"],
      ur: ["مفت گرم کھانا", "صاف پینے کا پانی", "ہاتھ دھونے کا انتظام", "خواتین و فیملی کے لیے علیحدہ قطار"],
      hi: ["निःशुल्क गर्म भोजन", "शुद्ध पेयजल", "हाथ धोने की व्यवस्था", "परिवारों हेतु पृथक पंक्ति"],
    },
  },
  {
    id: "pandal",
    number: 3,
    icon: "pandal",
    color: "#C5A059",
    x: 560,
    y: 225,
    name: {
      en: "Mehfil-e-Mausiqi Main Pandal",
      ur: "محفلِ موسیقی مرکزی پنڈال",
      hi: "महफ़िल-ए-मौसीक़ी मुख्य पंडाल",
    },
    shortLabel: {
      en: "Main Pandal",
      ur: "مرکزی پنڈال",
      hi: "मुख्य पंडाल",
    },
    description: {
      en: "Illuminated grand pavilion with professional sound and traditional floor seating for Sufi kalam, classical raag, Qawwali, and folk music nights.",
      ur: "شاندار روشنیوں اور معیاری ساؤنڈ سسٹم سے آراستہ مرکزی پنڈال جہاں صوفی کلام، قوالی اور کلاسیکی موسیقی کی محفلیں سجتی ہیں۔",
      hi: "रोशनी और उत्कृष्ट ध्वनि व्यवस्था से सुसज्जित भव्य पंडाल जहाँ सूफ़ी कलाम, क़व्वाली और शास्त्रीय संगीत की सभाएँ होती हैं।",
    },
    timings: {
      en: "Nightly · 08:00 PM – 02:00 AM",
      ur: "ہر شب · رات 8 تا 2 بجے",
      hi: "प्रति रात्रि · रात 8:00 – 2:00 बजे",
    },
    facilities: {
      en: ["Carpeted seating & chairs", "Live YouTube broadcast camera rig", "LED viewing screens", "Tea & refreshment stalls nearby"],
      ur: ["قالین اور کرسیوں کی نشستیں", "یوٹیوب لائیو نشریات", "بڑی ایل ای ڈی اسکرینز", "قریب چائے و مشروبات کے اسٹال"],
      hi: ["कालीन व कुर्सी बैठक", "यूट्यूब लाइव प्रसारण", "बड़ी एलईडी स्क्रीन", "चाय व जलपान स्टॉल"],
    },
  },
  {
    id: "arena",
    number: 4,
    icon: "arena",
    color: "#D97706",
    x: 775,
    y: 355,
    name: {
      en: "Kabaddi & Neza Bazi Sports Arena",
      ur: "کبڈی اور نیزہ بازی اسپورٹس ایرینا",
      hi: "कबड्डी एवं नेज़ा बाज़ी खेल अखाड़ा",
    },
    shortLabel: {
      en: "Sports Arena",
      ur: "اسپورٹس ایرینا",
      hi: "खेल अखाड़ा",
    },
    description: {
      en: "Expansive open-ground stadium with a clay circle Kabaddi ring and a straight equestrian track for Neza Bazi tent pegging and horse shows.",
      ur: "کشادہ میدان جس میں سرکل کبڈی کا اکھاڑا اور نیزہ بازی و گھڑ سواری کے لیے طویل ٹریک موجود ہے۔",
      hi: "विशाल खुला मैदान जिसमें सर्कल कबड्डी अखाड़ा तथा नेज़ा बाज़ी व अश्व प्रदर्शन हेतु लंबा ट्रैक है।",
    },
    timings: {
      en: "Afternoons · 11:00 AM – 05:30 PM",
      ur: "دن کے اوقات · صبح 11 تا شام 5:30 بجے",
      hi: "दोपहर सत्र · सुबह 11:00 – शाम 5:30 बजे",
    },
    facilities: {
      en: ["Spectator perimeter seating", "Commentary & announcement booth", "First-aid & ambulance standby", "Water coolers"],
      ur: ["تماشائیوں کے بیٹھنے کا انتظام", "کمنٹری بوتھ", "فرسٹ ایڈ اور ایمبولینس", "ٹھنڈے پانی کے کولر"],
      hi: ["दर्शक दीर्घा", "कमेंट्री बूथ", "प्राथमिक चिकित्सा व एम्बुलेंस", "पेयजल कूलर"],
    },
  },
  {
    id: "family",
    number: 5,
    icon: "family",
    color: "#7C3AED",
    x: 470,
    y: 410,
    name: {
      en: "Dedicated Family Seating Zone",
      ur: "فیملی اور خواتین کے لیے مخصوص زون",
      hi: "पृथक परिवार एवं महिला बैठक क्षेत्र",
    },
    shortLabel: {
      en: "Family Zone",
      ur: "فیملی زون",
      hi: "फ़ैमिली ज़ोन",
    },
    description: {
      en: "Secure, enclosed and shaded enclosure reserved exclusively for families and women with clear sightlines to the Main Pandal and easy Langar access.",
      ur: "خواتین اور فیملیز کے لیے محفوظ، باپردہ اور سایہ دار حصہ جہاں سے پنڈال کا واضح نظارہ اور لنگر تک آسان رسائی ہے۔",
      hi: "परिवारों और महिलाओं के लिए सुरक्षित, छायादार और पृथक क्षेत्र जहाँ से मुख्य पंडाल का स्पष्ट दृश्य और लंगर तक सहज पहुँच है।",
    },
    timings: {
      en: "Open All Day & Music Nights · 09:00 AM – 01:00 AM",
      ur: "صبح 9 تا رات 1 بجے کھلا",
      hi: "सुबह 9:00 – रात 1:00 बजे तक खुला",
    },
    facilities: {
      en: ["Female volunteers & security", "Clean washrooms", "Shaded seating", "Direct walkway to Darbar"],
      ur: ["خواتین رضاکار اور سیکیورٹی", "صاف واش رومز", "سایہ دار نشستیں", "دربار تک براہِ راست راستہ"],
      hi: ["महिला स्वयंसेवक व सुरक्षा", "स्वच्छ शौचालय", "छायादार बैठक", "दरबार हेतु सीधा पैदल मार्ग"],
    },
  },
  {
    id: "parking",
    number: 6,
    icon: "parking",
    color: "#2563EB",
    x: 430,
    y: 560,
    name: {
      en: "Main Vehicle Parking & Entry Gate",
      ur: "مرکزی پارکنگ اور داخلی گیٹ",
      hi: "मुख्य वाहन पार्किंग एवं प्रवेश द्वार",
    },
    shortLabel: {
      en: "Parking & Gate",
      ur: "پارکنگ و گیٹ",
      hi: "पार्किंग व द्वार",
    },
    description: {
      en: "Primary entry off the Balkassar–Chakwal link road with separate lanes for cars, buses, and motorcycles plus an information & lost-and-found desk.",
      ur: "بلکسر چکوال لنک روڈ سے مرکزی داخلی راستہ جہاں کاروں، بسوں اور موٹرسائیکلوں کی علیحدہ پارکنگ اور معلوماتی ڈیسک موجود ہے۔",
      hi: "बलकसर–चकवाल लिंक रोड से मुख्य प्रवेश जहाँ कार, बस और मोटरसाइकिल के लिए अलग पार्किंग व सहायता डेस्क है।",
    },
    timings: {
      en: "Open 24 Hours · Guided Traffic Control",
      ur: "24 گھنٹے کھلا · ٹریفک رضاکار تعینات",
      hi: "24 घंटे खुला · ट्रैफ़िक नियंत्रण व्यवस्था",
    },
    facilities: {
      en: ["Cars, buses & motorbike zones", "Police & volunteer checkpoint", "Information & lost-and-found desk", "Wheelchair assistance"],
      ur: ["کار، بس اور موٹرسائیکل پارکنگ", "پولیس و سیکیورٹی چیک پوسٹ", "معلوماتی و گمشدہ اشیا ڈیسک", "وہیل چیئر سہولت"],
      hi: ["कार, बस व बाइक पार्किंग", "पुलिस व सुरक्षा चौकी", "सूचना एवं खोया-पाया डेस्क", "व्हीलचेयर सहायता"],
    },
  },
];
