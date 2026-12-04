"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import { Urdu } from "@/components/Urdu";
import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t, isUrdu } = useLanguage();

  return (
    <section className="container-page grid min-h-[60vh] place-items-center py-24 text-center">
      <div>
        <Compass className="mx-auto size-14 text-accent" aria-hidden />
        {!isUrdu && (
          <Urdu as="p" className="mt-4 text-4xl text-primary">
            صفحہ نہیں ملا
          </Urdu>
        )}
        <h1 className="mt-2 text-3xl font-bold text-secondary">{t.notFound.title}</h1>
        <p className="mt-3 max-w-md text-muted">{t.notFound.body}</p>
        <Link href="/" className="btn btn-primary mt-8">
          {t.notFound.backHome}
        </Link>
      </div>
    </section>
  );
}
