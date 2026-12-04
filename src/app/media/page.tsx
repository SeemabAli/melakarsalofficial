import type { Metadata } from "next";
import { MediaView } from "@/components/MediaView";
import {
  getLatestVideos,
  getMehfilVideos,
  getPopularVideos,
  isYouTubeConfigured,
} from "@/lib/youtube";

export const metadata: Metadata = {
  title: "Media Hub & Official Posters",
  description:
    "Watch Mela Karsal Official YouTube videos (Most Popular, Latest Uploads, Mehfil-e-Mausiqi) and download HD Mela Karsal posters and WhatsApp Status wallpapers.",
};

export const revalidate = 3600;

export default async function MediaPage() {
  const [popular, latest, mehfil] = await Promise.all([
    getPopularVideos(8),
    getLatestVideos(8),
    getMehfilVideos(8),
  ]);

  return (
    <MediaView
      popular={popular}
      latest={latest}
      mehfil={mehfil}
      isLiveConfigured={isYouTubeConfigured()}
    />
  );
}
