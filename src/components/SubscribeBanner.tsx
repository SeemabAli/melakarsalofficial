"use client";

import { Bell } from "lucide-react";
import { YoutubeIcon } from "@/components/BrandIcons";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/lib/site";

export function SubscribeBanner() {
  const { t, isUrdu } = useLanguage();
  const subscribeUrl = `${siteConfig.youtubeUrl}${siteConfig.youtubeUrl.includes("?") ? "&" : "?"}sub_confirmation=1`;

  return (
    <section aria-label={t.media.subscribeTitle} className="container-page">
      <div className="hero-backdrop relative isolate overflow-hidden rounded-3xl border-2 border-accent px-6 py-10 text-white shadow-lift sm:px-12 sm:py-12">
        <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.2 }} />
        <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-start">
          <div className="flex flex-col items-center gap-5 md:flex-row">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white text-[#e00] shadow-lift">
              <YoutubeIcon className="size-9" />
            </span>
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">{t.media.subscribeTitle}</h2>
              {!isUrdu && (
                <Urdu as="p" tight className="mt-1 text-xl text-accent">
                  میلہ کرسال آفیشل یوٹیوب چینل
                </Urdu>
              )}
              <p className="mt-2 max-w-xl text-sm text-white/85">{t.media.subscribeDesc}</p>
            </div>
          </div>
          <a
            href={subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold shrink-0 !px-7 !py-3.5"
          >
            <Bell className="size-5" aria-hidden />
            {t.media.subscribeButton}
          </a>
        </div>
      </div>
    </section>
  );
}
