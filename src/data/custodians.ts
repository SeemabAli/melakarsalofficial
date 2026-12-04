import type { LocalizedText } from "@/types/i18n";

export interface Custodian {
  id: string;
  name: LocalizedText;
  title: LocalizedText;
  lineage: LocalizedText;
  role: LocalizedText;
  image: string;
  quote: LocalizedText;
  bio: LocalizedText;
}

/**
 * Current Custodian (Sajjada Nasheen / Mutawalli) profiles.
 * Drop real high-resolution portraits into `public/images/custodians/` and
 * update the `image` path and names below without touching any UI component.
 */
export const custodians: Custodian[] = [
  {
    id: "sajjada-nasheen",
    name: {
      en: "Sahibzada Pir Wilayat Shah Lineage — Current Sajjada Nasheen",
      ur: "سجادہ نشین دربار عالیہ پیر ولایت شاہ",
      hi: "सज्जादा नशीन — दरबार आलिया पीर विलायत शाह",
    },
    title: {
      en: "Sajjada Nasheen · Spiritual Custodian",
      ur: "سجادہ نشین و روحانی پیشوا",
      hi: "सज्जादा नशीन · आध्यात्मिक संरक्षक",
    },
    lineage: {
      en: "Darbar Pir Wilayat Shah, Karsal Sharif, Tehsil Chakwal",
      ur: "دربار پیر ولایت شاہ، کرسال شریف، تحصیل چکوال",
      hi: "दरबार पीर विलायत शाह, करसाल शरीफ़, तहसील चकवाल",
    },
    role: {
      en: "Presides over the annual Urs rituals, Ghusl, Chadar Poshi, collective Dua, and year-round spiritual guidance.",
      ur: "سالانہ عرس کی رسومات، رسمِ غسل، چادر پوشی، اجتماعی دعا اور سال بھر روحانی رہنمائی کی سرپرستی فرماتے ہیں۔",
      hi: "वार्षिक उर्स अनुष्ठानों, ग़ुस्ल, चादर पोशी, सामूहिक दुआ और वर्ष भर आध्यात्मिक मार्गदर्शन का नेतृत्व करते हैं।",
    },
    image: "/images/custodians/custodian-1.svg",
    quote: {
      en: "Every guest who steps into Karsal during the Urs arrives under the shade of love, peace, and brotherhood. May our Langar remain open and every heart return home filled with serenity.",
      ur: "عرسِ مبارک کے موقع پر کرسال آنے والا ہر مہمان محبت، امن اور بھائی چارے کے سائے میں ہے۔ دعا ہے کہ ہمارا لنگر ہمیشہ آباد رہے اور ہر دل سکون لے کر لوٹے۔",
      hi: "उर्स के अवसर पर करसाल पधारने वाला प्रत्येक अतिथि प्रेम, शांति और भाईचारे की छत्रछाया में है। प्रार्थना है कि हमारा लंगर सदैव खुला रहे और हर हृदय शांति के साथ लौटे।",
    },
    bio: {
      en: "Upholding the centuries-old Sufi traditions of Karsal Sharif, the Sajjada Nasheen welcomes devotees from across Pakistan and abroad, ensuring the sanctity of the Urs rituals and the warmth of open-hearted hospitality.",
      ur: "کرسال شریف کی صدیوں پرانی صوفیانہ روایات کے امین، سجادہ نشین ملک و بیرونِ ملک سے آنے والے زائرین کا خیرمقدم کرتے ہیں اور عرس کے تقدس و مہمان نوازی کو برقرار رکھتے ہیں۔",
      hi: "करसाल शरीफ़ की सदियों पुरानी सूफ़ी परंपराओं के संरक्षक, सज्जादा नशीन देश-विदेश से आने वाले श्रद्धालुओं का स्वागत करते हैं और उर्स की पवित्रता व आतिथ्य परंपरा को जीवंत रखते हैं।",
    },
  },
  {
    id: "mutawalli-patron",
    name: {
      en: "Mutawalli & Patron — Mela Karsal Organizing Committee",
      ur: "متولی و سرپرستِ اعلیٰ — میلہ کرسال انتظامی کمیٹی",
      hi: "मुतवल्ली एवं संरक्षक — मेला करसाल आयोजन समिति",
    },
    title: {
      en: "Mutawalli · Heritage & Festival Patron",
      ur: "متولی و سرپرستِ ثقافتی ورثہ",
      hi: "मुतवल्ली · विरासत एवं महोत्सव संरक्षक",
    },
    lineage: {
      en: "Karsal Sharif & Historic Kassar Community Stewardship",
      ur: "کرسال شریف اور اہلِ کرسال کی اجتماعی سرپرستی",
      hi: "करसाल शरीफ़ एवं ऐतिहासिक कस्सर समुदाय संरक्षण",
    },
    role: {
      en: "Oversees continuous Langar operations, Mehfil-e-Mausiqi cultural patronage, rural sports arenas, and visitor safety.",
      ur: "لنگر خانہ کے انتظامات، محفلِ موسیقی کی سرپرستی، دیہی کھیلوں کے میدان اور زائرین کی سہولیات کی نگرانی کرتے ہیں۔",
      hi: "निरंतर लंगर व्यवस्था, महफ़िल-ए-मौसीक़ी संरक्षण, ग्रामीण खेल मैदान और श्रद्धालु सुरक्षा का संचालन करते हैं।",
    },
    image: "/images/custodians/custodian-2.svg",
    quote: {
      en: "Mela Karsal belongs to every lover of Sufi poetry, classical melody, and rural sportsmanship. Together we preserve the living cultural pride of Chakwal and Potohar.",
      ur: "میلہ کرسال صوفیانہ شاعری، کلاسیکی موسیقی اور دیہی کھیلوں کے ہر شیدائی کا تہوار ہے۔ ہم سب مل کر چکوال اور پوٹھوہار کے اس زندہ ورثے کے محافظ ہیں۔",
      hi: "मेला करसाल सूफ़ी काव्य, शास्त्रीय संगीत और ग्रामीण खेलों के हर प्रेमी का उत्सव है। हम सब मिलकर चकवाल और पोठोहार की इस जीवंत सांस्कृतिक धरोहर को संजोते हैं।",
    },
    bio: {
      en: "Working hand-in-hand with volunteers, local administration, and artists, the Mutawalli ensures seamless arrangements across the Darbar, Family Zone, Pandal, and Sports Arena.",
      ur: "رضاکاروں، مقامی انتظامیہ اور فنکاروں کے اشتراک سے متولی دربار، فیملی زون، پنڈال اور اسپورٹس گراؤنڈ کے تمام انتظامات کو احسن طریقے سے یقینی بناتے ہیں۔",
      hi: "स्वयंसेवकों, स्थानीय प्रशासन और कलाकारों के साथ मिलकर मुतवल्ली दरबार, फैमिली ज़ोन, पंडाल और खेल मैदान की सुचारु व्यवस्था सुनिश्चित करते हैं।",
    },
  },
];
