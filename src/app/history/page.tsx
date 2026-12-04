import type { Metadata } from "next";
import { HistoryView } from "@/components/HistoryView";

export const metadata: Metadata = {
  title: "History, Heritage & Current Custodian",
  description:
    "Complete history of Karsal in Tehsil Chakwal, Darbar Pir Wilayat Shah, birthplace of Hazrat Bari Imam, Kassar heritage, timeline, and the Current Custodian spotlight.",
};

export default function HistoryPage() {
  return <HistoryView />;
}
