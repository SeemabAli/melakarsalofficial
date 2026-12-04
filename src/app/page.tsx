import { HomeView } from "@/components/HomeView";
import { getPopularVideos } from "@/lib/youtube";

export const revalidate = 3600;

export default async function HomePage() {
  const popularVideos = await getPopularVideos(6);
  return <HomeView popularVideos={popularVideos} />;
}
``