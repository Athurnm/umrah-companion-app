# Umrah Companion Mobile PWA

* **Author:** Athurnm
* **Date:** 2026-12-18

## Overview

A single-user (Athur), offline-first static mobile Progressive Web App (PWA) hosted on Hostinger/Coolify, built to be ready before Saturday, December 19, 2026 at 12:00 WIB for the December 19-28, 2026 Umrah trip. It runs without a backend database, without a live LLM API, and without any sensitive travel credentials in the deployed bundle.

All user progress persists locally on the phone across browser minimization, backgrounding, and Airplane Mode. The app covers four focused modules:
1. **9-Day Itinerary & Preps:** Day-by-day schedule (Dec 19-28) with explicit WIB/AST wall-clock times, dress-code badges (`Putih Seragam`, `Seragam Batik`, `Ihram #1`, `Ihram #2`), operational alerts (tight 1-hour Miqat Bir Ali to Haramain train window, Ji'ronah Ihram through lunch, Dara's Glysolid reminder, Barakah/energy pacing), daily prep checkboxes, and direct links to matching Du'a/Fiqh cards.
2. **Baggage & Packing Checklist:** Interactive checklist seeded from sanitized project docs across six categories (`Pre-Departure Actions`, `Already Bought / On Hand`, `Uniforms & Ihram Rotation`, `Daily Sling Bag`, `Cabin Bag`, `Checked Bag`), with persistent checkmarks, a `Hide checked` filter, progress counters, and custom item add/delete.
3. **Souvenirs / Titipan Tracker:** Local CRUD list for oleh-oleh and titipan (requester, item, quantity/notes) with two separate toggles per item (`Bought` and `Packed`) and status filters (`All`, `To Buy`, `To Pack`, `Done`).
4. **Mazhab Syafi'i Sunnah & Du'a Pocket Guide:** Offline-first reference covering the 5 Rukun and Wajib Umrah, 6 trip-specific practical rulings (Musafir Jama'/Qashar, Tawaf wudhu with Dara, Sa'i wudhu, Ji'ronah lunch, Tahallul, Tawaf Wada), and verified du'a cards (Arabic, Latin transliteration, basis/notes) mapped to trip days, paired with one-tap **"Copy Prompt for Gemini"** buttons to look up additional du'a variants externally when online.

## Analysis

### 1. Critical Risks and Blind Spots
- **Sensitive Data Leakage from Source Docs:** `docs/umrah_packing_action_checklist.md` (lines 8, 9, 20, 21) and `docs/umrah_trip_overview_logistics.md` contain literal flight PNRs, e-ticket numbers, an eSIM reference code, an ICV certificate ID, and full legal passenger names. Because a static PWA bundle on Coolify is publicly readable, seeding directly from those files would expose private data. Build-time seed files (`src/data/*.ts`) must go through a strict sanitization pass that replaces literal IDs with generic labels and excludes passenger PII entirely.
- **Mobile `localStorage` Eviction and Accidental Loss:** iOS Safari Intelligent Tracking Prevention (ITP) can evict script-writable storage after 7 days of inactivity in a regular browser tab, while this trip runs 9 days. Switching between an in-app webview and the main browser or clearing cache can also wipe state. Mitigation: show a one-time prompt to install via **Add to Home Screen** (installed PWAs get isolated, longer-lived storage), call `navigator.storage?.persist?.()` on startup, key all checkmarks by stable string IDs under a versioned storage key (`umrah_pwa_v1`), and include a lightweight **Copy/Paste JSON Backup & Restore** utility.
- **Offline Cold-Start and Arabic Font Rendering in the Haram:** Mobile signal inside Masjidil Haram and Masjid an-Nabawi drops during prayer crowds, and the trip operates on a 5GB / 10-day eSIM. Loading Arabic fonts from a CDN or splitting chunks without full precaching will break offline reading or corrupt Arabic *harakat* (vowel marks). Mitigation: zero external runtime requests, 100% asset precaching via `vite-plugin-pwa` (Workbox), either a single self-hosted WOFF2 Arabic font or clean system Arabic stack (`22px-26px`, `line-height: 2.0`), and a mandatory Airplane Mode cold-start test on the target phone before 12:00 WIB Saturday.
- **WIB vs. AST Timezone Drift:** Day 1 (Dec 20) transitions from WIB to AST mid-day, and Day 8-9 (Dec 27-28) transitions from AST back to WIB. Using device-local `Date` timezone conversion would shift displayed times by 4 hours in Jakarta, mid-flight, or in Airplane Mode. Mitigation: render every activity time as a static wall-clock string with an explicit `WIB` or `AST` badge, show a small dual-clock header pill (`WIB | AST`) calculated from UTC math (`UTC+7` and `UTC+3`), and keep instant 1-tap switching across all 9 day tabs.
- **Coolify HTTPS and Static Routing Gotchas:** Service Workers and `navigator.clipboard.writeText()` both require HTTPS. Path-based client routing (such as `/dua`) can return 404 when reopening a Home Screen PWA if Nginx fallback rules are missing, and aggressive proxy caching on `index.html` or `sw.js` can trap the phone on an old build. Mitigation: use state/hash tab navigation (`#itinerary`, `#pack`, `#titipan`, `#dua`), deploy via a deterministic 2-stage Dockerfile (`node:20-alpine` -> `nginx:alpine`) with `Cache-Control: no-cache` on `index.html` and `sw.js`, and verify the Coolify HTTPS URL in hours 1-2.
- **Mobile Clipboard Failures:** `navigator.clipboard.writeText()` can fail silently or throw on mobile browsers if not triggered synchronously inside a click handler or inside restricted webviews. Mitigation: implement a 3-tier synchronous copy helper (`navigator.clipboard.writeText` -> hidden `<textarea>` + `document.execCommand('copy')` -> bottom sheet with pre-selected prompt text for manual copy) with immediate visual confirmation.
- **Haram Crowd Ergonomics and Module Cohesion:** The app will be operated one-handed in crowds (while holding Dara's sleeve or abaya during Tawaf), under harsh daylight, and at 03:00 Fajr. Use a 4-tab bottom navigation bar (`Itinerary`, `Pack`, `Titipan`, `Du'a`), minimum 44x44px touch targets, high-contrast calm styling, and an `A- / A+` Arabic font scaler. Link itinerary alerts directly to matching Du'a/Fiqh cards, add a `Hide checked` filter for Packing at 02:30 WIB, track independent `Bought` and `Packed` states for Titipan, and fold the 6 non-sensitive operational pre-departure flags (Nusuk Rawdah permits, Haramain train time and luggage truck, hotel rooming assignment, separate family PNRs check, passport spelling check, family eSIM check) into `Pre-Departure Actions`.

### 2. Inventive Contradictions and Transforms
- **Offline Zero-Backend vs. AI Du'a Variants (Segmentation + Delegated Execution):** Keep the Mazhab Syafi'i core static, verified, and 100% offline. Delegate open-ended variant discovery to pre-engineered **"Copy Prompt for Gemini"** buttons that inject Mazhab Syafi'i rules, the exact ritual step, and desired output format (Arabic + Latin + Qur'an/Hadith grading) into the clipboard with zero API code or key exposure.
- **Public Static URL vs. Private Trip Details (Build-Time Data Separation):** Keep the deployed static bundle strictly non-PII (schedule, generic packing items, fiqh guide). Personal additions (custom packing items and titipan names/notes) exist only inside the phone's `localStorage`.
- **Single-Device `localStorage` vs. 9-Day Durability (Self-Service Snapshot):** Avoid backend DB setup and auth complexity while protecting against iOS eviction via a 15-line Copy/Paste JSON Backup utility.
- **12-Hour Deadline vs. High-Stress Usability (High-Leverage Micro-Interactions):** Use a plain, proven frontend stack and spend saved build time on contextual Itinerary-to-Du'a links, `A- / A+` Arabic sizing, and (if core work finishes before 09:00 WIB Saturday) a compact 7-lap Tawaf/Sa'i counter.

### 3. Ideal Final Result
A Home Screen icon that opens in under 0.5 seconds with zero signal inside Masjidil Haram, surfaces the right schedule, dress code, alert, and du'a for the current hour, retains every checkmark and titipan item across all 9 days, leaks zero personal credentials publicly, and deploys reliably before Saturday 12:00 WIB.

## Goals vs. Non-Goals

* **In-Scope Goals:**
  - Installable, offline-first mobile PWA deployed on Hostinger/Coolify over HTTPS, verified with an Airplane Mode cold-start test before Sat Dec 19, 12:00 WIB.
  - **Module 1 (Itinerary & Preps):** 9-day schedule (Dec 19-28), explicit WIB/AST times, UTC-math `WIB | AST` dual clock, dress-code tags, pacing/prep alerts, daily prep checkboxes, and contextual deep-links to Du'a/Fiqh cards.
  - **Module 2 (Packing & Pre-Departure Checklist):** 6 sanitized categories (including pre-checked `Already Bought / On Hand` and sanitized operational flags), stable-ID persistence, `Hide checked` filter, progress counters, and custom add/delete.
  - **Module 3 (Souvenirs / Titipan Tracker):** Local CRUD (requester, item, quantity/notes), independent `Bought` and `Packed` toggles, and status filters (`All`, `To Buy`, `To Pack`, `Done`).
  - **Module 4 (Sunnah & Du'a Pocket Guide):** Static Mazhab Syafi'i rukun/wajib, 6 trip rulings, 10 verified du'a cards mapped to days, `A- / A+` Arabic font toggle, and resilient 1-tap **"Copy Prompt for Gemini"** buttons with 3-tier clipboard fallback.
  - **Privacy & Durability:** Zero PII in code or bundle, versioned `localStorage` (`umrah_pwa_v1`), and JSON Copy/Paste Backup & Restore.

* **Out-of-Scope Non-Goals:**
  - SAR pocket money tracker and Bank Jago promo tracker.
  - Live RouterPlex LLM API integration or backend proxy.
  - Server-side database on Coolify, user accounts, or multi-user family sync.
  - Sensitive travel credentials (flight PNRs, passport numbers, e-ticket numbers, eSIM reference IDs, ICV certificate IDs, full legal passenger lists).
  - Web push notifications or background alarms (handled by native phone alarms).
  - Dynamic prayer-time calculation APIs (use fixed itinerary times and Haram/Nabawi adzan).

## Alternatives Weighed

- **SAR Pocket Money & Bank Jago Tracker:** Rejected by author (2026-12-18) - an existing wallet app already covers cash tracking, reducing scope for the Saturday noon deadline.
- **Live RouterPlex LLM API for Du'a Variants:** Rejected by author (2026-12-18) - introduces public API key exposure risk, backend proxy complexity, and offline failure in Masjidil Haram; replaced by one-tap "Copy Prompt for Gemini" buttons.
- **Server-Side Database on Coolify & Multi-User Sync:** Rejected by author (2026-12-18) - strictly single-user on phone; browser-local storage plus PWA offline caching and JSON backup/restore avoids schema and sync failure modes.
- **Next.js / SSR or Multi-Page Path Routing (`/dua`):** Rejected during brainstorm - static Vite + React + TypeScript + Tailwind + `vite-plugin-pwa` with hash/state tab navigation (`#itinerary`, `#pack`, `#titipan`, `#dua`) eliminates server runtime dependencies and static SPA 404 risks.
- **Google Fonts CDN for Arabic Typography:** Rejected during brainstorm - fails offline in Airplane Mode and inside the Haram; replaced by a self-hosted WOFF2 subset or clean system Arabic font stack bundled in the precache.
- **Nixpacks Auto-Detection on Coolify:** Rejected during brainstorm - a 2-stage Dockerfile (`node:20-alpine` -> `nginx:alpine`) gives deterministic builds and explicit `Cache-Control: no-cache` headers on `index.html` and `sw.js`.

## Key Decisions & Staging for Next Steps

1. **Deploy-First Milestone (Hours 1-2):** Provision the Coolify domain, Let's Encrypt HTTPS, and minimal PWA shell first so TLS, Service Worker registration, and Home Screen installation are verified before building out all screens.
2. **Mandatory PII Sanitization Gate:** Review all `src/data/*.ts` seed modules to confirm zero PNRs, e-tickets, passport numbers, eSIM refs, ICV IDs, or API keys exist in the repository or compiled bundle.
3. **Stretch P1 Scope:** Add a compact, `localStorage`-persisted **7-Lap Tawaf / Sa'i Counter** inside the Du'a tab only if all 4 core modules are complete before 09:00 WIB Saturday.
4. **Hard Freeze & Real-Phone QA (09:00-12:00 WIB Sat Dec 19):** Freeze features at 09:00 WIB; install on Athur's phone Home Screen, enable Airplane Mode, force-close and reopen the app, and verify all 4 tabs, Arabic legibility, 3-tier clipboard copy, and local storage persistence.
5. **Next Step:** Confirm alignment on this brief, then proceed into `/PRD Pipeline` (or `/egm-draft`) to produce the implementation-ready specification and build plan.
