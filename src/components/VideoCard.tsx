"use client";

import Image from "next/image";
import { Eye, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { formatDuration, formatViews, timeAgo } from "@/lib/format";
import type { Video } from "@/types/video";

interface VideoCardProps {
  video: Video;
  onSelect: (video: Video) => void;
  rank?: number;
  priority?: boolean;
}

export function VideoCard({ video, onSelect, rank, priority = false }: VideoCardProps) {
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => onSelect(video)}
      aria-label={`${t.common.watchPerformance}: ${video.title}`}
      className="group card flex h-full w-full cursor-pointer flex-col overflow-hidden text-start transition duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-secondary">
        {video.thumbnail ? (
          <Image
            src={video.thumbnail}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            priority={priority}
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="hero-backdrop absolute inset-0">
            <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.3 }} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

        <span className="absolute inset-0 grid place-items-center">
          <span className="grid size-14 place-items-center rounded-full bg-white/90 text-secondary shadow-lift transition duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-white">
            <Play className="ms-0.5 size-6 fill-current rtl:rotate-180" />
          </span>
        </span>

        {rank !== undefined && (
          <span className="font-ui absolute start-3 top-3 grid size-8 place-items-center rounded-full bg-accent text-sm font-bold text-[#1b1403] shadow-card">
            {rank}
          </span>
        )}
        {video.isFallback && (
          <span className="absolute end-3 top-3 rounded-full bg-black/55 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-white backdrop-blur">
            {t.common.sampleTag}
          </span>
        )}
        {video.durationSeconds > 0 && (
          <span className="font-ui absolute bottom-3 end-3 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-medium tabular-nums text-white">
            {formatDuration(video.durationSeconds)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-ui line-clamp-2 text-base font-semibold leading-snug text-secondary">
          {video.title}
        </h3>
        <p className="font-ui mt-auto flex flex-wrap items-center gap-2 pt-1 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Eye className="size-3.5" aria-hidden />
            {formatViews(video.viewCount)} {t.common.views}
          </span>
          <span aria-hidden>•</span>
          <time dateTime={video.publishedAt}>{timeAgo(video.publishedAt)}</time>
        </p>
      </div>
    </button>
  );
}
