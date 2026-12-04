import type { Metadata, Viewport } from "next";
import { Noto_Nastaliq_Urdu, Noto_Sans_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { LiveStreamBanner } from "@/components/LiveStreamBanner";
import { Navbar } from "@/components/Navbar";
import { ServiceWorkerRegistrar } from "@/components/ServiceWorkerRegistrar";
import { LanguageProvider } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site";
import { checkLiveStream } from "@/lib/youtube";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});

const notoNastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ur",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  manifest: "/manifest.json",
  title: {
    default: `${siteConfig.name.en} | ${siteConfig.brandShort.ur} · ${siteConfig.brandShort.hi}`,
    template: `%s | ${siteConfig.name.en}`,
  },
  description: siteConfig.description,
  keywords: [
    "Mela Karsal",
    "میلہ کرسال",
    "मेला करसाल",
    "Karsal Chakwal",
    "Darbar Pir Wilayat Shah",
    "Bari Imam",
    "Mehfil-e-Mausiqi",
    "Kabaddi",
    "Neza Bazi",
  ],
  appleWebApp: {
    capable: true,
    title: "Mela Karsal",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    siteName: siteConfig.name.en,
    title: `${siteConfig.name.en} | ${siteConfig.brandShort.ur}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/mela-karsal-banner.jpg",
        width: 1024,
        height: 169,
        alt: siteConfig.name.en,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0B4F6C",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const liveStream = await checkLiveStream();

  return (
    <html
      lang="en"
      dir="ltr"
      data-lang="en"
      className={`${plusJakarta.variable} ${notoNastaliq.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-dvh flex-col">
        <LanguageProvider>
          <a
            href="#main"
            className="sr-only z-[200] rounded-full bg-secondary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
          >
            Skip to content
          </a>
          <LiveStreamBanner stream={liveStream} />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <ServiceWorkerRegistrar />
        </LanguageProvider>
      </body>
    </html>
  );
}
