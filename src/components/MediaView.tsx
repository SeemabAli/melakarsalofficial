"use client";

import { useState } from "react";
import { Clock, Flame, Info, Music } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PosterGallery } from "@/components/PosterGallery";
import { SubscribeBanner } from "@/components/SubscribeBanner";
import { VideoGallery } from "@/components/VideoGallery";
import { useLanguage } from "@/context/LanguageContext";
import type { Video } from "@/types/video";

interface MediaViewProps {
  popular: Video[];
  latest: Video[];
  mehfil: Video[];
  isLiveConfigured: boolean;
}

type MediaTabId = "popular" | "latest" | "mehfil";

export function MediaView({ popular, latest, mehfil, isLiveConfigured }: MediaViewProps) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<MediaTabId>("popular");

  const tabs = [
    { id: "popular" as const, label: t.media.tabPopular, icon: Flame },
    { id: "latest" as const, label: t.media.tabLatest, icon: Clock },
    { id: "mehfil" as const, label: t.media.tabMehfil, icon: Music },
  ];

  const activeVideos = tab === "popular" ? popular : tab === "latest" ? latest : mehfil;

  return (
    <>
      <PageHeader
        eyebrow={t.media.eyebrow}
        title={t.media.title}
        calligraphyAccent="میلہ کرسال ویڈیو آرکائیو اور پوسٹرز"
        description={t.media.description}
      />

      <section className="section container-page">
        {!isLiveConfigured && (
          <p
            role="note"
            className="mx-auto mb-10 flex max-w-2xl items-start gap-3 rounded-xl border border-accent/50 bg-surface px-5 py-4 text-sm text-muted"
          >
            <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span>{t.media.sampleNotice}</span>
          </p>
        )}

        <div role="tablist" aria-label={t.media.title} className="flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-accent/50 bg-surface p-1.5 shadow-card sm:rounded-full">
            {tabs.map(({ id, label, icon: Icon }) => {
              const selected = tab === id;
              return (
                <button
                  key={id}
                  role="tab"
                  id={`media-tab-${id}`}
                  aria-selected={selected}
                  aria-controls="media-panel"
                  onClick={() => setTab(id)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition sm:px-5 sm:py-2.5 ${
                    selected ? "bg-secondary text-white shadow-card" : "text-text hover:bg-primary/10"
                  }`}
                >
                  <Icon className="size-4" aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="media-panel"
          role="tabpanel"
          aria-labelledby={`media-tab-${tab}`}
          key={tab}
          className="mt-10 animate-fade-up"
        >
          <VideoGallery videos={activeVideos} showRank={tab === "popular"} priorityCount={3} />
        </div>
      </section>

      <div className="py-4">
        <SubscribeBanner />
      </div>

      <PosterGallery />
    </>
  );
}
