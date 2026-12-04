"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { topicLabels } from "@/data/translations";

type FieldErrors = Partial<Record<"name" | "email" | "topic" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-accent/50 bg-bg px-4 py-3 text-sm text-text placeholder:text-muted/70 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const { locale, t } = useLanguage();
  const f = t.visit.form;

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const nextErrors: FieldErrors = {};
    if ((data.name ?? "").trim().length < 2) nextErrors.name = f.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((data.email ?? "").trim())) nextErrors.email = f.errEmail;
    if (!data.topic) nextErrors.topic = f.errTopic;
    if ((data.message ?? "").trim().length < 10) nextErrors.message = f.errMessage;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json()) as { ok: boolean; errors?: FieldErrors; error?: string };
      if (!res.ok || !json.ok) {
        setErrors(json.errors ?? {});
        setServerError(json.error ?? f.errGeneric);
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setServerError(f.errNetwork);
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="card flex flex-col items-center gap-3 p-10 text-center">
        <CheckCircle2 className="size-14 text-primary" />
        <h3 className="text-2xl font-bold text-secondary">{f.successTitle}</h3>
        <p className="max-w-sm text-sm text-muted">{f.successBody}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-2">
          {f.sendAnother}
        </button>
      </div>
    );
  }

  const err = (field: keyof FieldErrors) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1 text-xs font-medium text-red-600">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-secondary">
            {f.fullName}
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            placeholder={f.fullNamePlaceholder}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={inputClass}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-secondary">
            {f.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder={f.emailPlaceholder}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={`${inputClass} font-ui`}
          />
          {err("email")}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="text-sm font-semibold text-secondary">
            {f.phone} <span className="font-normal text-muted">{f.optional}</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+92 300 0000000"
            dir="ltr"
            className={`${inputClass} font-ui`}
          />
        </div>
        <div>
          <label htmlFor="topic" className="text-sm font-semibold text-secondary">
            {f.topic}
          </label>
          <select
            id="topic"
            name="topic"
            defaultValue=""
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? "topic-error" : undefined}
            className={inputClass}
          >
            <option value="" disabled>
              {f.selectTopic}
            </option>
            {f.topics.map((canonicalTopic) => (
              <option key={canonicalTopic} value={canonicalTopic}>
                {topicLabels[canonicalTopic]?.[locale] ?? canonicalTopic}
              </option>
            ))}
          </select>
          {err("topic")}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-semibold text-secondary">
          {f.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder={f.messagePlaceholder}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${inputClass} resize-y`}
        />
        {err("message")}
      </div>

      {status === "error" && serverError && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </p>
      )}

      <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full disabled:opacity-70">
        {status === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden /> {f.sending}
          </>
        ) : (
          <>
            <Send className="size-4" aria-hidden /> {f.send}
          </>
        )}
      </button>
    </form>
  );
}
