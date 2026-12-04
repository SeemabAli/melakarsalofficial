# Mela Karsal Official · میلہ کرسال · मेला करसाल

Modern, trilingual (English, Urdu, Hindi) and offline-ready PWA web application built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Lucide React**.

## Quick Start

```bash
npm install
cp .env.example .env.local   # Add YOUTUBE_API_KEY and YOUTUBE_CHANNEL_ID
npm run dev
```

Without YouTube API keys, the app renders sample performances cleanly so you can preview every feature immediately. To preview the pulsing **Live Now** bar locally without an active broadcast, set `YOUTUBE_DEMO_LIVE=true` in `.env.local`.

> On Windows environments where Turbopack hits `connect EACCES 127.0.0.1` for PostCSS workers, run `npx next build --webpack` or `npx next dev --webpack`.

## Features

- **Trilingual Switcher (`EN | اردو | हिंदी`):** Managed via `src/context/LanguageContext.tsx`, persisted in `localStorage`, dynamically switching `dir` (`rtl` for Urdu, `ltr` for English & Hindi), `lang`, and `next/font/google` variables (`--font-en` Plus Jakarta Sans, `--font-ur` Noto Nastaliq Urdu with generous `2.1` line-height, `--font-hi` Noto Sans Devanagari).
- **Swappable Theme Variables:** Defined in `src/app/globals.css` (`--color-primary`, `--color-secondary`, `--color-bg`, `--color-surface`, `--color-accent`, `--color-text`).
- **Offline-Ready PWA:** `public/manifest.json`, PNG icons in `public/icons/`, and `public/sw.js` cache the 3-day schedule, interactive ground map, and organizer/emergency contacts for low-signal festival days.
- **Automatic YouTube Integration (`src/lib/youtube.ts`):**
  - `checkLiveStream()` (`revalidate: 300`) powers the global Live Now banner.
  - `getPopularVideos()` (`order=viewCount`, `revalidate: 3600`) powers Home & Media.
  - `getLatestVideos()` (`order=date`, `revalidate: 3600`) & `getMehfilVideos()` power the Media archive.
- **One-Tap WhatsApp Sharing (`src/lib/whatsapp.ts`):** Localized EN/UR/HI share links across Hero, Day Schedules, Artist Cards, Posters, and Location.

## Project Structure

```
public/
  manifest.json, sw.js
  icons/                  # icon-192.png, icon-512.png
  images/
    mela-karsal-banner.jpg
    custodians/           # Drop real Sajjada Nasheen / Mutawalli portraits here
    artists/              # Drop real artist portraits here
    posters/              # Drop HD JPG/PNG event posters & wallpapers here
src/
  app/
    layout.tsx, globals.css, not-found.tsx
    page.tsx              # Home (/)
    history/page.tsx      # Complete History & Current Custodian (/history)
    events/page.tsx       # 3-Day Schedule & Artists Lineup (/events)
    media/page.tsx        # YouTube Gallery & HD Poster Downloads (/media)
    visit/page.tsx        # Interactive Ground Map, Google Maps & Visitor Guide (/visit)
    api/contact/route.ts  # Validated organiser contact endpoint (optional webhook forwarding)
  context/
    LanguageContext.tsx
  data/
    translations.ts, history.ts, custodians.ts, artists.ts, schedule.ts, posters.ts, groundPins.ts
  components/
    Navbar, Footer, LiveStreamBanner, ServiceWorkerRegistrar, WhatsAppButton,
    HomeView, HistoryView, Timeline, EventsExplorer, MediaView, PosterGallery,
    VisitView, InteractiveGroundMap, ContactForm, VideoCard, VideoGallery, VideoModal,
    SubscribeBanner, PageHeader, SectionHeading, Reveal, Urdu, BrandIcons
  lib/
    youtube.ts, whatsapp.ts, site.ts, format.ts
  types/
    i18n.ts, video.ts
```
