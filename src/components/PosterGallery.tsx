"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Download, Expand, X } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useLanguage } from "@/context/LanguageContext";
import { posters, type PosterCategory, type PosterItem } from "@/data/posters";
import { getPosterWhatsAppUrl } from "@/lib/whatsapp";

type FilterValue = "all" | PosterCategory;

export function PosterGallery() {
  const { locale, t, pick } = useLanguage();
  const [filter, setFilter] = useState<FilterValue>("all");
  const [preview, setPreview] = useState<PosterItem | null>(null);

  useEffect(() => {
    if (!preview) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [preview]);

  const items = filter === "all" ? posters : posters.filter((p) => p.category === filter);

  const aspectClass: Record<PosterItem["aspect"], string> = {
    portrait: "aspect-[4/5]",
    square: "aspect-square",
    tall: "aspect-[9/14]",
    wide: "aspect-[16/7]",
  };

  return (
    <section id="posters" className="section container-page">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          align="left"
          eyebrow={t.media.postersEyebrow}
          title={t.media.postersTitle}
          calligraphyAccent="آفیشل پوسٹرز اور وال پیپرز"
          description={t.media.postersDesc}
        />

        <div className="inline-flex flex-wrap gap-1 rounded-full border border-accent/50 bg-surface p-1 shadow-sm">
          {(
            [
              { id: "all", label: t.media.filterAll },
              { id: "poster", label: t.media.filterPosters },
              { id: "wallpaper", label: t.media.filterWallpapers },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setFilter(btn.id)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filter === btn.id ? "bg-secondary text-white" : "text-secondary hover:bg-primary/10"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((poster) => (
          <article
            key={poster.id}
            className="card group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <button
              type="button"
              onClick={() => setPreview(poster)}
              aria-label={`${t.media.previewPoster}: ${pick(poster.title)}`}
              className={`relative w-full cursor-pointer overflow-hidden bg-secondary ${aspectClass[poster.aspect]}`}
            >
              <Image
                src={poster.image}
                alt={pick(poster.title)}
                fill
                unoptimized={poster.image.endsWith(".svg")}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="font-ui absolute start-3 top-3 rounded-full bg-black/65 px-2.5 py-0.5 text-[0.68rem] font-semibold text-accent backdrop-blur">
                {poster.dimensions}
              </span>
              <span className="absolute bottom-3 end-3 inline-flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white opacity-90 backdrop-blur transition group-hover:bg-primary">
                <Expand className="size-3.5" aria-hidden />
                {t.media.previewPoster}
              </span>
            </button>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-base font-bold text-secondary">{pick(poster.title)}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">{pick(poster.description)}</p>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <a
                  href={poster.image}
                  download={poster.fileName}
                  className="btn btn-primary flex-1 !px-3.5 !py-2 text-xs"
                >
                  <Download className="size-3.5 shrink-0" aria-hidden />
                  {t.media.downloadHd}
                </a>
                <WhatsAppButton
                  href={getPosterWhatsAppUrl(poster, locale)}
                  label={t.media.sharePoster}
                  variant="outline"
                  size="sm"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Full-screen poster preview lightbox */}
      {preview && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={pick(preview.title)}
        >
          <div
            className="absolute inset-0 bg-[#04161d]/90 backdrop-blur-sm"
            onClick={() => setPreview(null)}
            aria-hidden
          />
          <div className="relative flex max-h-[92vh] w-full max-w-3xl animate-modal-in flex-col overflow-hidden rounded-2xl border border-accent bg-secondary text-white shadow-lift">
            <div className="flex items-center justify-between gap-3 border-b border-white/15 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold">{pick(preview.title)}</h3>
                <p className="font-ui text-xs text-accent">{preview.dimensions}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label={t.common.close}
                className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative flex-1 overflow-auto bg-[#031a24] p-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview.image}
                alt={pick(preview.title)}
                className="mx-auto max-h-[65vh] w-auto rounded-xl border border-accent/50 shadow-lift"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 p-4">
              <a href={preview.image} download={preview.fileName} className="btn btn-gold !py-2.5 text-sm">
                <Download className="size-4" aria-hidden />
                {t.media.downloadHd}
              </a>
              <WhatsAppButton
                href={getPosterWhatsAppUrl(preview, locale)}
                label={t.media.sharePoster}
                variant="solid"
                className="!py-2.5 text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
