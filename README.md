# Umrah Companion Mobile PWA

An offline-first, single-user mobile Progressive Web App (PWA) for a 9-day Umrah trip. Designed for one-handed use in crowds, daylight readability, and low-glare Fajr dark mode, with zero external CDN requests and zero backend dependencies.

## Features

- **9-Day Itinerary & Preps (`#itinerary`)**: Day-by-day schedule with explicit `WIB` and `AST` wall-clock badges, UTC-computed `WIB | AST` dual clock, dress-code pills, operational alerts, daily prep checkboxes, Barakah reminders, and direct links to matching Du'a/Fiqh cards.
- **Baggage & Packing Checklist (`#pack`)**: 35 sanitized items across 6 categories (`Pre-Departure`, `On Hand`, `Uniforms & Ihram`, `Sling Bag`, `Cabin Bag`, `Checked Bag`), `Hide checked` switch, category progress counters, and custom item add/remove.
- **Souvenirs / Titipan Tracker (`#titipan`)**: Local CRUD for oleh-oleh requests with `To Buy` and `To Pack` counters, independent `Bought` and `Packed` toggles, edit/delete confirmation, and status filters.
- **Mazhab Syafi'i Du'a & Fiqh Guide (`#dua`)**: Offline 5 Rukun & Wajib reference, 6 practical trip rulings, 10 Du'a cards with `A- / A+` RTL Arabic font scaling, 7-lap Tawaf and Sa'i counters, and 1-tap **Copy Prompt for Gemini** buttons (with 3-tier clipboard fallback) to look up additional authentic variants online.
- **Local Persistence & Backup**: All user state persists in `localStorage` (`umrah_pwa_v1`), paired with a Copy/Paste JSON Backup and Restore modal.

## Tech Stack

- **Frontend:** Vite, React 19, TypeScript, Tailwind CSS v4
- **PWA & Offline Assets:** `vite-plugin-pwa` (Workbox precaching), self-hosted `@fontsource/plus-jakarta-sans` and `@fontsource/noto-naskh-arabic`
- **Icons:** `@phosphor-icons/react`
- **Serving:** 2-stage `Dockerfile` (`node:22-alpine` build -> `nginx:alpine`)

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production PWA bundle locally:

```bash
npm run build
npm run preview
```

## Coolify Deployment

1. Create a new resource pointing to `Athurnm/umrah-companion-app` (`main` branch).
2. Set the **Build Pack** to **Dockerfile** and expose port **80**.
3. Serve over **HTTPS** (required for Service Worker registration and `navigator.clipboard.writeText`).
4. [nginx.conf](nginx.conf) serves `/index.html`, `/sw.js`, and `/manifest.webmanifest` with `Cache-Control: no-cache, no-store, must-revalidate` and caches hashed `/assets/*` as immutable.

## Privacy & Offline Durability

- **No Sensitive Credentials in Repo:** Private travel docs (`docs/`) and environment files (`.env*`) are excluded via [.gitignore](.gitignore) and [.dockerignore](.dockerignore). No flight PNRs, passport numbers, e-tickets, eSIM refs, or API keys are bundled into `src/` or `dist/`.
- **Install to Home Screen:** Add the deployed HTTPS URL to your phone's Home Screen so standalone PWA storage persists across the full trip, and copy a JSON Backup snapshot into Notes before departure.
