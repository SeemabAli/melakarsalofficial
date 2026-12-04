import "server-only";

import { cache } from "react";
import { parseIsoDuration } from "@/lib/format";
import type { LiveStreamInfo, Video, VideoCategory } from "@/types/video";

/**
 * Server-side YouTube Data API v3 integration with Next.js ISR caching
 * and realistic fallback sample data so the UI renders immediately without keys.
 */

const API_BASE = "https://www.googleapis.com/youtube/v3";
const VIDEO_REVALIDATE_SECONDS = 3600;
const LIVE_REVALIDATE_SECONDS = 300;
const POOL_SIZE = 8;

interface SearchItem {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    channelTitle?: string;
    publishedAt?: string;
    thumbnails?: Record<string, { url: string } | undefined>;
  };
}

interface SearchListResponse {
  items?: SearchItem[];
}

interface VideosListResponse {
  items?: {
    id: string;
    snippet?: {
      title?: string;
      description?: string;
      channelTitle?: string;
      publishedAt?: string;
      thumbnails?: Record<string, { url: string } | undefined>;
    };
    contentDetails?: { duration?: string };
    statistics?: { viewCount?: string };
    status?: { embeddable?: boolean };
  }[];
}

function getConfig(): { apiKey: string; channelId: string } | null {
  const apiKey = process.env.YOUTUBE_API_KEY?.trim();
  const channelId = process.env.YOUTUBE_CHANNEL_ID?.trim();
  if (!apiKey || !channelId) return null;
  return { apiKey, channelId };
}

export function isYouTubeConfigured(): boolean {
  return getConfig() !== null;
}

async function youtubeGet<T>(
  endpoint: "search" | "videos",
  params: Record<string, string>,
  apiKey: string,
  revalidate: number,
): Promise<T> {
  const url = new URL(`${API_BASE}/${endpoint}`);
  for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
  url.searchParams.set("key", apiKey);

  const res = await fetch(url, { next: { revalidate } });
  if (!res.ok) {
    throw new Error(`YouTube API ${endpoint} failed: ${res.status} ${res.statusText}`);
  }
  return (await res.json()) as T;
}

async function hydrateVideos(ids: string[], apiKey: string, category?: VideoCategory): Promise<Video[]> {
  if (ids.length === 0) return [];

  const data = await youtubeGet<VideosListResponse>(
    "videos",
    { part: "snippet,statistics,contentDetails,status", id: ids.join(",") },
    apiKey,
    VIDEO_REVALIDATE_SECONDS,
  );

  const videos: Video[] = [];
  for (const item of data.items ?? []) {
    if (item.status?.embeddable === false) continue;
    const thumbs = item.snippet?.thumbnails ?? {};
    videos.push({
      id: item.id,
      title: item.snippet?.title ?? "Untitled video",
      description: item.snippet?.description ?? "",
      thumbnail:
        thumbs.maxres?.url ?? thumbs.high?.url ?? thumbs.medium?.url ?? thumbs.default?.url ?? "",
      channelTitle: item.snippet?.channelTitle ?? "Mela Karsal Official",
      publishedAt: item.snippet?.publishedAt ?? new Date(0).toISOString(),
      viewCount: Number(item.statistics?.viewCount ?? 0),
      durationSeconds: parseIsoDuration(item.contentDetails?.duration ?? ""),
      category,
    });
  }

  const order = new Map(ids.map((id, i) => [id, i]));
  return videos.sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0));
}

/**
 * 1. Automatic Live Stream check (`revalidate: 300`).
 * Returns null whenever offline or unconfigured so the Live Alert Bar hides automatically.
 * Set YOUTUBE_DEMO_LIVE=true in `.env.local` to preview the live bar locally.
 */
export const checkLiveStream = cache(async (): Promise<LiveStreamInfo | null> => {
  if (process.env.YOUTUBE_DEMO_LIVE === "true") {
    return {
      isLive: true,
      videoId: "demo-live-stream",
      title: "Live from Mela Karsal — Mehfil-e-Mausiqi Main Pandal",
      thumbnail: "",
      channelTitle: "Mela Karsal Official",
      startedAt: new Date().toISOString(),
      isFallback: true,
    };
  }

  const config = getConfig();
  if (!config) return null;

  try {
    const data = await youtubeGet<SearchListResponse>(
      "search",
      {
        part: "snippet",
        channelId: config.channelId,
        eventType: "live",
        type: "video",
        maxResults: "1",
      },
      config.apiKey,
      LIVE_REVALIDATE_SECONDS,
    );

    const item = data.items?.[0];
    const videoId = item?.id?.videoId;
    if (!videoId) return null;

    const thumbs = item.snippet?.thumbnails ?? {};
    return {
      isLive: true,
      videoId,
      title: item.snippet?.title ?? "Live Now from Mela Karsal — Mehfil-e-Mausiqi",
      thumbnail: thumbs.high?.url ?? thumbs.medium?.url ?? thumbs.default?.url ?? "",
      channelTitle: item.snippet?.channelTitle ?? "Mela Karsal Official",
      startedAt: item.snippet?.publishedAt,
    };
  } catch (error) {
    console.error("[youtube] live stream check failed:", error);
    return null;
  }
});

/**
 * 2. Automatic Popular Videos (`order=viewCount`, `revalidate: 3600`).
 */
const loadPopular = cache(async (): Promise<Video[]> => {
  const config = getConfig();
  if (!config) return [...FALLBACK_VIDEOS].sort((a, b) => b.viewCount - a.viewCount);

  try {
    const search = await youtubeGet<SearchListResponse>(
      "search",
      {
        part: "snippet",
        channelId: config.channelId,
        order: "viewCount",
        type: "video",
        maxResults: String(POOL_SIZE),
      },
      config.apiKey,
      VIDEO_REVALIDATE_SECONDS,
    );
    const ids = (search.items ?? []).flatMap((i) => (i.id?.videoId ? [i.id.videoId] : []));
    const videos = await hydrateVideos(ids, config.apiKey);
    if (videos.length === 0) return [...FALLBACK_VIDEOS].sort((a, b) => b.viewCount - a.viewCount);
    return videos.sort((a, b) => b.viewCount - a.viewCount);
  } catch (error) {
    console.error("[youtube] popular videos failed, using fallback:", error);
    return [...FALLBACK_VIDEOS].sort((a, b) => b.viewCount - a.viewCount);
  }
});

/**
 * 3. Automatic Latest Uploads (`order=date`, `revalidate: 3600`).
 */
const loadLatest = cache(async (): Promise<Video[]> => {
  const config = getConfig();
  if (!config) return [...FALLBACK_VIDEOS].sort(byPublishedDesc);

  try {
    const search = await youtubeGet<SearchListResponse>(
      "search",
      {
        part: "snippet",
        channelId: config.channelId,
        order: "date",
        type: "video",
        maxResults: String(POOL_SIZE),
      },
      config.apiKey,
      VIDEO_REVALIDATE_SECONDS,
    );
    const ids = (search.items ?? []).flatMap((i) => (i.id?.videoId ? [i.id.videoId] : []));
    const videos = await hydrateVideos(ids, config.apiKey);
    if (videos.length === 0) return [...FALLBACK_VIDEOS].sort(byPublishedDesc);
    return videos.sort(byPublishedDesc);
  } catch (error) {
    console.error("[youtube] latest uploads failed, using fallback:", error);
    return [...FALLBACK_VIDEOS].sort(byPublishedDesc);
  }
});

/**
 * 4. Mehfil-e-Mausiqi curated/filtered videos (`revalidate: 3600`).
 */
const loadMehfil = cache(async (): Promise<Video[]> => {
  const config = getConfig();
  const fallbackMehfil = FALLBACK_VIDEOS.filter((v) => v.category === "mehfil");
  if (!config) return fallbackMehfil;

  try {
    const search = await youtubeGet<SearchListResponse>(
      "search",
      {
        part: "snippet",
        channelId: config.channelId,
        q: "Mehfil|Mausiqi|Qawwali|Sufi|Kalam|Folk|Raag",
        order: "viewCount",
        type: "video",
        maxResults: String(POOL_SIZE),
      },
      config.apiKey,
      VIDEO_REVALIDATE_SECONDS,
    );
    const ids = (search.items ?? []).flatMap((i) => (i.id?.videoId ? [i.id.videoId] : []));
    const videos = await hydrateVideos(ids, config.apiKey, "mehfil");
    if (videos.length === 0) return await loadPopular();
    return videos.sort((a, b) => b.viewCount - a.viewCount);
  } catch (error) {
    console.error("[youtube] mehfil videos failed, using fallback:", error);
    return fallbackMehfil;
  }
});

export async function getPopularVideos(limit = 6): Promise<Video[]> {
  return (await loadPopular()).slice(0, limit);
}

export async function getLatestVideos(limit = POOL_SIZE): Promise<Video[]> {
  return (await loadLatest()).slice(0, limit);
}

export async function getMehfilVideos(limit = POOL_SIZE): Promise<Video[]> {
  return (await loadMehfil()).slice(0, limit);
}

function byPublishedDesc(a: Video, b: Video): number {
  return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
}

const sample = (
  n: number,
  title: string,
  description: string,
  viewCount: number,
  durationSeconds: number,
  publishedAt: string,
  category: VideoCategory,
): Video => ({
  id: `placeholder-${n}`,
  title,
  description,
  thumbnail: "",
  channelTitle: "Mela Karsal Official",
  publishedAt,
  viewCount,
  durationSeconds,
  category,
  isFallback: true,
});

export const FALLBACK_VIDEOS: Video[] = [
  sample(
    1,
    "Mehfil-e-Mausiqi Grand Qawwali Night — Mela Karsal Official",
    "Full live recording of the Sufi Qawwali session at the Main Pandal in Karsal, Chakwal.",
    1_420_000,
    2940,
    "2026-01-12T19:30:00Z",
    "mehfil",
  ),
  sample(
    2,
    "Mela Karsal Official — Three-Day Urs & Festival Highlights",
    "Highlights from Darbar Pir Wilayat Shah Urs, Chadar Poshi, Langar, music nights and rural sports.",
    1_180_000,
    1124,
    "2026-01-18T10:00:00Z",
    "highlights",
  ),
  sample(
    3,
    "Classical Raag & Sufi Kalam — Late Night Mehfil-e-Mausiqi",
    "Traditional Punjabi classical vocalists performing Sufi kalam under the stars at Karsal.",
    895_000,
    2510,
    "2026-01-14T22:15:00Z",
    "mehfil",
  ),
  sample(
    4,
    "Kabaddi Championship Final — Mela Karsal Sports Arena",
    "Thrilling final match of the traditional circle-style Kabaddi tournament in Karsal, Chakwal.",
    674_000,
    1580,
    "2026-01-16T15:00:00Z",
    "sports",
  ),
  sample(
    5,
    "Neza Bazi (Tent Pegging) & Horse Show — Mela Karsal",
    "Riders from across Potohar and Dhani showcase traditional horsemanship and tent pegging.",
    532_000,
    985,
    "2026-01-17T14:20:00Z",
    "sports",
  ),
  sample(
    6,
    "Potohari Folk, Dhol & Algoza Night — Mehfil-e-Mausiqi",
    "Master folk musicians celebrate the melodic heritage of Chakwal and the Potohar plateau.",
    448_000,
    1760,
    "2026-01-15T21:00:00Z",
    "mehfil",
  ),
  sample(
    7,
    "Darbar Pir Wilayat Shah Urs — Chadar Poshi & Opening Dua",
    "Devotees gather in Karsal for the ceremonial Ghusl, Chadar Poshi procession and collective Dua.",
    392_000,
    1836,
    "2026-01-11T09:15:00Z",
    "urs",
  ),
  sample(
    8,
    "Ghazal & Khayal Recital — Mela Karsal Main Pandal",
    "An intimate late-night classical ghazal performance celebrating northern Punjab's gharana traditions.",
    318_000,
    2140,
    "2026-01-13T23:00:00Z",
    "mehfil",
  ),
  sample(
    9,
    "Community Langar & Hospitality at Karsal Sharif",
    "Inside the continuous Langar Khana serving thousands of pilgrims and guests throughout the Urs.",
    264_000,
    645,
    "2026-01-19T12:00:00Z",
    "urs",
  ),
  sample(
    10,
    "Sufi Dhamal & Finale Mehfil — Closing Night Mela Karsal",
    "The unforgettable closing night ensemble at the Mela Karsal Main Pandal.",
    229_000,
    1490,
    "2026-01-20T20:45:00Z",
    "mehfil",
  ),
];
