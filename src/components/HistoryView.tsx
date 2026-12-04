"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Quote, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/Timeline";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";
import { custodians } from "@/data/custodians";
import { heritageTimeline, historyChapters, historyFacts } from "@/data/history";

export function HistoryView() {
  const { t, pick, isUrdu } = useLanguage();

  return (
    <>
      <PageHeader
        eyebrow={t.history.eyebrow}
        title={t.history.title}
        calligraphyAccent="کرسال کی تاریخ و ورثہ"
        description={t.history.description}
      />

      {/* ───────────── COMPLETE SINGLE-PAGE MELA HISTORY ───────────── */}
      <section className="section container-page">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="card sticky top-28 overflow-hidden">
              <div className="hero-backdrop relative px-6 py-5 text-white">
                <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.22 }} />
                <p className="relative flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  <BookOpen className="size-4" aria-hidden />
                  {t.history.atAGlance}
                </p>
                {!isUrdu && (
                  <Urdu as="p" tight className="relative mt-1 text-2xl">
                    کرسال شریف — ایک نظر میں
                  </Urdu>
                )}
              </div>
              <dl className="divide-y divide-accent/30 px-6 py-2">
                {historyFacts.map((fact) => (
                  <div key={fact.label.en} className="py-3.5">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {pick(fact.label)}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-secondary">{pick(fact.value)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          <article className="space-y-14 lg:col-span-8">
            {historyChapters.map((chapter, chapterIdx) => (
              <Reveal key={chapter.id}>
                <section aria-labelledby={`chapter-${chapter.id}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    {pick(chapter.eyebrow)}
                  </p>
                  <h2
                    id={`chapter-${chapter.id}`}
                    className="mt-2 text-2xl font-bold text-secondary sm:text-3xl"
                  >
                    {pick(chapter.title)}
                  </h2>
                  {!isUrdu && (
                    <Urdu as="p" tight className="mt-1 text-xl text-primary">
                      {chapter.title.ur}
                    </Urdu>
                  )}
                  <div className="mt-5 space-y-4 text-base leading-[1.9] text-text/90">
                    {chapter.paragraphs.map((para, pIdx) => (
                      <p key={pIdx} className={chapterIdx === 0 && pIdx === 0 ? "drop-cap" : ""}>
                        {pick(para)}
                      </p>
                    ))}
                  </div>
                </section>

                {chapterIdx === 1 && (
                  <blockquote className="relative mt-12 overflow-hidden rounded-3xl bg-secondary px-8 py-10 text-white shadow-lift">
                    <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.16 }} />
                    <Sparkles className="relative size-6 text-accent" aria-hidden />
                    {!isUrdu && (
                      <Urdu as="p" className="relative mt-3 text-3xl text-accent">
                        ہر دل میں محبت، ہر در پر لنگر — یہی کرسال شریف کی ابدی روح ہے
                      </Urdu>
                    )}
                    <p className="relative mt-2 text-lg font-medium italic text-white/95">
                      &ldquo;{t.history.quote}&rdquo;
                    </p>
                  </blockquote>
                )}
              </Reveal>
            ))}
          </article>
        </div>
      </section>

      {/* ───────────── INTERACTIVE HERITAGE TIMELINE ───────────── */}
      <section className="section relative isolate overflow-hidden bg-secondary/[0.04]">
        <div className="container-page">
          <SectionHeading
            eyebrow={t.history.timelineEyebrow}
            title={t.history.timelineTitle}
            calligraphyAccent="دربار اور میلے کی روایات"
            description={t.history.timelineDesc}
          />
          <div className="mt-14">
            <Timeline entries={heritageTimeline} />
          </div>
        </div>
      </section>

      {/* ───────────── CURRENT CUSTODIAN SPOTLIGHT ───────────── */}
      <section id="custodian" className="section container-page">
        <SectionHeading
          eyebrow={t.history.custodianEyebrow}
          title={t.history.custodianTitle}
          calligraphyAccent="سجادہ نشین و متولی دربار پیر ولایت شاہ"
          description={t.history.custodianDesc}
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {custodians.map((custodian, idx) => (
            <Reveal key={custodian.id} delay={idx * 100}>
              <article className="card relative flex h-full flex-col overflow-hidden border-2 border-accent p-6 sm:p-8">
                <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.06 }} />

                <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-start">
                  {/* Gold heritage portrait frame */}
                  <div className="relative w-44 shrink-0 overflow-hidden rounded-2xl border-[3px] border-accent bg-secondary p-1.5 shadow-lift">
                    <div className="relative aspect-[5/6] w-full overflow-hidden rounded-xl border border-accent/60">
                      <Image
                        src={custodian.image}
                        alt={pick(custodian.name)}
                        fill
                        unoptimized={custodian.image.endsWith(".svg")}
                        sizes="180px"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1 text-center sm:text-start">
                    <span className="inline-block rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold text-secondary">
                      {pick(custodian.title)}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-secondary">{pick(custodian.name)}</h3>
                    {!isUrdu && (
                      <Urdu as="p" tight className="mt-1 text-xl text-primary">
                        {custodian.name.ur}
                      </Urdu>
                    )}

                    <div className="mt-4 space-y-1.5 text-sm">
                      <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                        {t.history.lineageLabel}
                      </p>
                      <p className="font-medium text-secondary">{pick(custodian.lineage)}</p>
                      <p className="text-muted">{pick(custodian.role)}</p>
                    </div>
                  </div>
                </div>

                <p className="relative mt-6 text-sm leading-relaxed text-text/90">
                  {pick(custodian.bio)}
                </p>

                <blockquote className="relative mt-6 rounded-2xl border border-accent/50 bg-bg p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                    <Quote className="size-4 text-accent" aria-hidden />
                    {t.history.welcomeMessageLabel}
                  </p>
                  <p className="mt-2 text-sm italic leading-relaxed text-secondary">
                    &ldquo;{pick(custodian.quote)}&rdquo;
                  </p>
                </blockquote>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link href="/events" className="btn btn-primary">
            {t.history.seeScheduleCta}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </>
  );
}
