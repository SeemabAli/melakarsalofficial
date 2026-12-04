import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  topic: string;
  message: string;
  /** Honeypot field — ignored by humans, filled by automated bots. */
  website?: string;
}

const TOPICS = new Set([
  "General enquiry",
  "Visitor information",
  "Sponsorship",
  "Media & press",
  "Volunteering",
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Partial<ContactPayload>;
  try {
    body = (await request.json()) as Partial<ContactPayload>;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  if (clean(body.website, 100)) {
    return NextResponse.json({ ok: true, delivered: "filtered" });
  }

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 30);
  const topic = clean(body.topic, 60);
  const message = clean(body.message, 3000);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!TOPICS.has(topic)) errors.topic = "Please choose a topic.";
  if (message.length < 10) errors.message = "Please write at least 10 characters.";
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const submission = {
    name,
    email,
    phone,
    topic,
    message,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const forward = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      if (!forward.ok) {
        console.error("[contact] webhook responded with status:", forward.status);
        return NextResponse.json(
          { ok: false, error: "Could not deliver your message right now. Please try again." },
          { status: 502 },
        );
      }
      return NextResponse.json({ ok: true, delivered: "webhook" });
    } catch (err) {
      console.error("[contact] webhook delivery error:", err);
      return NextResponse.json(
        { ok: false, error: "Could not reach the messaging service. Please try again." },
        { status: 502 },
      );
    }
  }

  console.info("[contact] organiser message received", submission);
  return NextResponse.json({ ok: true, delivered: "logged" });
}
