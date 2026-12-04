"use client";

import { useCallback, useState } from "react";
import { Play, X } from "lucide-react";
import { VideoModal } from "@/components/VideoModal";
import { useLanguage } from "@/context/LanguageContext";
import type { LiveStreamInfo, Video } from "@/types/video";

/**
 * Automatically renders a pulsing live-stream alert bar across all pages when
 * `checkLiveStream()` finds an active broadcast, and hides completely when offline.
 */
export function LiveStreamBanner({ stream }: { stream: LiveStreamInfo | null }) {
  const { t } = useLanguage();
  const [dismissed, setDismissed] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const closeModal = useCallback(() => setModalOpen(false), []);

  if (!stream || !stream.isLive || dismissed) return null;

  const liveVideo: Video = {
    id: stream.videoId,
    title: stream.title,
    description: t.live.headline,
    thumbnail: stream.thumbnail,
    channelTitle: stream.channelTitle,
    publishedAt: stream.startedAt ?? new Date().toISOString(),
    viewCount: 0,
    durationSeconds: 0,
    isFallback: stream.isFallback,
    isLive: true,
  };

  return (
    <>
      <div
        role="region"
        aria-label={t.live.headline}
        className="relative z-[55] border-b border-accent/60 bg-gradient-to-r from-[#8b1420] via-[#b91c1c] to-[#8b1420] text-white"
      >
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs sm:text-sm">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[0.7rem] font-bold tracking-wider uppercase">
              <span className="size-2 rounded-full bg-red-300 animate-live-pulse" aria-hidden />
              {t.live.badge}
            </span>
            <p className="truncate font-semibold">{t.live.headline}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1 text-xs font-bold text-[#1b1403] transition hover:bg-white"
            >
              <Play className="size-3.5 fill-current" aria-hidden />
              {t.live.watchLive}
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.live.dismiss}
              className="grid size-7 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <VideoModal video={modalOpen ? liveVideo : null} onClose={closeModal} />
    </>
  );
}
