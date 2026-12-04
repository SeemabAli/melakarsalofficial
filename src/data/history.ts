import type { LocalizedText } from "@/types/i18n";

export type HistoryTimelineIcon = "urs" | "chadar" | "langar" | "music" | "sports" | "heritage";

export interface HistoryFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface HistoryChapter {
  id: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  paragraphs: LocalizedText[];
}

export interface HeritageTimelineItem {
  id: string;
  era: LocalizedText;
  tag: LocalizedText;
  title: LocalizedText;
  icon: HistoryTimelineIcon;
  summary: LocalizedText;
  detail: LocalizedText;
}

export const historyFacts: HistoryFact[] = [
  {
    label: { en: "Region", ur: "خطہ", hi: "क्षेत्र" },
    value: {
      en: "Dhani / Potohar, Tehsil Chakwal, Punjab",
      ur: "دھنی / پوٹھوہار، تحصیل چکوال، پنجاب",
      hi: "धनी / पोठोहार, तहसील चकवाल, पंजाब",
    },
  },
  {
    label: { en: "Shrine", ur: "درگاہ", hi: "दरबार" },
    value: {
      en: "Darbar Pir Wilayat Shah",
      ur: "دربار پیر ولایت شاہ",
      hi: "दरबार पीर विलायत शाह",
    },
  },
  {
    label: { en: "Sacred Birthplace", ur: "مقدس نسبت", hi: "पावन जन्मभूमि" },
    value: {
      en: "Hazrat Syed Abdul Latif Kazmi Qadri (Bari Imam)",
      ur: "حضرت سید عبداللطیف کاظمی قادری (بری امام)",
      hi: "हज़रत सैयद अब्दुल लतीफ़ काज़मी क़ादरी (बरी इमाम)",
    },
  },
  {
    label: { en: "Historic Center", ur: "تاریخی مرکز", hi: "ऐतिहासिक केंद्र" },
    value: {
      en: "Heartland of the Kassar Tribe",
      ur: "قبیلہ کسر کا تاریخی مرکز",
      hi: "कस्सर समुदाय का ऐतिहासिक केंद्र",
    },
  },
];

export const historyChapters: HistoryChapter[] = [
  {
    id: "spiritual-roots",
    eyebrow: {
      en: "Chapter One · Spiritual Roots",
      ur: "باب اول · روحانی بنیادیں",
      hi: "अध्याय एक · आध्यात्मिक जड़ें",
    },
    title: {
      en: "Darbar Pir Wilayat Shah & the Annual Urs",
      ur: "دربار پیر ولایت شاہ اور سالانہ عرس کی روایات",
      hi: "दरबार पीर विलायत शाह और वार्षिक उर्स की परंपरा",
    },
    paragraphs: [
      {
        en: "At the spiritual center of Karsal stands Darbar Pir Wilayat Shah, a sanctuary of Sufi devotion that has anchored the village and surrounding Dhani region for generations. Each year, the annual Urs gathers families, elders, and devotees from across Chakwal and distant cities in remembrance, humility, and shared prayer.",
        ur: "کرسال کے روحانی مرکز میں دربار پیر ولایت شاہ قائم ہے، جو نسلوں سے اس بستی اور گردونواح کے علاقے دھنی کے لیے عقیدت و سکون کا سرچشمہ رہا ہے۔ ہر سال عرسِ مبارک کے موقع پر چکوال اور دور دراز شہروں سے زائرین دعا، عقیدت اور روحانی نسبت کی تجدید کے لیے یہاں جمع ہوتے ہیں۔",
        hi: "करसाल के आध्यात्मिक केंद्र में दरबार पीर विलायत शाह स्थित है, जो पीढ़ियों से गाँव और आसपास के धनी क्षेत्र की आस्था का प्रमुख केंद्र रहा है। प्रत्येक वर्ष वार्षिक उर्स के अवसर पर चकवाल और दूर-दराज़ के शहरों से श्रद्धालु दुआ, शांति और भक्ति के लिए यहाँ एकत्र होते हैं।",
      },
      {
        en: "The Urs is marked by solemn and joyous rites alike: the raising of the ceremonial flag, Quran Khwani, the fragrant Ghusl ceremony, and vibrant Chadar Poshi processions arriving with rose petals and traditional dhol beats. Alongside prayer runs the unbroken river of community Langar — hot meals prepared in giant cauldrons and served freely to every guest without distinction of status or origin.",
        ur: "عرس کی تقریبات میں پرچم کشائی، قرآن خوانی، عرقِ گلاب سے رسمِ غسل اور ڈھول کی تھاپ و پھولوں کی پتیوں کے ساتھ چادر پوشی کے جلوس نمایاں حیثیت رکھتے ہیں۔ عبادت و دعا کے ساتھ ساتھ لنگرِ عام کا تسلسل جاری رہتا ہے، جہاں دیگوں میں تیار گرم کھانا ہر مہمان کو بلا امتیاز پیش کیا جاتا ہے۔",
        hi: "उर्स की शुरुआत ध्वजारोहण, क़ुरआन ख़्वानी, गुलाब जल से ग़ुस्ल और ढोल की थाप व फूलों की वर्षा के साथ चादर पोशी जुलूसों से होती है। प्रार्थना और दुआ के साथ-साथ निरंतर सामुदायिक लंगर चलता है, जहाँ बड़ी देगों में पका भोजन बिना किसी भेदभाव के प्रत्येक अतिथि को परोसा जाता है।",
      },
    ],
  },
  {
    id: "karsal-significance",
    eyebrow: {
      en: "Chapter Two · Historical Significance",
      ur: "باب دوم · کرسال کی تاریخی اہمیت",
      hi: "अध्याय दो · करसाल का ऐतिहासिक महत्व",
    },
    title: {
      en: "Karsal: Dhani Heartland, Kassar Legacy & Birthplace of Bari Imam",
      ur: "کرسال: دھنی و پوٹھوہار، قبیلہ کسر اور حضرت بری امام کی جائے پیدائش",
      hi: "करसाल: धनी-पोठोहार, कस्सर विरासत और हज़रत बरी इमाम की जन्मभूमि",
    },
    paragraphs: [
      {
        en: "Situated in the storied Dhani and Potohar plateau of Tehsil Chakwal, Punjab, Karsal holds an honored place in the spiritual and social history of northern Punjab. The village is revered as the birthplace of Hazrat Syed Abdul Latif Kazmi Qadri — universally celebrated as Hazrat Bari Imam — whose message of compassion, forbearance, and service radiated across the entire region from the 17th century onward.",
        ur: "پنجاب کی تحصیل چکوال کے مشہور خطے دھنی و پوٹھوہار میں آباد کرسال کو شمالی پنجاب کی روحانی اور سماجی تاریخ میں ممتاز مقام حاصل ہے۔ یہی وہ مبارک بستی ہے جو حضرت سید عبداللطیف کاظمی قادری المعروف حضرت بری امام کی جائے پیدائش ہے، جن کا پیغامِ محبت، رواداری اور خدمتِ خلق سترھویں صدی سے آج تک قلوب کو منور کر رہا ہے۔",
        hi: "पंजाब की तहसील चकवाल के प्रसिद्ध धनी और पोठोहार क्षेत्र में स्थित करसाल का उत्तरी पंजाब के आध्यात्मिक और सामाजिक इतिहास में विशेष स्थान है। यह पावन भूमि हज़रत सैयद अब्दुल लतीफ़ काज़मी क़ादरी — जिन्हें समस्त क्षेत्र में हज़रत बरी इमाम के रूप में पूजा जाता है — की जन्मभूमि के रूप में प्रसिद्ध है।",
      },
      {
        en: "Karsal is also recognized as a historic center of the Kassar tribe, whose traditions of chivalry, hospitality, agricultural stewardship, and patronage of folk arts have shaped the cultural character of the Dhani belt. That enduring communal spirit is what welcomes tens of thousands of visitors to Karsal with open arms every festival season.",
        ur: "کرسال قبیلہ کسر کے ایک تاریخی مرکز کے طور پر بھی جانا جاتا ہے، جن کی مہمان نوازی، روایت پسندی اور لوک فنون کی سرپرستی نے پورے دھنی علاقے کی ثقافتی شناخت کو نکھارا۔ یہی اجتماعی جذبہ آج بھی ہر میلے پر ہزاروں مہمانوں کو کھلے دل سے خوش آمدید کہتا ہے۔",
        hi: "करसाल को कस्सर समुदाय के एक ऐतिहासिक केंद्र के रूप में भी जाना जाता है, जिनकी आतिथ्य परंपरा, सामाजिक एकता और लोक कलाओं के संरक्षण ने पूरे धनी क्षेत्र की सांस्कृतिक पहचान को समृद्ध किया है। यही सामूहिक भावना आज भी हर मेले में हज़ारों अतिथियों का हृदय से स्वागत करती है।",
      },
    ],
  },
  {
    id: "cultural-evolution",
    eyebrow: {
      en: "Chapter Three · Cultural Evolution",
      ur: "باب سوم · ثقافتی ارتقا",
      hi: "अध्याय तीन · सांस्कृतिक विकास",
    },
    title: {
      en: "From Village Urs to Northern Punjab's Premier Cultural Festival",
      ur: "روحانی عرس سے شمالی پنجاب کے عظیم ثقافتی میلے تک کا سفر",
      hi: "गाँव के उर्स से उत्तरी पंजाब के प्रमुख सांस्कृतिक महोत्सव तक",
    },
    paragraphs: [
      {
        en: "Over the decades, the spiritual gathering at Darbar Pir Wilayat Shah naturally evolved into Mela Karsal — one of northern Punjab's most anticipated celebrations of classical music, Sufi kalam, and rural sport. As evening settles over the fairgrounds, the Main Pandal comes alive with Mehfil-e-Mausiqi, where respected vocalists and gharanas present classical raag, Qawwali, ghazal, and Potohari folk melodies late into the night.",
        ur: "دہائیوں کے سفر میں دربار پیر ولایت شاہ کا یہ روحانی اجتماع رفتہ رفتہ میلہ کرسال کی صورت اختیار کر گیا، جو آج شمالی پنجاب میں کلاسیکی راگ، صوفیانہ کلام اور دیہی کھیلوں کے ممتاز ترین تہواروں میں شمار ہوتا ہے۔ شام ڈھلتے ہی مرکزی پنڈال محفلِ موسیقی سے گونج اٹھتا ہے جہاں نامور گلوکار اور قوال رات گئے تک اپنے فن کا جادو جگاتے ہیں۔",
        hi: "दशकों के क्रम में दरबार पीर विलायत शाह का यह आध्यात्मिक समागम मेला करसाल के रूप में विकसित हुआ, जो आज उत्तरी पंजाब में शास्त्रीय राग, सूफ़ी कलाम और ग्रामीण खेलों के प्रमुख उत्सवों में गिना जाता है। शाम ढलते ही मुख्य पंडाल महफ़िल-ए-मौसीक़ी से गूँज उठता है जहाँ प्रतिष्ठित कलाकार देर रात तक अपनी कला प्रस्तुत करते हैं।",
      },
      {
        en: "By daylight, the festival shifts to the roaring energy of the sports arena: circle Kabaddi teams from across Punjab test strength and agility, while master horsemen thunder down the track in Neza Bazi (tent pegging) alongside traditional horse and livestock showcases. Today, Mela Karsal Official broadcasts these treasured moments worldwide on YouTube, connecting diaspora families back to the living heartbeat of Karsal.",
        ur: "دن کے اوقات میں میلے کی رونق اسپورٹس گراؤنڈ میں سمٹ آتی ہے، جہاں سرکل کبڈی کے زبردست مقابلے، تیز رفتار نیزہ بازی اور روایتی گھڑ سواری و مویشیوں کی نمائش ہزاروں شائقین کے دل جیت لیتی ہے۔ آج میلہ کرسال آفیشل یوٹیوب کے ذریعے دنیا بھر میں مقیم چاہنے والوں کو کرسال کی اس زندہ ثقافت سے جوڑ رہا ہے۔",
        hi: "दिन के समय उत्सव का केंद्र खेल मैदान बन जाता है, जहाँ सर्कल कबड्डी के रोमांचक मुक़ाबले, तेज़ रफ़्तार नेज़ा बाज़ी और पारंपरिक अश्व एवं पशु प्रदर्शनियाँ दर्शकों का उत्साह बढ़ाती हैं। आज मेला करसाल ऑफ़िशियल यूट्यूब के माध्यम से इन अमूल्य पलों को विश्व भर में बसे प्रेमियों तक पहुँचा रहा है।",
      },
    ],
  },
];

export const heritageTimeline: HeritageTimelineItem[] = [
  {
    id: "bari-imam",
    era: { en: "17th Century", ur: "سترھویں صدی", hi: "17वीं सदी" },
    tag: { en: "Sacred Birthplace", ur: "مقدس نسبت", hi: "पावन जन्मभूमि" },
    title: {
      en: "Birth of Hazrat Bari Imam in Karsal",
      ur: "کرسال میں حضرت بری امام کی ولادت",
      hi: "करसाल में हज़रत बरी इमाम का जन्म",
    },
    icon: "heritage",
    summary: {
      en: "Hazrat Syed Abdul Latif Kazmi Qadri (Bari Imam) was born in Karsal, etching the village onto South Asia's Sufi heritage map.",
      ur: "حضرت سید عبداللطیف کاظمی قادری (بری امام) کی ولادت کرسال میں ہوئی، جس نے اس بستی کو روحانی تاریخ میں امر کر دیا۔",
      hi: "हज़रत सैयद अब्दुल लतीफ़ काज़मी क़ादरी (बरी इमाम) का जन्म करसाल में हुआ, जिससे इस गाँव को सूफ़ी इतिहास में विशेष स्थान मिला।",
    },
    detail: {
      en: "His legacy of humility, peace, and devotion continues to inspire pilgrims and shapes the reverent atmosphere surrounding Karsal Sharif.",
      ur: "آپ کی تعلیماتِ محبت، امن اور عاجزی آج بھی کرسال شریف کی فضاؤں اور زائرین کے دلوں میں زندہ ہیں۔",
      hi: "उनकी विनम्रता, शांति और सेवा की शिक्षाएँ आज भी करसाल शरीफ़ के वातावरण और श्रद्धालुओं को प्रेरित करती हैं।",
    },
  },
  {
    id: "darbar-urs",
    era: { en: "Founding Tradition", ur: "بنیادی روایت", hi: "स्थापना परंपरा" },
    tag: { en: "Spiritual Anchor", ur: "روحانی مرکز", hi: "आध्यात्मिक केंद्र" },
    title: {
      en: "Establishment of Annual Urs at Darbar Pir Wilayat Shah",
      ur: "دربار پیر ولایت شاہ پر سالانہ عرس کا آغاز",
      hi: "दरबार पीर विलायत शाह में वार्षिक उर्स की शुरुआत",
    },
    icon: "urs",
    summary: {
      en: "Devotees began gathering annually for Quran Khwani, collective Dua, and remembrance at Darbar Pir Wilayat Shah.",
      ur: "زائرین نے دربار پیر ولایت شاہ پر قرآن خوانی، اجتماعی دعا اور روحانی محفلوں کے لیے سالانہ اجتماع کی بنیاد رکھی۔",
      hi: "श्रद्धालुओं ने दरबार पीर विलायत शाह में क़ुरआन ख़्वानी, सामूहिक दुआ और आध्यात्मिक समागम की वार्षिक परंपरा शुरू की।",
    },
    detail: {
      en: "Guided by the Sajjada Nasheen and local elders of the Kassar community, the Urs became the defining annual gathering of the Dhani belt.",
      ur: "سجادہ نشین اور مقامی عمائدینِ کرسال کی سرپرستی میں یہ عرس پورے علاقے کا سب سے بڑا سالانہ اجتماع بن گیا۔",
      hi: "सज्जादा नशीन और स्थानीय कस्सर समाज के बुजुर्गों के मार्गदर्शन में यह उर्स पूरे धनी क्षेत्र का प्रमुख वार्षिक उत्सव बन गया।",
    },
  },
  {
    id: "chadar-langar",
    era: { en: "Unbroken Rite", ur: "مسلسل روایت", hi: "अखंड परंपरा" },
    tag: { en: "Hospitality", ur: "مہمان نوازی", hi: "आतिथ्य सेवा" },
    title: {
      en: "Chadar Poshi Processions & Continuous Langar",
      ur: "چادر پوشی کے جلوس اور لنگرِ عام",
      hi: "चादर पोशी जुलूस और निरंतर लंगर",
    },
    icon: "langar",
    summary: {
      en: "Neighboring villages bring ceremonial chadars in procession while open Langar kitchens serve every visitor day and night.",
      ur: "قریبی دیہات سے چادروں کے جلوس آتے ہیں جبکہ لنگر خانہ دن رات ہر زائر کی مہمان نوازی کرتا ہے۔",
      hi: "आसपास के गाँवों से चादर जुलूस आते हैं और लंगर खाना दिन-रात प्रत्येक अतिथि को भोजन परोसता है।",
    },
    detail: {
      en: "Families volunteer and contribute generously to Langar Khana, embodying the Sufi principle that no guest leaves hungry.",
      ur: "اہلِ علاقہ اور عقیدت مند لنگر میں بڑھ چڑھ کر حصہ لیتے ہیں تاکہ کوئی بھی مہمان بھوکا نہ لوٹے۔",
      hi: "स्थानीय परिवार और श्रद्धालु लंगर सेवा में उदारतापूर्वक योगदान देते हैं ताकि कोई भी अतिथि भूखा न लौटे।",
    },
  },
  {
    id: "mehfil-mausiqi",
    era: { en: "Cultural Flourishing", ur: "ثقافتی عروج", hi: "सांस्कृतिक उत्कर्ष" },
    tag: { en: "Classical & Sufi", ur: "کلاسیکی و صوفی", hi: "शास्त्रीय व सूफ़ी" },
    title: {
      en: "Rise of Mehfil-e-Mausiqi Nights",
      ur: "محفلِ موسیقی کی شبانہ روایات کا عروج",
      hi: "महफ़िल-ए-मौसीक़ी रात्रियों का उत्कर्ष",
    },
    icon: "music",
    summary: {
      en: "Classical vocalists, Qawwali parties, and folk maestros transformed Karsal's nights into northern Punjab's renowned musical stage.",
      ur: "کلاسیکی گائیکوں، قوالوں اور لوک فنکاروں نے کرسال کی راتوں کو شمالی پنجاب کے نامور موسیقانہ اسٹیج میں بدل دیا۔",
      hi: "शास्त्रीय गायकों, क़व्वालों और लोक कलाकारों ने करसाल की रातों को उत्तरी पंजाब के प्रतिष्ठित संगीत मंच में बदल दिया।",
    },
    detail: {
      en: "From deep classical raags to soulful Sufi poetry of Punjab's saints, Mehfil-e-Mausiqi remains the artistic crown jewel of Mela Karsal.",
      ur: "کلاسیکی راگ داری سے لے کر بزرگانِ پنجاب کے صوفیانہ کلام تک، محفلِ موسیقی میلہ کرسال کی پہچان ہے۔",
      hi: "शास्त्रीय रागों से लेकर पंजाब के संतों के सूफ़ी कलाम तक, महफ़िल-ए-मौसीक़ी मेला करसाल का गौरव है।",
    },
  },
  {
    id: "rural-sports",
    era: { en: "Living Arena", ur: "دیہی میدان", hi: "जीवंत अखाड़ा" },
    tag: { en: "Kabaddi & Neza Bazi", ur: "کبڈی اور نیزہ بازی", hi: "कबड्डी व नेज़ा बाज़ी" },
    title: {
      en: "Traditional Rural Sports & Equestrian Showcases",
      ur: "کبڈی، نیزہ بازی اور گھڑ سواری کے مقابلے",
      hi: "पारंपरिक ग्रामीण खेल और घुड़सवारी प्रतियोगिताएँ",
    },
    icon: "sports",
    summary: {
      en: "Circle Kabaddi tournaments, Neza Bazi tent pegging, and prized horse shows unite thousands of spectators each afternoon.",
      ur: "سرکل کبڈی، نیزہ بازی اور خوبصورت گھوڑوں کی نمائش ہر سہ پہر ہزاروں شائقین کو یکجا کرتی ہے۔",
      hi: "सर्कल कबड्डी, नेज़ा बाज़ी और उत्कृष्ट अश्व प्रदर्शनियाँ हर दोपहर हज़ारों दर्शकों को रोमांचित करती हैं।",
    },
    detail: {
      en: "Teams and riders travel from across Chakwal, Jhelum, Attock, and Sargodha to compete for the prestigious Mela Karsal trophies.",
      ur: "چکوال، جہلم، اٹک اور سرگودھا سے ٹیمیں اور شہسوار میلہ کرسال کے ٹائٹل کے لیے میدان میں اترتے ہیں۔",
      hi: "चकवाल, झेलम, अटक और सरगोधा से टीमें और घुड़सवार मेला करसाल की प्रतिष्ठित ट्रॉफ़ी के लिए भाग लेते हैं।",
    },
  },
  {
    id: "digital-era",
    era: { en: "Today", ur: "عصرِ حاضر", hi: "वर्तमान युग" },
    tag: { en: "Global Community", ur: "عالمی برادری", hi: "वैश्विक समुदाय" },
    title: {
      en: "Mela Karsal Official Reaches Audiences Worldwide",
      ur: "میلہ کرسال آفیشل کی دنیا بھر میں رسائی",
      hi: "मेला करसाल ऑफ़िशियल की विश्वव्यापी पहुँच",
    },
    icon: "chadar",
    summary: {
      en: "Through YouTube livestreams and digital archives, Mela Karsal shares its spiritual and musical heritage with global audiences.",
      ur: "یوٹیوب نشریات اور ڈیجیٹل آرکائیو کے ذریعے میلہ کرسال کا پیغام اور موسیقی دنیا بھر کے ناظرین تک پہنچ رہی ہے۔",
      hi: "यूट्यूब लाइव प्रसारण और डिजिटल संग्रह के माध्यम से मेला करसाल अपनी आध्यात्मिक व संगीत विरासत को विश्व भर से साझा कर रहा है।",
    },
    detail: {
      en: "Overseas families from Potohar and Chakwal can now watch Mehfil-e-Mausiqi live, follow daily schedules, and share official posters with one tap.",
      ur: "بیرونِ ملک مقیم اہلِ چکوال و پوٹھوہار اب براہِ راست محفلِ موسیقی دیکھ سکتے ہیں اور روزانہ شیڈول شیئر کر سکتے ہیں۔",
      hi: "विदेशों में बसे पोठोहार व चकवाल के परिवार अब लाइव महफ़िल-ए-मौसीक़ी देख सकते हैं और कार्यक्रम साझा कर सकते हैं।",
    },
  },
];
