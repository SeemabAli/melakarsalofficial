import type { Metadata } from "next";
import { EventsExplorer } from "@/components/EventsExplorer";

export const metadata: Metadata = {
  title: "Events, Schedule & Artists",
  description:
    "Interactive 3-day schedule for Mela Karsal: Urs ceremonies, Mehfil-e-Mausiqi artists lineup with video previews, Kabaddi & Neza Bazi, and WhatsApp schedule sharing.",
};

export default function EventsPage() {
  return <EventsExplorer />;
}
