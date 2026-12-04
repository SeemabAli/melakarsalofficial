"use client";

import {
  Clock,
  Droplets,
  ExternalLink,
  Mail,
  Navigation,
  ParkingCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { InteractiveGroundMap } from "@/components/InteractiveGroundMap";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site";
import { getLocationWhatsAppUrl } from "@/lib/whatsapp";
import type { LocalizedText } from "@/types/i18n";

const { lat, lng } = siteConfig.location;
const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=13&output=embed`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

interface RouteGuide {
  id: string;
  from: LocalizedText;
  time: LocalizedText;
  steps: Record<"en" | "ur" | "hi", string[]>;
}

const routes: RouteGuide[] = [
  {
    id: "islamabad",
    from: {
      en: "Islamabad / Rawalpindi",
      ur: "اسلام آباد / راولپنڈی",
      hi: "इस्लामाबाद / रावलपिंडी",
    },
    time: { en: "≈ 2 hours", ur: "تقریباً 2 گھنٹے", hi: "लगभग 2 घंटे" },
    steps: {
      en: [
        "Enter the M-2 Motorway southbound from Islamabad Toll Plaza.",
        "Exit at the Balkassar Interchange (towards Chakwal).",
        "Follow the Balkassar–Chakwal link road and turn toward Karsal Sharif following festival signboards.",
      ],
      ur: [
        "اسلام آباد ٹول پلازہ سے ایم ٹو موٹروے (لاہور کی سمت) پر سفر شروع کریں۔",
        "بلکسر انٹرچینج سے باہر نکلیں اور چکوال کی جانب مڑ جائیں۔",
        "بلکسر چکوال روڈ پر آگے بڑھیں اور میلہ کرسال کے سائن بورڈز کے مطابق کرسال شریف پہنچیں۔",
      ],
      hi: [
        "इस्लामाबाद टोल प्लाज़ा से M-2 मोटरवे पर दक्षिण की ओर चलें।",
        "बलकसर इंटरचेंज से बाहर निकलकर चकवाल की दिशा लें।",
        "बलकसर–चकवाल लिंक रोड पर चलते हुए मेला करसाल के संकेतों का पालन कर करसाल शरीफ़ पहुँचें।",
      ],
    },
  },
  {
    id: "lahore",
    from: {
      en: "Lahore",
      ur: "لاہور",
      hi: "लाहौर",
    },
    time: { en: "≈ 3–3.5 hours", ur: "تقریباً 3 تا 3.5 گھنٹے", hi: "लगभग 3–3.5 घंटे" },
    steps: {
      en: [
        "Join the M-2 Motorway northbound from Lahore (Thokar Niaz Baig / Babu Sabu).",
        "Drive past Kallar Kahar Salt Range and take the Balkassar Interchange exit.",
        "Continue toward Chakwal and follow the clearly marked road into Karsal Sharif.",
      ],
      ur: [
        "لاہور (ٹھوکر نیاز بیگ / بابو صابو) سے ایم ٹو موٹروے پر اسلام آباد کی سمت سفر کریں۔",
        "کلر کہار سالٹ رینج عبور کر کے بلکسر انٹرچینج سے باہر نکلیں۔",
        "چکوال روڈ کی جانب بڑھیں اور واضح سائن بورڈز کے ساتھ کرسال شریف پہنچیں۔",
      ],
      hi: [
        "लाहौर (ठोकर नियाज़ बेग / बाबू साबू) से उत्तर की ओर M-2 मोटरवे पकड़ें।",
        "कल्लर कहार सॉल्ट रेंज पार करने के बाद बलकसर इंटरचेंज से बाहर निकलें।",
        "चकवाल की ओर बढ़ते हुए स्पष्ट संकेतों के साथ करसाल शरीफ़ पहुँचें।",
      ],
    },
  },
  {
    id: "chakwal",
    from: {
      en: "Chakwal City",
      ur: "چکوال شہر",
      hi: "चकवाल शहर",
    },
    time: { en: "≈ 35–45 mins", ur: "تقریباً 35 تا 45 منٹ", hi: "लगभग 35–45 मिनट" },
    steps: {
      en: [
        "Head out of Chakwal city along the M-2 Balkassar Interchange road.",
        "Take the local turnoff signposted for Karsal.",
        "Follow traffic volunteers directly into the Main Vehicle Parking & Entry Gate.",
      ],
      ur: [
        "چکوال شہر سے ایم ٹو بلکسر انٹرچینج روڈ پر روانہ ہوں۔",
        "مقامی سائن بورڈز کے مطابق کرسال کی طرف مڑ جائیں۔",
        "ٹریفک رضاکاروں کی رہنمائی میں مرکزی پارکنگ اور داخلی گیٹ تک پہنچیں۔",
      ],
      hi: [
        "चकवाल शहर से M-2 बलकसर इंटरचेंज रोड की ओर निकलें।",
        "करसाल के स्थानीय साइनबोर्ड से मुड़ें।",
        "ट्रैफ़िक स्वयंसेवकों के निर्देशानुसार मुख्य पार्किंग एवं प्रवेश द्वार पहुँचें।",
      ],
    },
  },
];

interface FacilityItem {
  icon: LucideIcon;
  title: LocalizedText;
  body: LocalizedText;
}

const facilities: FacilityItem[] = [
  {
    icon: ParkingCircle,
    title: { en: "Guided Parking", ur: "منظم پارکنگ", hi: "सुव्यवस्थित पार्किंग" },
    body: {
      en: "Dedicated zones for cars, buses, and motorbikes at Entry Gate 6 with traffic volunteers on duty.",
      ur: "داخلی گیٹ پر کاروں، بسوں اور موٹرسائیکلوں کے لیے الگ پارکنگ اور ٹریفک رضاکاروں کی سہولت۔",
      hi: "प्रवेश द्वार 6 पर कार, बस व मोटरसाइकिल के लिए अलग पार्किंग व ट्रैफ़िक स्वयंसेवक तैनात।",
    },
  },
  {
    icon: Utensils,
    title: { en: "Continuous Langar", ur: "مسلسل لنگرِ عام", hi: "निरंतर सामुदायिक लंगर" },
    body: {
      en: "Fresh free meals served around the clock at Langar Khana, including a dedicated serving line for families.",
      ur: "لنگر خانہ میں چوبیس گھنٹے تازہ مفت کھانا اور فیملیز کے لیے علیحدہ نظم۔",
      hi: "लंगर खाना में चौबीसों घंटे ताज़ा निःशुल्क भोजन तथा परिवारों के लिए पृथक व्यवस्था।",
    },
  },
  {
    icon: ShieldCheck,
    title: { en: "24/7 Security & Family Zone", ur: "24/7 سیکیورٹی اور فیملی زون", hi: "24/7 सुरक्षा व फ़ैमिली ज़ोन" },
    body: {
      en: "Police, local volunteers, CCTV monitoring, and a secluded, shaded seating enclosure for families and women.",
      ur: "پولیس، مقامی رضاکار اور خواتین و فیملیز کے لیے محفوظ و سایہ دار بیٹھنے کا حصہ۔",
      hi: "पुलिस, स्थानीय स्वयंसेवक और महिलाओं व परिवारों के लिए सुरक्षित छायादार बैठक क्षेत्र।",
    },
  },
  {
    icon: Stethoscope,
    title: { en: "First Aid & Medical Camp", ur: "طبی امداد و فرسٹ ایڈ", hi: "प्राथमिक चिकित्सा कैंप" },
    body: {
      en: "Medical camp with first-aid staff and standby ambulance near the Sports Arena and Darbar.",
      ur: "دربار اور اسپورٹس گراؤنڈ کے قریب طبی عملہ، فرسٹ ایڈ اور ایمبولینس کی دستیابی۔",
      hi: "दरबार और खेल मैदान के पास प्राथमिक चिकित्सा टीम व एम्बुलेंस उपलब्ध।",
    },
  },
  {
    icon: Droplets,
    title: { en: "Clean Drinking Water", ur: "صاف پینے کا پانی", hi: "स्वच्छ पेयजल" },
    body: {
      en: "Chilled drinking water stations placed along all walkways, the Pandal, and Sports Arena.",
      ur: "پنڈال، اسپورٹس ایرینا اور تمام راستوں پر ٹھنڈے اور صاف پانی کی سبیلیں۔",
      hi: "पंडाल, खेल मैदान और सभी मार्गों पर शीतल स्वच्छ पेयजल स्टॉल।",
    },
  },
  {
    icon: Clock,
    title: { en: "Best Arrival Window", ur: "آمد کا بہترین وقت", hi: "आगमन का उत्तम समय" },
    body: {
      en: "Arrive before noon for smooth parking and daytime sports; stay after sunset for Mehfil-e-Mausiqi.",
      ur: "آسان پارکنگ اور کھیلوں کے لیے دوپہر سے قبل پہنچیں اور شام کے بعد محفلِ موسیقی سے لطف اندوز ہوں۔",
      hi: "सुगम पार्किंग व खेलों हेतु दोपहर से पहले पहुँचें तथा सूर्यास्त के बाद महफ़िल-ए-मौसीक़ी का आनंद लें।",
    },
  },
];

export function VisitView() {
  const { locale, t, pick } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.visit.eyebrow}
        title={t.visit.title}
        calligraphyAccent="کرسال شریف آمد اور گراؤنڈ نقشہ"
        description={t.visit.description}
      />

      {/* ───────────── INTERACTIVE MELA GROUND PIN MAP ───────────── */}
      <section id="ground-map" className="section container-page">
        <SectionHeading
          eyebrow={t.visit.groundMapEyebrow}
          title={t.visit.groundMapTitle}
          calligraphyAccent="میلہ کرسال گراؤنڈ کا انٹرایکٹو نقشہ"
          description={t.visit.groundMapDesc}
        />
        <div className="mt-12">
          <InteractiveGroundMap />
        </div>
      </section>

      {/* ───────────── GOOGLE MAPS & WHATSAPP LOCATION SHARE ───────────── */}
      <section className="section relative isolate overflow-hidden bg-secondary/[0.04]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t.visit.googleMapEyebrow}
            title={t.visit.googleMapTitle}
            calligraphyAccent="کرسال، تحصیل و ضلع چکوال"
            description={pick(siteConfig.location.address)}
          />
          <Reveal>
            <div className="card mt-12 overflow-hidden p-2 sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-primary/10 sm:aspect-[16/8]">
                <iframe
                  title="Google Map pinned to Karsal, Tehsil Chakwal"
                  src={mapEmbedUrl}
                  className="absolute inset-0 size-full border-0"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
                <p className="text-sm text-muted">
                  <span className="font-semibold text-secondary">{t.visit.coordinatesLabel}:</span>{" "}
                  <span className="font-ui" dir="ltr">
                    {lat}° N, {lng}° E
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={directionsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary !py-2.5 text-sm"
                  >
                    <Navigation className="size-4" aria-hidden />
                    {t.visit.getDirections}
                  </a>
                  <a
                    href={mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline !py-2.5 text-sm"
                  >
                    {t.visit.openGoogleMaps}
                    <ExternalLink className="size-4" aria-hidden />
                  </a>
                  <WhatsAppButton
                    href={getLocationWhatsAppUrl(locale)}
                    label={t.visit.shareLocationWhatsApp}
                    className="!py-2.5 text-sm"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────────── M-2 BALKASSAR ROUTE DIRECTIONS ───────────── */}
      <section className="section container-page">
        <SectionHeading
          eyebrow={t.visit.routesEyebrow}
          title={t.visit.routesTitle}
          calligraphyAccent="ایم ٹو موٹروے بلکسر انٹرچینج"
          description={t.visit.routesDesc}
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {routes.map((route, i) => (
            <Reveal key={route.id} delay={i * 90}>
              <article className="card flex h-full flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                      {t.visit.fromLabel}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-secondary">{pick(route.from)}</h3>
                  </div>
                  <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-accent">
                    {pick(route.time)}
                  </span>
                </div>
                <ol className="mt-6 space-y-4">
                  {route.steps[locale].map((step, n) => (
                    <li key={n} className="flex gap-3 text-sm leading-relaxed text-text/90">
                      <span className="font-ui grid size-6 shrink-0 place-items-center rounded-full border border-accent bg-bg text-xs font-bold text-secondary">
                        {n + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted">{t.visit.routesNote}</p>
      </section>

      {/* ───────────── VISITOR FACILITIES ───────────── */}
      <section className="section relative isolate overflow-hidden bg-secondary/[0.04]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t.visit.facilitiesEyebrow}
            title={t.visit.facilitiesTitle}
            calligraphyAccent="زائرین اور مہمانوں کے لیے سہولیات"
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {facilities.map(({ icon: Icon, title, body }, i) => (
              <li key={title.en}>
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="card h-full p-6">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary/12 text-primary">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-secondary">{pick(title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{pick(body)}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────────── OFFLINE EMERGENCY CONTACTS & ORGANIZER FORM ───────────── */}
      <section id="contact" className="section container-page">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <SectionHeading
              align="left"
              eyebrow={t.visit.emergencyEyebrow}
              title={t.visit.emergencyTitle}
              calligraphyAccent="منتظمین اور ہنگامی رابطے"
              description={t.visit.emergencyDesc}
            />

            <div className="card space-y-4 border-2 border-accent p-5">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {t.visit.organizerDesk}
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.organizerPhone.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="font-ui text-base font-bold text-secondary hover:text-primary"
                  >
                    {siteConfig.contact.organizerPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-accent/25 pt-3.5">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {t.visit.securityHelpline}
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.securityHelpline.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="font-ui text-base font-bold text-secondary hover:text-primary"
                  >
                    {siteConfig.contact.securityHelpline}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-accent/25 pt-3.5">
                <Stethoscope className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {t.visit.medicalAidDesk}
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.medicalDesk.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="font-ui text-base font-bold text-secondary hover:text-primary"
                  >
                    {siteConfig.contact.medicalDesk}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-accent/25 pt-3.5">
                <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {t.visit.emailLabel}
                  </p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="font-ui text-sm font-semibold text-primary hover:underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {t.visit.contactEyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-secondary">{t.visit.contactTitle}</h2>
              <p className="mt-2 text-sm text-muted">{t.visit.contactDesc}</p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
