"use client";

import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  calligraphyAccent?: string;
  description: string;
}

export function PageHeader({ eyebrow, title, calligraphyAccent, description }: PageHeaderProps) {
  const { isUrdu } = useLanguage();

  return (
    <section className="hero-backdrop relative isolate overflow-hidden text-white">
      <div className="pattern-islamic" style={{ ["--pattern-opacity" as string]: 0.2 }} />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
      <div className="container-page relative py-16 text-center sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        {calligraphyAccent && !isUrdu && (
          <Urdu as="p" className="mt-2 text-3xl text-accent sm:text-4xl">
            {calligraphyAccent}
          </Urdu>
        )}
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">{description}</p>
      </div>
    </section>
  );
}
