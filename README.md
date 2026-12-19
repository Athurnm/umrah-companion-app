# Your Umrah schedule, prayers, and checklists, even without signal.

An offline-first mobile Progressive Web App (PWA) for a 9-day Umrah trip. Everything you check off, track, or read stays in your phone's local storage, with zero logins and zero external CDN requests when you lose cellular service inside Masjidil Haram or Masjid an-Nabawi.

![Animated. A cursor clicks Open Matching Du'a on a Day 4 Miqat Bir Ali schedule inside a phone in Airplane Mode. The screen slides to the Niat Umrah card rendered in offline Digital Khatt V2 Arabic, taps A+ to enlarge the script, then clicks +1 Lap on a floating Tawaf Counter card from 3/7 to 4/7.](assets/hero-companion.gif)

*Illustration of the Umrah Companion mobile PWA using a sample Day 4 schedule.*

## Sound familiar?

- Signal drops inside Masjidil Haram right when you need the Niat, Talbiyah, or Rukun Yamani du'a in readable Arabic.
- Your phone is still showing WIB (UTC+7) while your tour leader calls a 15:30 AST meeting point for Miqat Bir Ali.
- A week before departure, family WhatsApp chats bury prayer requests, oleh-oleh sizes, and packing reminders inside greetings and emojis.
- You bought 2 kg of Ajwa dates in Madinah, then lose track of what is bought versus already packed in your extra return bag.
- Opening a bright white notes app at 03:00 AST before Fajr lights up the room and hurts your eyes.

## Who it is for, and who it is not for

**For you if:**
- You want one thumb-friendly mobile web app on your Home Screen that works in Airplane Mode.
- You follow Mazhab Syafi'i rulings and want quick Arabic/Latin du'a, Al-Ma'tsurat, Shalat Sunnah guides, and lap/dzikr counters offline.
- You want your trip data, prayer requests, and souvenir lists stored privately in your own browser (`localStorage`), with Copy/Paste JSON backup.

**Not for you if:**
- You need real-time multi-device cloud sync, user accounts, or group chat inside the app.
- You want to store flight PNRs, passport numbers, or e-tickets online (this repo strictly excludes sensitive travel credentials).
- You need a desktop admin dashboard for managing tour groups (planned separately as Phase 2 in [PRD_umrah_companion_pwa.md](PRD_umrah_companion_pwa.md)).

## Clean up messy WhatsApp notes in one tap

When you are online, **Paste from Notes (Bulk Import)** sends pasted chats through `POST /api/parse-notes` on `server/index.mjs`. It strips timestamps, greetings, emojis, and filler, preserves your original language (Indonesian or English), and formats each category before you review and save locally.

![Animated. A raw Indonesian WhatsApp chat from Mama with greetings, a Raudhah prayer request, a 2 kg Kurma Ajwa request for Pak Budi, and a cabin packing reminder sits next to the Review Extracted Items modal. A cursor clicks Parse Notes, strikes through the filler, displays three cleaned cards (Du'a Titipan in formatted bullet preview, Oleh-Oleh with 2 kg chip, and Custom Packing tagged Cabin Bag), clicks Save 3 Items to Local List, and shows a confirmation banner.](assets/bulk-import.gif)

*Illustration of bulk note parsing using the actual prompt rules in `server/index.mjs` (online optional; `ROUTERPLEX_API_KEY` stays server-side).*

- **Du'a Titipan:** Grouped per sender using lightweight Markdown (`**bold**`, `- ` bullets, `1. ` lists), shown as formatted preview by default with an `Edit` toggle and location context moved into `notes`.
- **Oleh-Oleh:** Split into separate scannable entries with short item names, compact quantities (`2 kg`, `3 pcs`), and optional variants in `notes`.
- **Custom Packing:** Split into short checklist labels mapped to the app's 6 baggage and prep categories.

If you are offline, Bulk Import disables itself with a notice and the rest of the app keeps working.

## Built for daylight crowds and 03:00 Fajr

Switch between Daylight Cream and low-glare Fajr Dark mode with one tap, count offline Al-Ma'tsurat with daily resets, and track `Bought` separately from `Packed` on every oleh-oleh.

![Animated. Inside a dark-mode scene with Airplane Mode active, a cursor toggles a mobile phone from Daylight theme to low-glare Fajr Dark mode, taps the Surah Al-Ikhlas counter from 2/3 to 3/3 Completed in Digital Khatt V2 Arabic, and clicks Mark Packed on a Kurma Ajwa Premium card, bumping Packing Readiness from 27/35 to 28/35.](assets/offline-worship.gif)

*Illustration of Fajr dark mode, the Surah Al-Ikhlas counter, and independent Bought/Packed toggles.*

## What ships inside the app

- **9-Day Itinerary & Preps (`#itinerary`)**: Static `WIB` and `AST` activity times (never skewed by phone timezone lag), UTC-computed dual clock header, dress-code badges, warning callouts, prep checkboxes, and deep-links straight into matching Du'a or Fiqh cards.
- **Baggage & Packing Checklist (`#pack`)**: 34 seed items across 6 categories (`Pre-Departure`, `Essentials`, `Uniforms & Ihram`, `Sling Bag`, `Cabin Bag`, `Checked Bag`), `Hide checked` switch, category counters, and custom item add/remove.
- **Titipan Tracker (`#titipan`)**: Mode switcher for **Oleh-Oleh** (`To Buy` / `To Pack` counters, independent `Bought` and `Packed` toggles) and **Du'a Titipan** (`Prayed` / `To Pray` counters, round badge, `Reset Checks`, formatting toolbar, and safe `RichDuaText` renderer).
- **Mazhab Syafi'i Worship Suite (`#dua`)**: 5 Rukun & Wajib reference, 14 practical mosque-tagged Fiqh rulings, 10 Du'a cards with `A- / A+` RTL scaling in self-hosted `Digital Khatt V2` Arabic, Shalat Sunnah guides, Al-Ma'tsurat, AST-aware morning/evening daily du'a, Shalawat, daily-resetting Dzikr counter (`dzikrDateIso`), 7-lap Tawaf and Sa'i counters, and 1-tap **Copy Prompt for Gemini** buttons (3-tier clipboard fallback).
- **Onboarding & Local Backup**: First-boot traveler name onboarding (`OnboardingModal`) with platform-specific Home Screen install steps, synchronous `localStorage` persistence (`umrah_pwa_v1`), and Copy/Paste JSON Backup and Restore with `version === 1` schema validation.

## Quick start

```bash
npm install
npm run dev
```

Build the production PWA bundle and run the Node server (`server/index.mjs`) locally:

```bash
npm run build
npm run server
```

`npm run server` listens on `PORT=3001`, serves `dist/` with PWA cache headers, exposes `GET /api/health`, and enables `POST /api/parse-notes` if `ROUTERPLEX_API_KEY` is set.

## Coolify deployment

1. Create a new resource pointing to `Athurnm/umrah-companion-app` (`main` branch).
2. Set **Build Pack** to **Dockerfile** and expose port **80** (2-stage `node:22-alpine` build running `server/index.mjs` dual-stack).
3. Serve over **HTTPS** (required for Service Worker registration and `navigator.clipboard.writeText`).
4. Optional environment variables for Bulk Import (`POST /api/parse-notes`):

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `PORT` | `80` | HTTP server port |
| `ROUTERPLEX_API_KEY` | empty | Enables server-side Bulk Import parsing (never sent to the browser) |
| `ROUTERPLEX_BASE_URL` | `https://api.routerplex.com/v1` | OpenAI-compatible upstream base URL |
| `ROUTERPLEX_MODEL` | `deepseek-v4.1-flash` | Model used for note extraction |

`server/index.mjs` serves `/index.html`, `/sw.js`, and `/manifest.webmanifest` with `Cache-Control: no-cache, no-store, must-revalidate` and caches hashed `/assets/*` as immutable.

## Privacy, offline durability & roadmap

- **Zero sensitive credentials in repo:** Private travel notes (`docs/`), deployment logs (`logs/`), and `.env*` files are excluded via [.gitignore](.gitignore) and [.dockerignore](.dockerignore). No flight PNRs, passport numbers, e-tickets, eSIM refs, or API keys are bundled into `src/` or `dist/`.
- **Install to Home Screen:** Add the deployed HTTPS URL to your phone's Home Screen so standalone PWA storage persists across the full trip, and copy a JSON Backup snapshot into Notes before boarding.
- **Phase 2 roadmap:** A separate desktop admin web repo (`umrah-companion-admin`) will let trip leaders and organizers configure trip length, itinerary guidelines, and packing lists under a unique code (`trip_packages` DB table) for one-time read-only hydration during onboarding. See [PRD_umrah_companion_pwa.md](PRD_umrah_companion_pwa.md) Section 8.

## License

[Apache License 2.0](LICENSE)
