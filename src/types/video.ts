export type VideoCategory = "urs" | "mehfil" | "sports" | "highlights";

export interface Video {
  /** YouTube video id (or `placeholder-N` for sample fallback content). */
  id: string;
  title: string;
  description: string;
  /** Absolute thumbnail URL. Empty string => UI renders a branded heritage placeholder. */
  thumbnail: string;
  channelTitle: string;
  /** ISO-8601 publish date. */
  publishedAt: string;
  viewCount: number;
  /** Duration in whole seconds (0 for active live streams). */
  durationSeconds: number;
  category?: VideoCategory;
  /** True when this object is sample content rather than live YouTube API data. */
  isFallback?: boolean;
  /** True when opened from the active live-stream alert bar. */
  isLive?: boolean;
}

export interface LiveStreamInfo {
  isLive: boolean;
  videoId: string;
  title: string;
  thumbnail: string;
  channelTitle: string;
  startedAt?: string;
  isFallback?: boolean;
}
