"use client";

import Image from "next/image";
import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import { CalendarDays, Clock, Info, Landmark, MapPin, Mic2, Play, Swords } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { Urdu } from "@/components/Urdu";
import { VideoModal } from "@/components/VideoModal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { artists, type Artist } from "@/data/artists";
import { festivalDays, type FestivalDay, type ScheduleItem } from "@/data/schedule";
import { getArtistWhatsAppUrl, getDayScheduleWhatsAppUrl } from "@/lib/whatsapp";
import type { Video } from "@/types/video";

function ScheduleRow({ item }: { item: ScheduleItem }) {
  const { pick, isUrdu } = useLanguage();

  return (
    <li className="card flex gap-4 p-4 sm:p-5">
      <div className="flex w-24 shrink-0 flex-col items-start border-e border-accent/40 pe-4">
        <Clock className="size-4 text-primary" aria-hidden />
        <span className="font-ui mt-1 text-sm font-bold tabular-nums text-secondary">{item.time}</span>
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="font-semibold text-secondary">{pick(item.title)}</h4>
        {!isUrdu && (
          <Urdu as="p" tight className="text-base text-primary">
            {item.title.ur}
          </Urdu>
        )}
        <p className="mt-1 text-sm leading-relaxed text-muted">{pick(item.description)}</p>
        <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-secondary/80">
          <MapPin className="size-3.5 shrink-0 text-accent" aria-hidden />
          <span>{pick(item.venue)}</span>
        </p>
      </div>
    </li>
  );
}

function BlockHeading({ icon: Icon, title }: { icon: typeof Landmark; title: string }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-accent">
        <Icon className="size-5" aria-hidden />
      </span>
      <h3 className="text-xl font-bold text-secondary">{title}</h3>
      <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-accent/70 to-transparent" />
    </div>
  );
}

function ArtistCard({ artist, onWatch }: { artist: Artist; onWatch: (video: Video) => void }) {
  const { locale, t, pick, isUrdu } = useLanguage();

  return (
    <li className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
        <Image
          src={artist.image}
          alt={pick(artist.name)}
          fill
          unoptimized={artist.image.endsWith(".svg")}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="font-ui absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3 py-1 text-xs font-semibold text-accent backdrop-blur">
          <Clock className="size-3.5" aria-hidden />
          {artist.stageTime}
        </span>
        <span className="absolute end-3 top-3 rounded-full border border-accent/60 bg-secondary/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          {pick(artist.nightLabel)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h4 className="text-lg font-bold text-secondary">{pick(artist.name)}</h4>
        {!isUrdu && (
          <Urdu as="p" tight className="text-lg text-primary">
            {artist.name.ur}
          </Urdu>
        )}
        <p className="mt-1 text-xs font-semibold text-accent">{pick(artist.style)}</p>

        <dl className="mt-4 space-y-1.5 border-t border-accent/25 pt-3 text-xs">
          <div className="flex items-start justify-between gap-2">
            <dt className="text-muted">{t.events.gharanaLabel}</dt>
            <dd className="text-end font-semibold text-secondary">{pick(artist.gharana)}</dd>
          </div>
          <div className="flex items-start justify-between gap-2">
            <dt className="text-muted">{t.events.stageTimeLabel}</dt>
            <dd className="font-ui text-end font-semibold text-primary">{artist.stageTime}</dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          <button
            type="button"
            onClick={() => onWatch(artist.video)}
            className="btn btn-primary flex-1 !px-3.5 !py-2 text-xs"
          >
            <Play className="size-3.5 fill-current rtl:rotate-180" aria-hidden />
            {t.common.watchPerformance}
          </button>
          <WhatsAppButton
            href={getArtistWhatsAppUrl(artist, locale)}
            label={t.events.shareArtist}
            variant="outline"
            size="sm"
          />
        </div>
      </div>
    </li>
  );
}

export function EventsExplorer() {
  const { locale, t, pick, isUrdu } = useLanguage();
  const [activeId, setActiveId] = useState<FestivalDay["id"]>(festivalDays[0].id);
  const [artistScope, setArtistScope] = useState<"day" | "all">("all");
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const closeVideo = useCallback(() => setActiveVideo(null), []);
  const activeIndex = festivalDays.findIndex((d) => d.id === activeId);
  const day = festivalDays[activeIndex];
  const dayArtists = artists.filter((a) => a.dayId === day.id);
  const displayedArtists = artistScope === "day" ? dayArtists : artists;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = activeIndex;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % festivalDays.length;
    else if (e.key === "ArrowLeft") next = (activeIndex - 1 + festivalDays.length) % festivalDays.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = festivalDays.length - 1;
    else return;
    e.preventDefault();
    setActiveId(festivalDays[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <PageHeader
        eyebrow={t.events.eyebrow}
        title={t.events.title}
        calligraphyAccent="تین روزہ میلہ کرسال شیڈول"
        description={t.events.description}
      />

      <section className="section container-page">
        {/* Day selector tabs */}
        <div
          role="tablist"
          aria-label={t.events.eyebrow}
          onKeyDown={onKeyDown}
          className="mx-auto grid max-w-2xl grid-cols-3 gap-2 rounded-2xl border border-accent/50 bg-surface p-2 shadow-card"
        >
          {festivalDays.map((d, i) => {
            const selected = d.id === activeId;
            return (
              <button
                key={d.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${d.id}`}
                aria-selected={selected}
                aria-controls={`panel-${d.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(d.id)}
                className={`cursor-pointer rounded-xl px-3 py-3 text-center transition ${
                  selected ? "bg-secondary text-white shadow-card" : "text-text hover:bg-primary/10"
                }`}
              >
                <span className="block text-sm font-bold sm:text-base">{pick(d.label)}</span>
                {!isUrdu && (
                  <Urdu tight className={`block text-base ${selected ? "text-accent" : "text-primary"}`}>
                    {d.label.ur}
                  </Urdu>
                )}
              </button>
            );
          })}
        </div>

        {/* Active day schedule panel */}
        <div
          role="tabpanel"
          id={`panel-${day.id}`}
          aria-labelledby={`tab-${day.id}`}
          tabIndex={0}
          key={day.id}
          className="mt-12 animate-fade-up"
        >
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-accent/50 bg-surface p-6 text-center shadow-card sm:flex-row sm:text-start">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-bg px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-secondary">
                <CalendarDays className="size-3.5 text-primary" aria-hidden />
                {pick(day.dateLabel)}
              </p>
              <h2 className="mt-3 text-2xl font-bold text-secondary sm:text-3xl">{pick(day.theme)}</h2>
              {!isUrdu && (
                <Urdu as="p" tight className="text-xl text-primary">
                  {day.theme.ur}
                </Urdu>
              )}
            </div>
            <WhatsAppButton
              href={getDayScheduleWhatsAppUrl(day, dayArtists, locale)}
              label={t.events.shareDaySchedule}
              className="shrink-0"
            />
          </div>

          <section className="mt-12" aria-label={t.events.ursHeading}>
            <BlockHeading icon={Landmark} title={t.events.ursHeading} />
            <ul className="grid gap-4 lg:grid-cols-2">
              {day.urs.map((item) => (
                <ScheduleRow key={item.id} item={item} />
              ))}
            </ul>
          </section>

          <section className="mt-14" aria-label={t.events.musicHeading}>
            <BlockHeading icon={Mic2} title={t.events.musicHeading} />
            <ul className="grid gap-4 lg:grid-cols-2">
              {day.music.map((item) => (
                <ScheduleRow key={item.id} item={item} />
              ))}
            </ul>
          </section>

          <section className="mt-14" aria-label={t.events.sportsHeading}>
            <BlockHeading icon={Swords} title={t.events.sportsHeading} />
            <ul className="grid gap-4 lg:grid-cols-2">
              {day.sports.map((item) => (
                <ScheduleRow key={item.id} item={item} />
              ))}
            </ul>
          </section>
        </div>

        {/* Featured Artists & Performers Lineup */}
        <section id="artists" className="mt-20 border-t border-accent/35 pt-16">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow={t.events.artistsEyebrow}
              title={t.events.artistsTitle}
              calligraphyAccent="محفلِ موسیقی کے نامور فنکار"
              description={t.events.artistsDesc}
            />
            <div className="inline-flex rounded-full border border-accent/50 bg-surface p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setArtistScope("all")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  artistScope === "all" ? "bg-secondary text-white" : "text-secondary hover:bg-primary/10"
                }`}
              >
                {t.events.filterAllNights}
              </button>
              <button
                type="button"
                onClick={() => setArtistScope("day")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  artistScope === "day" ? "bg-secondary text-white" : "text-secondary hover:bg-primary/10"
                }`}
              >
                {t.events.filterSelectedDay} ({pick(day.label)})
              </button>
            </div>
          </div>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayedArtists.map((artist) => (
              <ArtistCard key={artist.id} artist={artist} onWatch={setActiveVideo} />
            ))}
          </ul>
        </section>

        <p className="mx-auto mt-16 flex max-w-2xl items-start gap-3 rounded-xl border border-accent/40 bg-surface px-5 py-4 text-sm text-muted">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
          <span>{t.events.scheduleDisclaimer}</span>
        </p>
      </section>

      <VideoModal video={activeVideo} onClose={closeVideo} />
    </>
  );
}
