import type { Metadata } from "next";
import { VisitView } from "@/components/VisitView";

export const metadata: Metadata = {
  title: "Visit, Interactive Ground Map & Directions",
  description:
    "Interactive Mela Karsal ground map with 6 clickable zones, Google Maps for Karsal Chakwal (33.0046, 72.5838), M-2 Balkassar Interchange driving routes, facilities, and offline emergency contacts.",
};

export default function VisitPage() {
  return <VisitView />;
}
