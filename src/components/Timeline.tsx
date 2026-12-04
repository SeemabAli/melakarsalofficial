"use client";

import { useState } from "react";
import {
  ChevronDown,
  Flag,
  Landmark,
  Music,
  Sparkles,
  Trophy,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import type { HeritageTimelineItem, HistoryTimelineIcon } from "@/data/history";

const icons: Record<HistoryTimelineIcon, LucideIcon> = {
  urs: Landmark,
  chadar: Flag,
  langar: Utensils,
  music: Music,
  sports: Trophy,
  heritage: Sparkles,
};

export function Timeline({ entries }: { entries: HeritageTimelineItem[] }) {
  const { pick, isUrdu } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(entries[0]?.id ?? null);

  return (
    <ol className="relative mx-auto max-w-4xl">
      <span
        aria-hidden
        className="absolute bottom-4 start-6 top-4 w-px bg-gradient-to-b from-accent/0 via-accent to-accent/0 md:start-1/2"
      />

      {entries.map((entry, index) => {
        const Icon = icons[entry.icon];
        const isOpen = openId === entry.id;
        const onSecondCol = index % 2 === 1;
        const panelId = `timeline-panel-${entry.id}`;

        return (
          <li key={entry.id} className="relative pb-10 last:pb-0">
            <Reveal delay={index * 60}>
              <div className="relative ps-16 md:grid md:grid-cols-2 md:gap-16 md:ps-0">
                <span
                  aria-hidden
                  className={`absolute start-6 top-5 z-10 grid size-12 -translate-x-1/2 rtl:translate-x-1/2 place-items-center rounded-full border-2 transition md:start-1/2 ${
                    isOpen
                      ? "border-accent bg-primary text-white shadow-lift"
                      : "border-accent bg-surface text-secondary"
                  }`}
                >
                  <Icon className="size-5" />
                </span>

                <div className={onSecondCol ? "md:col-start-2" : "md:col-start-1"}>
                  <div
                    className={`card overflow-hidden transition ${
                      isOpen ? "ring-2 ring-primary/40" : "hover:-translate-y-0.5"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : entry.id)}
                      className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-start"
                    >
                      <span>
                        <span className="inline-flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-primary">
                          <span className="rounded-full bg-primary/12 px-2.5 py-0.5 text-secondary">
                            {pick(entry.era)}
                          </span>
                          <span>{pick(entry.tag)}</span>
                        </span>
                        <span className="mt-2 block text-lg font-bold text-secondary">
                          {pick(entry.title)}
                        </span>
                        {!isUrdu && (
                          <Urdu tight className="block text-lg text-primary">
                            {entry.title.ur}
                          </Urdu>
                        )}
                      </span>
                      <ChevronDown
                        className={`mt-1 size-5 shrink-0 text-accent transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-label={pick(entry.title)}
                      className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="space-y-3 border-t border-accent/30 px-5 pb-5 pt-4 text-sm leading-relaxed text-muted">
                          <p className="font-medium text-text">{pick(entry.summary)}</p>
                          <p>{pick(entry.detail)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
