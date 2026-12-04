"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, X } from "lucide-react";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { formatViews } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import type { Video } from "@/types/video";

interface VideoModalProps {
  video: Video | null;
  onClose: () => void;
}

/** Inline lightbox player for both regular YouTube videos and live streams. */
export function VideoModal({ video, onClose }: VideoModalProps) {
  const { t } = useLanguage();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!video) return;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [video, onClose]);

  if (!video) return null;

  const watchUrl = video.isFallback
    ? siteConfig.youtubeUrl
    : `https://www.youtube.com/watch?v=${video.id}`;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        className="absolute inset-0 bg-[#04161d]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      <div
        ref={dialogRef}
        className="relative w-full max-w-4xl animate-modal-in overflow-hidden rounded-2xl border border-accent/60 bg-secondary shadow-lift"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.common.close}
          className="absolute end-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
        >
          <X className="size-5" />
        </button>

        <div className="relative aspect-video w-full bg-black">
          {video.isFallback ? (
            <div className="hero-backdrop absolute inset-0 grid place-items-center p-6 text-center text-white">
              <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.25 }} />
              <div className="relative max-w-md">
                {video.isLive && (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <span className="size-2 rounded-full bg-white animate-live-pulse" aria-hidden />
                    {t.live.badge}
                  </span>
                )}
                <Urdu as="p" tight className="text-4xl text-accent">
                  {siteConfig.brandShort.ur}
                </Urdu>
                <p className="font-ui mt-3 text-lg font-semibold">{video.title}</p>
                <p className="font-ui mt-2 text-sm text-white/80">
                  Add <code className="rounded bg-black/30 px-1.5 py-0.5">YOUTUBE_API_KEY</code> and{" "}
                  <code className="rounded bg-black/30 px-1.5 py-0.5">YOUTUBE_CHANNEL_ID</code> in{" "}
                  <code className="rounded bg-black/30 px-1.5 py-0.5">.env.local</code> to play live
                  channel streams and uploads directly here.
                </p>
              </div>
            </div>
          ) : (
            <iframe
              key={video.id}
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          )}
        </div>

        <div className="flex flex-col gap-3 p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="min-w-0">
            <h2 className="font-ui line-clamp-2 text-base font-semibold sm:text-lg">{video.title}</h2>
            <p className="font-ui mt-1 text-xs text-white/70">
              {video.channelTitle}
              {video.viewCount > 0 ? ` · ${formatViews(video.viewCount)} ${t.common.views}` : ""}
            </p>
          </div>
          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold shrink-0 !px-4 !py-2 text-sm"
          >
            {video.isFallback ? t.common.visitChannel : t.common.watchOnYouTube}
            <ExternalLink className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}
