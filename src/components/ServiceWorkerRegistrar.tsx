"use client";

import { useEffect, useState } from "react";
import { WifiOff } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

/**
 * Registers `public/sw.js` for offline PWA support and shows a subtle
 * status banner if the visitor loses signal at the festival grounds.
 */
export function ServiceWorkerRegistrar() {
  const { t } = useLanguage();
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);

    const handleOnline = () => setOffline(false);
    const handleOffline = () => setOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {
        // Ignore registration errors in environments without SW support.
      });
    }

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-x-3 bottom-3 z-[80] mx-auto flex max-w-2xl items-center justify-center gap-2.5 rounded-full border border-accent bg-secondary/95 px-4 py-2.5 text-center text-xs font-medium text-white shadow-lift backdrop-blur sm:text-sm"
    >
      <WifiOff className="size-4 shrink-0 text-accent" aria-hidden />
      <span>{t.offline.status}</span>
    </div>
  );
}
