"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { heroSlides } from "@/data/heroGallery";

const AUTOPLAY_MS = 4500;

export function HeroGallery() {
  const { pick } = useLanguage();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = heroSlides.length;

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, count, next]);

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  const activeSlide = heroSlides[index];

  return (
    <div
      className="relative mx-auto w-full max-w-[25.5rem] lg:ms-auto lg:me-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      aria-roledescription="carousel"
      aria-label="Mela Karsal photo gallery"
    >
      {/* Layered gallery depth cards behind the active photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-2 rotate-2 rounded-[2rem] border border-accent/45 bg-white/10 backdrop-blur-xs transition-transform duration-500"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-1 -rotate-2 rounded-[2rem] border border-white/20 bg-secondary/40"
      />

      {/* Main Sliding Image Stage */}
      <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[1.75rem] border-2 border-accent/80 bg-secondary shadow-[0_28px_60px_-18px_rgba(4,24,34,0.65)]">
        {heroSlides.map((slide, i) => {
          const isCurrent = i === index;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-all duration-700 ease-out ${
                isCurrent
                  ? "z-10 opacity-100 scale-100"
                  : "pointer-events-none z-0 opacity-0 scale-[1.03]"
              }`}
            >
              <Image
                src={slide.src}
                alt={pick(slide.caption)}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 480px, (min-width: 640px) 460px, 92vw"
                className={`${slide.fit === "contain" ? "object-contain bg-[#f7f4ec]" : "object-cover"} ${
                  slide.position === "top" ? "object-top" : "object-center"
                } ${isCurrent && !paused ? "animate-ken-burns" : ""}`}
              />
            </div>
          );
        })}

        {/* Subtle bottom caption gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 bg-gradient-to-t from-[#041d29]/90 via-[#041d29]/45 to-transparent"
        />

        {/* Top bar: Slide counter & Play/Pause */}
        <div className="absolute inset-x-4 top-4 z-30 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-xs font-semibold text-accent backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden />
            {pick(activeSlide.tag)}
          </span>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
            className="grid size-8 cursor-pointer place-items-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-md transition hover:bg-black/65"
          >
            {paused ? <Play className="size-3.5 fill-current" /> : <Pause className="size-3.5" />}
          </button>
        </div>

        {/* Left / Right Controls */}
        <div dir="ltr" className="pointer-events-none absolute inset-x-3 top-1/2 z-30 flex -translate-y-1/2 items-center justify-between">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:scale-105 hover:border-accent hover:bg-secondary/90 active:scale-95"
          >
            <ChevronLeft className="size-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="pointer-events-auto grid size-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md transition hover:scale-105 hover:border-accent hover:bg-secondary/90 active:scale-95"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>

        {/* Caption & Animated Progress Bar */}
        <div className="absolute inset-x-4 bottom-4 z-30">
          <p className="text-sm font-medium leading-snug text-white drop-shadow-xs sm:text-base">
            {pick(activeSlide.caption)}
          </p>

          <div className="mt-3 flex items-center gap-2">
            {heroSlides.map((slide, i) => {
              const isCurrent = i === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View slide ${i + 1}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/30"
                >
                  {isCurrent && (
                    <span
                      key={`${index}-${paused ? "p" : "r"}`}
                      className={`absolute inset-0 origin-start rounded-full bg-accent ${
                        paused ? "scale-x-100" : "animate-slide-progress"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Thumbnail Filmstrip Below */}
      <div className="relative z-20 mt-4 flex items-center justify-center gap-3">
        {heroSlides.map((slide, i) => {
          const isCurrent = i === index;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Select photo ${i + 1}: ${pick(slide.tag)}`}
              className={`group relative h-16 w-20 cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-300 sm:h-18 sm:w-24 ${
                isCurrent
                  ? "scale-105 border-accent shadow-lg ring-2 ring-accent/40"
                  : "border-white/25 opacity-65 hover:border-white/60 hover:opacity-100"
              }`}
            >
              <Image
                src={slide.src}
                alt=""
                fill
                sizes="96px"
                className={`object-cover ${slide.position === "top" ? "object-top" : "object-center"}`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
