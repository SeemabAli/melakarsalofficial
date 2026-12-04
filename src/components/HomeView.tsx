"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  Landmark,
  MapPin,
  Mic2,
  Play,
  Quote,
  Trophy,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { HeroAmbientBackdrop } from "@/components/HeroAmbientBackdrop";
import { HeroGallery } from "@/components/HeroGallery";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Urdu } from "@/components/Urdu";
import { VideoGallery } from "@/components/VideoGallery";
import { VideoModal } from "@/components/VideoModal";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { artists } from "@/data/artists";
import { custodians } from "@/data/custodians";
import { siteConfig } from "@/lib/site";
import { getFestivalWhatsAppUrl } from "@/lib/whatsapp";
import type { Video } from "@/types/video";

export function HomeView({ popularVideos }: { popularVideos: Video[] }) {
  const { locale, t, pick, isUrdu } = useLanguage();
  const [artistVideo, setArtistVideo] = useState<Video | null>(null);
  const closeArtistVideo = useCallback(() => setArtistVideo(null), []);

  const headlineArtists = artists.filter((a) => a.isHeadline);
  const leadCustodian = custodians[0];

  const highlights: { icon: LucideIcon; label: string }[] = [
    { icon: Landmark, label: t.home.highlights.urs },
    { icon: Mic2, label: t.home.highlights.music },
    { icon: Trophy, label: t.home.highlights.sports },
    { icon: Utensils, label: t.home.highlights.langar },
  ];

  const pillars: {
    icon: LucideIcon;
    title: string;
    urduAccent: string;
    body: string;
    cta: string;
    href: string;
  }[] = [
    {
      icon: Landmark,
      title: t.home.pillars.ursTitle,
      urduAccent: "دربار پیر ولایت شاہ",
      body: t.home.pillars.ursBody,
      cta: t.home.pillars.ursCta,
      href: "/events",
    },
    {
      icon: Mic2,
      title: t.home.pillars.musicTitle,
      urduAccent: "محفلِ موسیقی",
      body: t.home.pillars.musicBody,
      cta: t.home.pillars.musicCta,
      href: "/events#artists",
    },
    {
      icon: Trophy,
      title: t.home.pillars.sportsTitle,
      urduAccent: "روایتی دیہی کھیل",
      body: t.home.pillars.sportsBody,
      cta: t.home.pillars.sportsCta,
      href: "/events",
    },
  ];

  return (
    <>
      {/* ───────────── SPLIT HERITAGE HERO + 2.5D AMBIENT BACKDROP + SLIDING GALLERY ───────────── */}
      <section className="relative isolate overflow-hidden bg-[#072f42] text-white">
        <HeroAmbientBackdrop />

        <div className="container-page relative py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left/Start Side: Editorial Typography, CTAs & Highlights */}
            <div className="text-center lg:col-span-6 lg:text-start">
              <p className="inline-flex items-center gap-2 rounded-full border border-accent/70 bg-black/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-accent backdrop-blur">
                <CalendarDays className="size-4 shrink-0" aria-hidden />
                {t.home.heroBadge}
              </p>

              <h1 className="mt-5">
                <Urdu
                  as="span"
                  tight
                  className="block text-5xl font-bold leading-[1.65] text-white drop-shadow-lg sm:text-6xl xl:text-7xl"
                >
                  {siteConfig.brandShort.ur}
                </Urdu>
                <span className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-base font-semibold tracking-[0.2em] text-accent sm:text-lg lg:justify-start">
                  <span className="font-ui uppercase">{siteConfig.brandShort.en}</span>
                  <span aria-hidden className="text-white/40">
                    ·
                  </span>
                  <span className="hindi tracking-normal">{siteConfig.brandShort.hi}</span>
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg lg:mx-0">
                {t.home.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <Link href="/media" className="btn btn-gold !px-6 !py-3">
                  <Play className="size-4 fill-current rtl:rotate-180" aria-hidden />
                  {t.home.ctaWatch}
                </Link>
                <Link href="/visit" className="btn btn-ghost-light !px-6 !py-3">
                  <MapPin className="size-4" aria-hidden />
                  {t.home.ctaVisit}
                </Link>
                <WhatsAppButton
                  href={getFestivalWhatsAppUrl(locale)}
                  label={t.home.ctaShare}
                  variant="solid"
                  className="!px-5 !py-3"
                />
              </div>

              <ul className="mx-auto mt-9 grid max-w-xl grid-cols-2 gap-2.5 sm:grid-cols-4 lg:mx-0 lg:grid-cols-2 xl:grid-cols-4">
                {highlights.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/18 bg-white/10 px-3 py-2.5 text-xs font-medium backdrop-blur lg:flex-col lg:py-3 lg:text-center"
                  >
                    <Icon className="size-4 shrink-0 text-accent lg:size-5" aria-hidden />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right/End Side: Moving Mela Photo Gallery Carousel */}
            <div className="lg:col-span-6">
              <HeroGallery />
            </div>
          </div>
        </div>
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />
      </section>

      {/* ───────────── 3 CORE PILLARS ───────────── */}
      <section className="section container-page">
        <SectionHeading
          eyebrow={t.home.pillarsEyebrow}
          title={t.home.pillarsTitle}
          calligraphyAccent="عقیدت، موسیقی اور ورثہ"
          description={t.home.pillarsDesc}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, urduAccent, body, cta, href }, i) => (
            <Reveal key={title} delay={i * 90}>
              <article className="card group relative flex h-full flex-col overflow-hidden p-7 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div
                  aria-hidden
                  className="absolute -end-10 -top-10 size-36 rounded-full bg-primary/8 transition group-hover:scale-125"
                />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-secondary text-accent shadow-card">
                  <Icon className="size-7" aria-hidden />
                </span>
                <h3 className="relative mt-5 text-xl font-bold text-secondary">{title}</h3>
                {!isUrdu && (
                  <Urdu as="p" tight className="relative text-xl text-primary">
                    {urduAccent}
                  </Urdu>
                )}
                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted">{body}</p>
                <Link
                  href={href}
                  className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  {cta}
                  <ArrowRight className="size-4 transition group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── TRENDING PERFORMANCES (AUTO-YOUTUBE) ───────────── */}
      <section className="section relative isolate overflow-hidden bg-secondary/[0.04]">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              align="left"
              eyebrow={t.home.trendingEyebrow}
              title={t.home.trendingTitle}
              calligraphyAccent="سب سے زیادہ دیکھی گئی ویڈیوز"
            />
            <Link href="/media" className="btn btn-outline shrink-0">
              {t.home.browseAllVideos}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-12">
            <VideoGallery videos={popularVideos} showRank priorityCount={3} />
          </div>
        </div>
      </section>

      {/* ───────────── FEATURED ARTISTS PREVIEW ───────────── */}
      <section className="section container-page">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow={t.home.artistsEyebrow}
            title={t.home.artistsTitle}
            calligraphyAccent="محفلِ موسیقی کے نمایاں فنکار"
            description={t.home.artistsDesc}
          />
          <Link href="/events#artists" className="btn btn-primary shrink-0">
            {t.home.seeFullLineup}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {headlineArtists.map((artist, idx) => (
            <Reveal key={artist.id} delay={idx * 70}>
              <article className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="relative aspect-square w-full overflow-hidden bg-secondary">
                  <Image
                    src={artist.image}
                    alt={pick(artist.name)}
                    fill
                    unoptimized={artist.image.endsWith(".svg")}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="font-ui absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-accent backdrop-blur">
                    <Clock className="size-3.5" aria-hidden />
                    {artist.stageTime}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-primary">{pick(artist.nightLabel)}</p>
                  <h3 className="mt-1 text-base font-bold text-secondary">{pick(artist.name)}</h3>
                  {!isUrdu && (
                    <Urdu as="p" tight className="text-base text-primary">
                      {artist.name.ur}
                    </Urdu>
                  )}
                  <p className="mt-2 text-xs text-muted">{pick(artist.gharana)}</p>
                  <button
                    type="button"
                    onClick={() => setArtistVideo(artist.video)}
                    className="btn btn-outline mt-auto w-full !py-2 text-xs"
                  >
                    <Play className="size-3.5 fill-current rtl:rotate-180" aria-hidden />
                    {t.common.watchPerformance}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────────── HISTORY & CURRENT CUSTODIAN TEASER ───────────── */}
      <section className="section relative isolate overflow-hidden bg-secondary/[0.04]">
        <div className="container-page">
          <Reveal>
            <div className="card grid overflow-hidden lg:grid-cols-12">
              <div className="relative isolate flex flex-col justify-center overflow-hidden p-8 sm:p-12 lg:col-span-7">
                <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.08 }} />
                <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {t.home.historyTeaserEyebrow}
                </p>
                <h2 className="relative mt-2 text-2xl font-bold text-secondary sm:text-3xl">
                  {t.home.historyTeaserTitle}
                </h2>
                {!isUrdu && (
                  <Urdu as="p" tight className="relative mt-1 text-2xl text-primary">
                    کرسال کی روحانی و تاریخی وراثت
                  </Urdu>
                )}
                <p className="relative mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {t.home.historyTeaserBody}
                </p>
                <div className="relative mt-7 flex flex-wrap gap-3">
                  <Link href="/history" className="btn btn-primary">
                    {t.home.readFullHistory}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                  <Link href="/visit" className="btn btn-outline">
                    <MapPin className="size-4" aria-hidden />
                    {t.home.ctaVisit}
                  </Link>
                </div>
              </div>

              <div className="hero-backdrop relative isolate flex flex-col justify-between overflow-hidden p-8 text-white sm:p-10 lg:col-span-5">
                <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.2 }} />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {t.home.custodianTeaserEyebrow}
                  </p>
                  <div className="mt-5 flex items-center gap-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 border-accent bg-secondary shadow-lift">
                      <Image
                        src={leadCustodian.image}
                        alt={pick(leadCustodian.name)}
                        fill
                        unoptimized={leadCustodian.image.endsWith(".svg")}
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold leading-snug text-white">
                        {pick(leadCustodian.title)}
                      </h3>
                      <p className="mt-1 text-xs text-accent">{pick(leadCustodian.lineage)}</p>
                    </div>
                  </div>

                  <blockquote className="mt-5 rounded-2xl border border-accent/40 bg-black/20 p-4 text-sm italic leading-relaxed text-white/90">
                    <Quote className="mb-1.5 size-4 text-accent" aria-hidden />
                    &ldquo;{pick(leadCustodian.quote)}&rdquo;
                  </blockquote>
                </div>

                <Link href="/history#custodian" className="btn btn-gold relative mt-6 w-full">
                  {t.home.meetCustodian}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <VideoModal video={artistVideo} onClose={closeArtistVideo} />
    </>
  );
}
