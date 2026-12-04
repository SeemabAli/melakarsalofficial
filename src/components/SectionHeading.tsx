"use client";

import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  calligraphyAccent?: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  calligraphyAccent,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const { isUrdu } = useLanguage();
  const center = align === "center";

  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : "text-start"}`}>
      {eyebrow && (
        <p
          className={`text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-accent" : "text-primary"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 text-2xl font-bold tracking-tight sm:text-4xl ${
          light ? "text-white" : "text-secondary"
        }`}
      >
        {title}
      </h2>
      {calligraphyAccent && !isUrdu && (
        <Urdu
          as="p"
          className={`mt-1 text-2xl ${light ? "text-accent" : "text-primary"}`}
        >
          {calligraphyAccent}
        </Urdu>
      )}
      <div className={`mt-4 max-w-40 ${center ? "mx-auto" : ""}`}>
        <div className="ornament-rule" aria-hidden>
          <span className="text-lg leading-none">✦</span>
        </div>
      </div>
      {description && (
        <p className={`mt-5 text-base leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
