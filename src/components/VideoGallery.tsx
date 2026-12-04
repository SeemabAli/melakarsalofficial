"use client";

import { useCallback, useState } from "react";
import { VideoCard } from "@/components/VideoCard";
import { VideoModal } from "@/components/VideoModal";
import type { Video } from "@/types/video";

interface VideoGalleryProps {
  videos: Video[];
  /** Show 1..n rank badges (for "most popular" lists). */
  showRank?: boolean;
  /** Number of leading cards to eager-load. */
  priorityCount?: number;
}

/** Responsive grid of VideoCards + the shared lightbox. */
export function VideoGallery({ videos, showRank = false, priorityCount = 0 }: VideoGalleryProps) {
  const [active, setActive] = useState<Video | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => (
          <li key={video.id}>
            <VideoCard
              video={video}
              onSelect={setActive}
              rank={showRank ? index + 1 : undefined}
              priority={index < priorityCount}
            />
          </li>
        ))}
      </ul>
      <VideoModal video={active} onClose={close} />
    </>
  );
}
