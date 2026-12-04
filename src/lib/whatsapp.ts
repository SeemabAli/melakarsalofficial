import type { Artist } from "@/data/artists";
import type { PosterItem } from "@/data/posters";
import type { FestivalDay } from "@/data/schedule";
import { siteConfig } from "@/lib/site";
import type { Locale } from "@/types/i18n";

export function buildWhatsAppShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function getFestivalWhatsAppUrl(locale: Locale): string {
  const url = siteConfig.url;
  const messages: Record<Locale, string> = {
    en: `✨ Mela Karsal Official (${siteConfig.year})\nDarbar Pir Wilayat Shah — Annual Urs, Mehfil-e-Mausiqi & Traditional Rural Sports\n📍 Karsal, Tehsil Chakwal (via M-2 Balkassar Interchange)\nExplore schedule, live updates & ground map: ${url}`,
    ur: `✨ میلہ کرسال آفیشل (${siteConfig.year})\nدربار پیر ولایت شاہ — سالانہ عرسِ مبارک، محفلِ موسیقی اور روایتی دیہی کھیل\n📍 کرسال، تحصیل چکوال (بذریعہ ایم ٹو بلکسر انٹرچینج)\nمکمل شیڈول، ویڈیوز اور گراؤنڈ نقشہ دیکھیں: ${url}`,
    hi: `✨ मेला करसाल ऑफ़िशियल (${siteConfig.year})\nदरबार पीर विलायत शाह — वार्षिक उर्स, महफ़िल-ए-मौसीक़ी और पारंपरिक ग्रामीण खेल\n📍 करसाल, तहसील चकवाल (M-2 बलकसर इंटरचेंज मार्ग)\nकार्यक्रम, वीडियो और ग्राउंड नक्शा देखें: ${url}`,
  };
  return buildWhatsAppShareUrl(messages[locale]);
}

export function getDayScheduleWhatsAppUrl(day: FestivalDay, dayArtists: Artist[], locale: Locale): string {
  const url = `${siteConfig.url}/events`;
  const ursLines = day.urs.map((item) => `• ${item.time} — ${item.title[locale]}`).join("\n");
  const musicLines = day.music.map((item) => `• ${item.time} — ${item.title[locale]}`).join("\n");
  const sportsLines = day.sports.map((item) => `• ${item.time} — ${item.title[locale]}`).join("\n");
  const artistLines = dayArtists
    .map((a) => `• ${a.stageTime} — ${a.name[locale]} (${a.style[locale]})`)
    .join("\n");

  if (locale === "ur") {
    return buildWhatsAppShareUrl(
      `🌙 میلہ کرسال — ${day.label.ur} (${day.theme.ur})\n\n🕌 عرس کی تقریبات:\n${ursLines}\n\n🎵 محفلِ موسیقی:\n${musicLines}${artistLines ? `\n\n🎤 فنکار:\n${artistLines}` : ""}\n\n🏇 دیہی کھیل:\n${sportsLines}\n\n📍 کرسال، تحصیل چکوال\n🔗 مکمل تفصیلات: ${url}`,
    );
  }
  if (locale === "hi") {
    return buildWhatsAppShareUrl(
      `🌙 मेला करसाल — ${day.label.hi} (${day.theme.hi})\n\n🕌 उर्स अनुष्ठान:\n${ursLines}\n\n🎵 महफ़िल-ए-मौसीक़ी:\n${musicLines}${artistLines ? `\n\n🎤 कलाकार:\n${artistLines}` : ""}\n\n🏇 ग्रामीण खेल:\n${sportsLines}\n\n📍 करसाल, तहसील चकवाल\n🔗 पूरा कार्यक्रम: ${url}`,
    );
  }
  return buildWhatsAppShareUrl(
    `🌙 Mela Karsal — ${day.label.en}: ${day.theme.en}\n\n🕌 Urs Ceremonies:\n${ursLines}\n\n🎵 Mehfil-e-Mausiqi:\n${musicLines}${artistLines ? `\n\n🎤 Featured Artists:\n${artistLines}` : ""}\n\n🏇 Rural Sports:\n${sportsLines}\n\n📍 Karsal, Tehsil Chakwal\n🔗 Full schedule: ${url}`,
  );
}

export function getArtistWhatsAppUrl(artist: Artist, locale: Locale): string {
  const url = `${siteConfig.url}/events#artists`;
  if (locale === "ur") {
    return buildWhatsAppShareUrl(
      `🎤 محفلِ موسیقی — میلہ کرسال\nفنکار: ${artist.name.ur}\nگھرانہ / انداز: ${artist.gharana.ur}\nوقت: ${artist.nightLabel.ur} · ${artist.stageTime}\n📍 مرکزی پنڈال، کرسال شریف، چکوال\n🔗 ${url}`,
    );
  }
  if (locale === "hi") {
    return buildWhatsAppShareUrl(
      `🎤 महफ़िल-ए-मौसीक़ी — मेला करसाल\nकलाकार: ${artist.name.hi}\nघराना / शैली: ${artist.gharana.hi}\nसमय: ${artist.nightLabel.hi} · ${artist.stageTime}\n📍 मुख्य पंडाल, करसाल शरीफ़, चकवाल\n🔗 ${url}`,
    );
  }
  return buildWhatsAppShareUrl(
    `🎤 Mehfil-e-Mausiqi — Mela Karsal\nArtist: ${artist.name.en}\nTradition: ${artist.gharana.en}\nStage Time: ${artist.nightLabel.en} · ${artist.stageTime}\n📍 Main Pandal, Karsal Sharif, Chakwal\n🔗 ${url}`,
  );
}

export function getPosterWhatsAppUrl(poster: PosterItem, locale: Locale): string {
  const url = `${siteConfig.url}/media#posters`;
  if (locale === "ur") {
    return buildWhatsAppShareUrl(
      `🖼️ ${poster.title.ur}\nمیلہ کرسال آفیشل کا ایچ ڈی پوسٹر ڈاؤن لوڈ اور شیئر کریں:\n🔗 ${url}`,
    );
  }
  if (locale === "hi") {
    return buildWhatsAppShareUrl(
      `🖼️ ${poster.title.hi}\nमेला करसाल ऑफ़िशियल का एचडी पोस्टर डाउनलोड और शेयर करें:\n🔗 ${url}`,
    );
  }
  return buildWhatsAppShareUrl(
    `🖼️ ${poster.title.en}\nDownload & share official Mela Karsal HD posters:\n🔗 ${url}`,
  );
}

export function getLocationWhatsAppUrl(locale: Locale): string {
  const { lat, lng } = siteConfig.location;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const visitUrl = `${siteConfig.url}/visit`;

  if (locale === "ur") {
    return buildWhatsAppShareUrl(
      `📍 میلہ کرسال — دربار پیر ولایت شاہ\nپتہ: کرسال، تحصیل و ضلع چکوال، پنجاب\n🛣️ راستہ: ایم ٹو موٹروے (بلکسر انٹرچینج)\n🗺️ گوگل میپس: ${mapsUrl}\n🧭 گراؤنڈ نقشہ اور رہنمائی: ${visitUrl}`,
    );
  }
  if (locale === "hi") {
    return buildWhatsAppShareUrl(
      `📍 मेला करसाल — दरबार पीर विलायत शाह\nपता: करसाल, तहसील व ज़िला चकवाल, पंजाब\n🛣️ मार्ग: M-2 मोटरवे (बलकसर इंटरचेंज)\n🗺️ गूगल मैप्स: ${mapsUrl}\n🧭 ग्राउंड नक्शा व यात्रा गाइड: ${visitUrl}`,
    );
  }
  return buildWhatsAppShareUrl(
    `📍 Mela Karsal — Darbar Pir Wilayat Shah\nAddress: Karsal, Tehsil & District Chakwal, Punjab\n🛣️ Route: M-2 Motorway (Balkassar Interchange)\n🗺️ Google Maps: ${mapsUrl}\n🧭 Interactive Ground Map & Guide: ${visitUrl}`,
  );
}
