# PRD: Umrah Companion Mobile PWA

| Field | Value |
| :--- | :--- |
| **Title** | Umrah Companion Mobile PWA |
| **Owner** | Athur Naufan Muharam (`Athurnm`) |
| **Tier** | S+ (offline-first local-storage PWA with lightweight optional Node.js proxy for bulk note parsing; Phase 2 adds a separate admin portal repo + read-only trip-code DB table) |
| **Stage** | Shipped (Phase 1 PWA) / Planned (Phase 2 Admin & Trip Code Onboarding) |
| **Target Ship** | Sat, Dec 19, 2026, 12:00 WIB (Feature Freeze: 09:00 WIB) |
| **Links** | [README.md](README.md), [concepts_brief.md](drafts/concepts_brief.md), [DESIGN.md](drafts/DESIGN.md), [umrah_9_day_itinerary_pacing.md](docs/umrah_9_day_itinerary_pacing.md), [umrah_packing_action_checklist.md](docs/umrah_packing_action_checklist.md), [mazhab_syafi_i_fiqh_du_a_pocket_guide.md](docs/mazhab_syafi_i_fiqh_du_a_pocket_guide.md), [umrah_trip_overview_logistics.md](docs/umrah_trip_overview_logistics.md) |
| **RACI** | **A / R:** Athur Naufan Muharam (Operator & Solo User). Phase 2 introduces a second persona: Trip Leader / Tour Leader / Organizer (Muthawif / Biro Travel). |

---

## 0. Problem Statement

* **Segment:** 1 solo operator (Athur Naufan Muharam, Jakarta, WIB/UTC+7) traveling with an 8+ person family group on a 9-day Umrah trip (Dec 19-28, 2026, Jakarta -> Jeddah -> Madinah -> Makkah -> Jeddah -> Jakarta) using a 5GB / 10-day roaming eSIM and facing frequent cellular signal loss inside Masjidil Haram and Masjid an-Nabawi.
* **Problem:** Trip pacing, daily preparation steps, packing readiness, family and friend souvenir requests (*titipan*), and Mazhab Syafi'i ritual rulings and prayers are scattered across 4 separate markdown documents. Reading long markdown files on a phone one-handed in dense crowds, under harsh daylight, at 03:00 Fajr, or across WIB/AST timezone shifts causes slow lookups during tight operational windows (such as the 1-hour Miqat Bir Ali to Haramain train transfer and Ji'ronah Ihram through lunch), lost tracking of what is already packed or bought, and risk of losing progress when minimizing or switching mobile browser tabs.
* **Why Current Workarounds Fail:** Raw markdown and generic notes do not link day-specific operational warnings to the exact ritual ruling or prayer needed at that hour, mix sensitive booking identifiers with daily checklists, and do not separate *bought* vs. *packed* states for souvenir items.
* **Stakes and Deadline:** Jakarta transit hotel check-in starts Sat, Dec 19 at 14:00 WIB and outbound flight GA990 departs Sun, Dec 20 at 08:35 WIB. Anything not operational and verified offline on the phone before Sat, Dec 19 at 12:00 WIB cannot be relied on during the trip.

---

## 1. Success Metrics

| # | Metric | Target | Verification Method |
| :--- | :--- | :--- | :--- |
| 1 | **Offline Cold-Start Latency** | `<= 500 ms` from Home Screen tap to interactive render in Airplane Mode | Manual stopwatch / DevTools check on Athur's phone with Wi-Fi and cellular OFF |
| 2 | **Offline Functional Coverage** | `100%` of the 4 core workflows (9-day schedule, packing checklist, titipan tracker, Mazhab Syafi'i guide + copyable prompts) usable with zero network | Full walkthrough of all 4 tabs in Airplane Mode after force-closing the app |
| 3 | **Local State Persistence** | `0` lost checkmarks or titipan records across 5 consecutive minimize/force-close/reopen cycles and 1 JSON Backup/Restore round-trip | Manual QA on phone browser and installed Home Screen instance |
| 4 | **Public Bundle Privacy (Zero-PII)** | `0` occurrences of literal PNRs, e-ticket numbers, passport numbers, eSIM ref codes, ICV IDs, or API keys in `src/` and `dist/` | Automated `grep` scan across `src/` and `dist/` before Coolify deploy |
| 5 | **On-Time Ship** | Live HTTPS URL deployed on Coolify and signed off on phone QA before `Sat, Dec 19, 2026 12:00 WIB` | Coolify deployment log timestamp + phone checklist sign-off |

---

## 2. Non-Goals

| Non-Goal | Reason |
| :--- | :--- |
| **SAR pocket money & Bank Jago promo tracker** | Existing personal wallet app already handles cash tracking; excluding it protects the 12:00 WIB Saturday deadline. |
| **Client-side LLM calls or exposed API keys** | All LLM access for optional Bulk Import runs strictly behind `server/index.mjs` (`POST /api/parse-notes`) with `ROUTERPLEX_API_KEY` server-only. Core tabs never depend on network or LLM availability. |
| **User accounts, login, and continuous cloud sync** | All traveler state (checkmarks, custom packing items, oleh-oleh, du'a titipan, dzikr/tawaf/sa'i counts) stays strictly in `localStorage` (`umrah_pwa_v1`). Even in Phase 2, the DB is read-only at onboarding via a unique trip code. |
| **Storing or publishing sensitive travel credentials** | Public static hosting must hold zero PII (no flight PNRs, passport numbers, e-ticket numbers, eSIM reference codes, ICV IDs, or full legal passenger lists). |
| **Web push notifications and dynamic prayer-time APIs** | Web push is unreliable on iOS PWAs and unnecessary; native phone alarms handle wakeups and Haram/Nabawi adzan sets prayer times. |

---

## 3. Options Considered & Decision Log

| Question | Option Rejected | Why Rejected | Who / Date |
| :--- | :--- | :--- | :--- |
| Track SAR cash & Bank Jago ATM promos in-app? | Built-in SAR expense module | Redundant with existing wallet app; adds scope risk before noon deadline. | Athur / 2026-12-18 |
| Use RouterPlex API for alternative du'a variants? | Direct client-side RouterPlex calls | API key exposure risk and offline failure in Haram. Replaced by 1-tap Gemini prompt copy for Du'a lookup, plus an optional server-side `/api/parse-notes` proxy solely for online bulk note extraction. | Athur / 2026-12-19 |
| Store user state in a backend database? | Ongoing cloud DB + multi-user sync | Offline durability inside Haram requires `localStorage`-first state. Phase 2 keeps user progress local-only and introduces a single read-only `trip_packages` lookup during onboarding via unique code. | Athur / 2026-12-19 |
| Use Next.js SSR and path routing (`/dua`)? | Next.js + React Router path URLs | Unnecessary server runtime; path routes risk 404s on static hosts if Home Screen reopens a deep URL. | Brainstorm / 2026-12-18 |
| Load Arabic fonts from Google Fonts CDN? | External `<link>` stylesheet | Fails offline in Airplane Mode and inside Masjidil Haram; self-hosted `Digital Khatt V2` OpenType (with `Noto Naskh Arabic` fallback) works offline. | Athur / 2026-12-19 |
| Serve production bundle via static Nginx vs lightweight Node server? | Nginx-only container | Bulk note parsing needs a server-side proxy so `ROUTERPLEX_API_KEY` stays secret. Switched to a 2-stage `node:22-alpine` Dockerfile running `server/index.mjs` (dual-stack port 80) to serve `dist/` with strict cache headers plus `/api/health` and `/api/parse-notes`. | Athur / 2026-12-19 |
| Personalize hardcoded names in seed data? | Hardcoded passenger/family references | Generalized all seed itinerary, packing, and fiqh copy so the app is public-ready and uses `travelerName` from onboarding. | Athur / 2026-12-19 |
| Add Du'a Titipan as a separate 5th bottom tab? | 5-tab navigation bar | Preserves the 4-item floating pill nav (`#itinerary`, `#pack`, `#titipan`, `#dua`) by adding an `Oleh-Oleh \| Du'a Titipan` mode switcher inside `#titipan` and quick access inside `#dua`. | Athur / 2026-12-19 |

---

## 4. Solution Specification & Architecture

### 4.1 Stack & Runtime Architecture
- **Frontend:** Vite + React 19 + TypeScript + Tailwind CSS v4 + `vite-plugin-pwa` (Workbox `generateSW`, precaching `**/*.{js,css,html,ico,png,svg,woff2,otf}`).
- **Routing:** In-memory React state synchronized with URL hash (`#itinerary`, `#pack`, `#titipan`, `#dua`) and a fixed 4-tab floating pill bottom navigation bar (`>= 44x44px` touch targets for one-handed thumb reach). Zero server-side rewrite rules required.
- **Fonts & Assets:** Zero external CDN requests at runtime. Self-hosted `Plus Jakarta Sans` (`@fontsource/plus-jakarta-sans`), `Digital Khatt V2` OpenType (`public/fonts/DigitalKhattV2.otf`, SIL OFL) for crisp offline Arabic harakat, and `@fontsource/noto-naskh-arabic` fallback.
- **Server & Hosting:** 2-stage Dockerfile (`node:22-alpine` builder -> `node:22-alpine` runtime) running `server/index.mjs` on dual-stack port `80`, deployed on Coolify over HTTPS (Let's Encrypt). Serves `dist/` with strict `Cache-Control` headers (`no-cache, no-store, must-revalidate` on `/index.html`, `/sw.js`, `/manifest.webmanifest`; `immutable` on `/assets/*`), exposes `GET /api/health`, and proxies `POST /api/parse-notes` to RouterPlex using server-only `ROUTERPLEX_API_KEY`.

```mermaid
flowchart LR
  Repo["PWA Repo (Generalized Zero-PII Seed Data)"] -->|"2-stage Docker Build"| Server["Node.js Server (server/index.mjs, Coolify HTTPS)"]
  Server -->|"Precache 100% Assets via Workbox SW"| Phone["Phone Home Screen PWA"]
  Phone <-->|"Read/Write umrah_pwa_v1"| LS["Browser localStorage"]
  Phone -->|"JSON Snapshot Export/Import"| Backup["User Notes / Clipboard"]
  Phone -->|"3-Tier Copy Prompt (Online Only)"| Gemini["External Gemini App"]
  Phone -.->|"Optional Online POST /api/parse-notes"| Server
  Server -.->|"Server-only ROUTERPLEX_API_KEY"| RouterPlex["RouterPlex LLM API"]
```

### 4.2 Core User Flow

```mermaid
flowchart TD
  Open["Open PWA (Online or Airplane Mode)"] --> Onboard["First Boot: Onboarding (Traveler Name + Install Guide)"]
  Onboard --> Header["View Dual Clock (WIB | AST) + Select Tab"]
  Header -->|"#itinerary"| DayView["Select Day (Prep Day - Day 8/9)"]
  DayView --> AlertTap["Tap Alert Deep-Link (e.g. Miqat Bir Ali)"]
  AlertTap -->|"#dua"| DuaCard["Read Mazhab Syafi'i Du'a / Ruling / Shalat Sunnah / Dzikr"]
  DuaCard --> CopyBtn["Tap 'Copy Prompt for Gemini'"]
  CopyBtn --> Clip3["3-Tier Clipboard (API -> textarea -> Manual Sheet)"]
  Header -->|"#pack"| PackList["Filter / Check Items + Add Custom Item or Bulk Import"]
  Header -->|"#titipan"| TitipanSwitch["Switch: Oleh-Oleh | Du'a Titipan"]
  TitipanSwitch --> BulkModal["Optional Online Bulk Import (Distill -> Preview -> Edit -> Save)"]
  PackList --> Persist["Save Immediately to umrah_pwa_v1"]
  TitipanSwitch --> Persist
  BulkModal --> Persist
  Persist --> BackupModal["Optional: Copy/Paste JSON Backup"]
```

### 4.3 Local State & Data Schema (`localStorage` key: `umrah_pwa_v1`)

```typescript
export type TabId = 'itinerary' | 'pack' | 'titipan' | 'dua';
export type TimezoneLabel = 'WIB' | 'AST';
export type DressCode = 'Casual' | 'Putih Seragam' | 'Seragam Batik' | 'Ihram #1' | 'Ihram #2';
export type PackingCategory =
  | 'pre-departure'
  | 'already-bought'
  | 'uniforms-ihram'
  | 'sling-bag'
  | 'cabin-bag'
  | 'checked-bag';

export interface ScheduleItem {
  id: string;                 // Stable string ID, e.g. 'd4-miqat-bir-ali'
  timeLabel: string;          // Static wall-clock string, e.g. '15:30'
  tz: TimezoneLabel;          // Explicit 'WIB' or 'AST' badge
  title: string;
  details?: string;
  dressCode?: DressCode;
  alertLevel?: 'info' | 'warning';
  linkedDuaId?: string;       // Deep-links directly to matching DuaCard or FiqhRuling
  isPrepTask?: boolean;       // Renders optional completion checkbox
}

export interface DaySchedule {
  dayIndex: number;           // 0 (Prep Dec 19) through 8 (Dec 27-28)
  dateIso: string;            // '2026-12-19' .. '2026-12-27'
  shortLabel: string;         // 'Prep', 'D1', .. 'D8-9'
  title: string;
  location: string;
  items: ScheduleItem[];
}

export interface PackingItem {
  id: string;                 // Stable string ID, e.g. 'pack-kahf-kit'
  category: PackingCategory;
  label: string;
  note?: string;
  defaultChecked?: boolean;   // True only for 'already-bought' seeded items
  isCustom?: boolean;
}

export interface TitipanItem {
  id: string;
  requester: string;
  item: string;
  qty: string;
  notes?: string;
  bought: boolean;
  packed: boolean;
  createdAt: string;
}

export interface DuaTitipanItem {
  id: string;
  requester: string;
  duaText: string;            // Safe lightweight Markdown (**bold**, - bullets, 1. lists)
  notes?: string;
  prayed: boolean;
  prayedCount: number;
  createdAt: string;
}

export interface DuaCard {
  id: string;
  moment: string;
  days: number[];             // Day indices where this du'a applies
  arabic: string;
  latin: string;
  basis: string;
  geminiPrompt: string;       // Pre-engineered Mazhab Syafi'i prompt for Gemini
}

export interface FiqhRuling {
  id: string;
  title: string;
  mosqueTag?: string;         // Mosque-specific context tag
  days: number[];
  summary: string;
  practicalFix: string;
  geminiPrompt: string;
}

export interface ShalatSunnahGuide {
  id: string;
  name: string;
  scope: 'location' | 'general';
  locationBadge?: string;
  days: number[];
  rakaat: string;
  bestTime: string;
  virtue: string;
  niat: { arabic: string; latin: string; translation: string };
  howToSteps: string[];
  doa: { title: string; arabic: string; latin: string; translation: string; basis: string };
}

export interface DzikrItem {
  id: string;
  category: 'almatsurat' | 'morning-evening' | 'shalawat';
  title: string;
  period?: 'morning' | 'evening' | 'both';
  arabic: string;
  eveningArabic?: string;
  latin: string;
  eveningLatin?: string;
  translation: string;
  basis: string;
  targetCount: number | null;
}

export type BulkParseTarget = 'auto' | 'dua-titipan' | 'oleh-oleh' | 'packing';

export interface BulkParseResult {
  duaTitipan: Array<{ requester: string; duaText: string; notes?: string }>;
  titipan: Array<{ requester: string; item: string; qty: string; notes?: string }>;
  packing: Array<{ category: PackingCategory; label: string; note?: string }>;
}

export interface PersistedState {
  version: 1;
  travelerName: string;
  onboardingCompleted: boolean;
  checkedPackingIds: string[];
  customPackingItems: PackingItem[];
  deletedSeedPackingIds: string[];
  checkedPrepIds: string[];
  titipanItems: TitipanItem[];
  duaTitipanItems: DuaTitipanItem[];
  arabicFontScale: 'sm' | 'md' | 'lg' | 'xl';
  tawafLapCount: number;      // Shipped (0..7)
  saiLapCount: number;        // Shipped (0..7)
  dzikrCounts: Record<string, number>;
  dzikrDateIso: string;       // Resets daily dzikr counts on date change
  lastUpdated: string;
}
```

### 4.4 Functional Requirements

- **REQ-1: 9-Day Itinerary & Preps (`#itinerary`)**
  - Seed all 9 day blocks from `umrah_9_day_itinerary_pacing.md` (Prep Day Sat Dec 19 through Day 8-9 Sun Dec 27 - Mon Dec 28) plus the 5 Barakah & Energy Optimization reminders.
  - Display every activity with its static wall-clock string and explicit `WIB` or `AST` badge (never convert via device local timezone).
  - Header shows a compact dual clock (`WIB HH:MM | AST HH:MM`) computed purely from `Date.now()` (`UTC+7` and `UTC+3`), immune to phone timezone lag in Airplane Mode.
  - Default the active day selector using Saudi `UTC+3` date after Dec 20 `14:45 AST` (Jakarta `UTC+7` before), with 1-tap horizontal day pills across all 9 days.
  - Render high-contrast dress-code badges (`Putih Seragam`, `Seragam Batik`, `Ihram #1`, `Ihram #2`), warning callouts (tight 1h Miqat Bir Ali -> Haramain train window, Ji'ronah Ihram through lunch, Dara's Glysolid dry-skin reminder), interactive `isPrepTask` checkboxes, and 1-tap deep-link chips (`Open Du'a / Ruling ->`) that switch to `#dua` and scroll/highlight the matching card.

- **REQ-2: Baggage & Packing Checklist (`#pack`)**
  - Seed 6 categories from `umrah_packing_action_checklist.md` plus the 6 sanitized operational pre-departure flags from `umrah_trip_overview_logistics.md` section 4 (Nusuk Rawdah permits, Haramain train time & luggage truck, hotel Madinah/Makkah rooming confirmation, separate family PNRs check, passport surname check, family eSIM check -- all phrased generically without literal IDs or full passenger tables).
  - On first boot (empty `localStorage`), pre-populate `checkedPackingIds` with the 5 `already-bought` items (`Kahf Hajj & Umrah Package`, `Folding stainless scissors + nail clipper kit (Checked bag only)`, `Type G 3-pin Saudi travel adapter`, `Saudi 5G eSIM`, `Electronic ICV`).
  - Provide per-category progress counters (`checked/total`), a `Hide checked` toggle, category filter pills, and an inline `+ Add item` form + delete option for custom items (and soft-hide for seed items).

- **REQ-3: Souvenirs / Oleh-Oleh & Du'a Titipan Tracker (`#titipan`)**
  - Mode switcher (`Oleh-Oleh | Du'a Titipan`) keeps the 4-tab bottom navigation compact.
  - **Oleh-Oleh:** Local CRUD form with `Requester`, `Item`, `Qty` (default `"1"`), and optional `Notes`. Each card exposes two independent 44px touch toggles (`Bought` and `Packed`), filter chips (`All`, `To Buy`, `To Pack`, `Done`), and edit/delete with confirmation.
  - **Du'a Titipan:** Also accessible from `#dua`. Tracks prayer requests from family/friends with `Prayed / To Pray` counters, `prayedCount` round badge, `Reset Checks` for starting a new worship round, edit/delete confirmation, and a safe lightweight Markdown formatting toolbar (`**bold**`, `- ` bullets, `1. ` numbered lists) paired with `Preview` and `RichDuaText` rendering (zero raw HTML injection).

- **REQ-4: Mazhab Syafi'i Worship Suite (`#dua`)**
  - Seed offline content from `mazhab_syafi_i_fiqh_du_a_pocket_guide.md` and worship modules (`src/data/dua.ts`, `shalatSunnah.ts`, `dzikr.ts`, `dzikrAlmatsurat.ts`, `dzikrDaily.ts`, `dzikrShalawat.ts`):
    - **5 Rukun Umrah & Wajib Umrah** summary card.
    - **Mosque-tagged Fiqh Rulings** (generalized for public travelers, no hardcoded family names).
    - **10 Essential Du'a Cards** filterable by `All` or `Today's Day`.
    - **Shalat Sunnah Guides** (location-specific and general prayers with niat, steps, and post-prayer du'a).
    - **Al-Ma'tsurat, AST-aware Morning/Evening Daily Du'a, Shalawat, and Dzikr Counter** with automatic daily reset keyed by `dzikrDateIso`.
    - **Digital Khatt V2 Arabic Script** bundled locally in `public/fonts/DigitalKhattV2.otf` (with `Noto Naskh Arabic` fallback) and persisted `A- / A+` font scaling (`arabicFontScale`).
  - Every Du'a card and Ruling card has a 1-tap **"Copy Prompt for Gemini"** button using a 3-tier synchronous clipboard helper (`navigator.clipboard.writeText` -> off-screen `<textarea>` `execCommand('copy')` -> selectable manual copy bottom sheet).

- **REQ-5: Onboarding, Installability, Persistence & Backup**
  - Generalized, public-ready seed data across all tabs (no personal passenger lists or hardcoded family names).
  - First-boot **`OnboardingModal`** collects `travelerName` to personalize tab eyebrows and guides the user through platform-specific PWA Home Screen installation (`InstallGuideContent`, supporting native `beforeinstallprompt` on Android/Chrome and manual steps on iOS Safari).
  - Persist all mutations synchronously to `localStorage` under key `umrah_pwa_v1` using stable string IDs; call `navigator.storage?.persist?.()` on mount.
  - Dismissible one-time banner prompting Home Screen install when not running in `display-mode: standalone`.
  - **Backup / Restore** modal (header gear/floppy button) supports updating `travelerName`, `Copy JSON Backup`, and schema-validated `Restore from JSON` (`version === 1`).

- **REQ-6: Privacy & Coolify Deployment**
  - Zero literal PNRs, e-ticket numbers, passport numbers, eSIM reference IDs, ICV IDs, full legal passenger lists, or API keys in `src/` or `dist/`.
  - `server/index.mjs` inside the 2-stage `node:22-alpine` Dockerfile binds dual-stack port `80`, sets `Cache-Control: no-cache, no-store, must-revalidate` on `/index.html`, `/sw.js`, and `/manifest.webmanifest`, and sets `public, max-age=31536000, immutable` on `/assets/*`.
  - Full `manifest.webmanifest` (`name: "Umrah Companion"`, `short_name: "Umrah"`, `display: "standalone"`, `theme_color` + `background_color` configured, 192px & 512px PNG icons bundled locally).

- **REQ-7: 7-Lap Tawaf / Sa'i Counter (Shipped)**
  - Sticky widget in `#dua` with `+1 Lap` and `Reset` buttons for Tawaf (`0-7`) and Sa'i (`0-7`), persisted in `tawafLapCount` and `saiLapCount`.

- **REQ-8: Optional Online Bulk Import (`POST /api/parse-notes`, Shipped)**
  - Available from **Du'a Titipan**, **Oleh-Oleh**, and **Packing** (`BulkImportModal`). Core app stays 100% offline-first; offline status disables parsing cleanly with a notice.
  - Calls `POST /api/parse-notes` on `server/index.mjs`, which proxies to RouterPlex (`ROUTERPLEX_API_KEY` stays server-only).
  - Category-aware distillation prompt strips chat timestamps, greetings, emojis, and conversational filler while preserving original language (Indonesian or English) and returning strict JSON:
    - **`duaTitipan`:** Clean, reverent, readable prayer phrasing grouped per sender using supported lightweight Markdown only (`**bold**`, `- `, `1. `). Moves location/timing/source context to `notes`.
    - **`titipan` (Oleh-Oleh):** Splits multi-item requests into separate scannable entries with concise `item` (2-6 words), compact `qty` + unit, and optional `notes`.
    - **`packing` (Custom Item):** Splits lists into crisp checklist labels (2-6 words) with best-fit category mapping and concise optional `note`.
  - Post-parse sanitizer strips em-dashes/en-dashes and bounds field lengths (`cleanInlineText` and `cleanMultilineText`).
  - Review UI shows **rendered `RichDuaText` preview** by default for Du'a Titipan (with `Edit / Preview` toggle and editable `Notes`), explicit associated labels across all review fields, `>= 44px` touch targets, progressive auto-sizing textareas (`field-sizing: content`), and opt-in checkboxes so nothing is saved locally until confirmed.

---

## 5. Gherkin Acceptance Criteria

### Scenario 1: Offline Cold-Start in Airplane Mode (REQ-5, REQ-6)
* **Given** the PWA is installed on Athur's phone Home Screen from the Coolify HTTPS URL and opened once while online
* **When** the phone is switched to Airplane Mode (Wi-Fi OFF, cellular OFF), the app is force-closed, and reopened from the Home Screen icon
* **Then** the app renders the active tab within `500 ms` with zero network error screens, and all 4 tabs (`#itinerary`, `#pack`, `#titipan`, `#dua`) render complete schedule, checklist, and Arabic du'a content.

### Scenario 2: Dual Timezone Display & Itinerary Deep-Link (REQ-1)
* **Given** Athur is viewing Day 4 (`Wed, Dec 23`) on `#itinerary` while the phone OS timezone is still `WIB (UTC+7)`
* **When** he inspects the `15:30` Miqat Dzul Hulaifah item and taps its linked Du'a chip
* **Then** the item displays `15:30 AST` (never shifted to `19:30`), the header displays both `WIB` and `AST` times derived from UTC, and the app switches to `#dua` and highlights the **Niat Umrah** and **Talbiyah** cards.

### Scenario 3: Packing Persistence Across Browser Minimization & Filter (REQ-2, REQ-5)
* **Given** Athur is on `#pack` with `5` items pre-checked under `Already Bought / On Hand`
* **When** he checks `3` items in `Cabin Bag`, adds a custom item `"Extra safety pins"`, toggles `Hide checked` ON, minimizes the browser for 10 minutes, and reopens it
* **Then** the `3` checked `Cabin Bag` items remain hidden under `Hide checked`, `"Extra safety pins"` remains visible, and the `Cabin Bag` counter still reflects `+3` checked items.

### Scenario 4: Titipan Two-Stage Bought & Packed Tracking (REQ-3)
* **Given** Athur adds a titipan entry (`Requester: "Bunda"`, `Item: "Kurma Ajwa"`, `Qty: "2 kg"`) on `#titipan`
* **When** he marks `Bought` as true while leaving `Packed` as false, and selects the `To Pack` filter chip
* **Then** `"Kurma Ajwa (2 kg) - Bunda"` appears under `To Pack`, disappears from `To Buy`, and moves to `Done` only after `Packed` is toggled true.

### Scenario 5: Arabic Font Scaling & 3-Tier Copy Prompt for Gemini (REQ-4)
* **Given** Athur is reading the **Rukun Yamani -> Hajar Aswad** card on `#dua`
* **When** he taps `A+` twice and taps **"Copy Prompt for Gemini"**
* **Then** the Arabic text size steps up (`24px` -> `28px` -> `32px`) and persists after reload, the clipboard receives the pre-engineered Mazhab Syafi'i prompt (or the manual copy sheet opens if clipboard API is blocked), and a visible confirmation badge appears for `>= 2 seconds`.

### Scenario 6: JSON Backup & Restore Recovery (REQ-5)
* **Given** Athur has checked `10` packing items and added `2` titipan entries
* **When** he exports JSON via `Copy JSON Backup`, clears browser `localStorage`, pastes the JSON into `Restore from JSON`, and confirms restore
* **Then** all `10` packing checkmarks and both titipan entries are restored with zero schema errors, and invalid/non-v1 JSON strings are rejected with a clear inline error without wiping existing state.

### Scenario 7: Zero-PII Static Bundle Gate (REQ-6)
* **Given** the production build (`dist/`) has been generated
* **When** a text search scans `src/` and `dist/` for the trip's literal PNR codes, e-ticket numbers, eSIM ref, ICV ID, and `ROUTERPLEX_API_KEY`
* **Then** the scan returns `0` matches.

### Scenario 8: Bulk Import Distillation & Rendered Du'a Review (REQ-8)
* **Given** the user is online and pastes a messy WhatsApp chat containing greetings, emojis, 2 prayer intentions for "Mama" with a Raudhah location note, 2 oleh-oleh requests, and 2 packing reminders into `BulkImportModal`
* **When** the user taps `Parse Notes`
* **Then** `POST /api/parse-notes` returns cleaned entries with filler removed, Du'a Titipan grouped into one bullet/bold entry rendered via `RichDuaText` by default (with `notes` holding `"Bacakan di Raudhah"` and an `Edit / Preview` toggle to adjust fields), Oleh-Oleh split into 2 scannable items with compact `qty`, and Packing split into 2 short checklist labels mapped to valid categories, saving only checked entries to `localStorage` on confirmation.

### Scenario 9: Du'a Titipan Round Reset (REQ-3)
* **Given** the user has saved `3` Du'a Titipan entries and marked all `3` as prayed (`prayedCount: 1`)
* **When** the user taps `Reset Checks` before a second worship round
* **Then** all `3` entries return to `To Pray` while retaining their `Prayed 1x` badge counts in `localStorage`.

---

## 6. Risks & Actionable Mitigations

| Risk | Likelihood | Impact | Actionable Mitigation | Owner |
| :--- | :--- | :--- | :--- | :--- |
| **PII leakage in public bundle** | Medium | High | Run an explicit regex/string `grep` against `src/` and `dist/` for all tokens from `.env` and `umrah_trip_overview_logistics.md` / `umrah_packing_action_checklist.md` before every Coolify deploy. | Athur |
| **iOS Safari 7-day `localStorage` eviction** | Medium | High | Trigger `Add to Home Screen` banner on first load (standalone PWAs get durable storage) + provide 1-tap `Copy JSON Backup` so Athur saves a snapshot to Notes/WhatsApp before boarding. | Athur |
| **Coolify TLS / HTTPS setup delays** | Medium | High | Deploy an empty HTTPS PWA shell to Coolify in Hours 1-2 to prove domain DNS, Let's Encrypt TLS, and Service Worker registration before coding full UI. | Athur |
| **Offline Arabic font / harakat failure** | Low | High | Bundle zero external CDN requests; precache all local font/CSS assets via Workbox and verify Arabic diacritics in Airplane Mode on the actual phone at 09:00 WIB. | Athur |
| **Mobile Clipboard API blocked in webview** | Medium | Medium | Wrap clipboard writes in a synchronous 3-tier helper (`navigator.clipboard.writeText` -> hidden `<textarea>` `execCommand` -> selectable prompt sheet) with no `await` before `writeText`. | Athur |
| **12:00 WIB deadline overrun** | Medium | High | Enforce a hard Feature Freeze at `09:00 WIB Sat Dec 19`; keep REQ-7 (Tawaf counter) strictly behind the 09:00 gate; reserve 09:00-12:00 WIB solely for phone QA and bug fixes. | Athur |

---

## 7. Build Order & Verification Timeline

1. **Hours 1-2 (Deploy-First Shell):** Scaffold Vite + React + TS + Tailwind + `vite-plugin-pwa` + 2-stage Nginx Dockerfile (`no-cache` on `index.html` and `sw.js`). Deploy placeholder shell to Coolify and verify HTTPS + Home Screen install.
2. **Hours 2-6 (Data & 4 Core Modules):** Build sanitized `src/data/*.ts`, `useLocalStorage` (`umrah_pwa_v1`) + JSON Backup/Restore, 4-tab bottom bar + UTC dual-clock header, and all 4 modules (`#itinerary`, `#pack`, `#titipan`, `#dua`) with 3-tier clipboard copy.
3. **Hours 6-8 (Polish & PII Gate):** Tune 44px touch targets, dark/Fajr-friendly contrast, `A- / A+` Arabic sizing, run PII `grep` check on `src/` and `dist/`, and push final production deploy to Coolify.
4. **09:00 WIB Sat, Dec 19 (Hard Feature Freeze):** Stop adding features (skip REQ-7 if not already done).
5. **09:00-12:00 WIB Sat, Dec 19 (Real-Phone QA):** Install updated PWA to Athur's phone Home Screen, copy a JSON backup snapshot, toggle Airplane Mode ON, force-close and reopen, and verify all 7 Gherkin scenarios pass.

---

## 8. Future Improvement (Phase 2): Organizer Admin Portal & Unique Code Onboarding

To support public adoption beyond a single traveler or family without compromising the companion PWA's offline-first, local-storage design, Phase 2 introduces a **separate Admin repository** for trip organizers paired with a **minimal, read-only unique-code lookup** during onboarding.

### 8.1 Separate Repository & Target Persona
- **Repository:** `umrah-companion-admin` (separate repo and deployment from `umrah-companion-app` to keep the mobile PWA bundle lean and isolate admin authentication and write endpoints).
- **Platform:** **Desktop web app** (optimized for table/form editing of multi-day itineraries and packing lists rather than one-handed mobile use).
- **Persona:** **Trip Leader / Tour Leader / Travel Organizer (Muthawif / Biro Travel)** managing group preparation before departure.
- **Core Admin Capabilities:**
  - Create, edit, clone, and archive trip packages.
  - Configure trip metadata: trip title, organizer/travel name, departure and return dates, **number of days** (dynamic, not locked to 9 days), and timezone metadata (`WIB`/`AST` or configurable origin offset).
  - Author the **Itinerary Guideline** (`DaySchedule[]`: day headers, locations, dress codes, operational alerts, prep tasks, and optional `linkedDuaId` references).
  - Author the **Packing Checklist** (`PackingItem[]` across the 6 packing categories, plus optional custom notes and `defaultChecked` hints).
  - Generate and publish a short, human-typable **Unique Code** (e.g. `UMR-84K2`) to share with jama'ah via WhatsApp or printed briefing sheets.

### 8.2 Minimal Database & Read-Only Contract
Keep persistence intentionally small: **one simple table** storing only non-sensitive template data (zero PNRs, passport numbers, e-tickets, or passenger lists).

```sql
CREATE TABLE trip_packages (
  code            VARCHAR(16) PRIMARY KEY, -- Uppercase, unambiguous chars (e.g. 'UMR-84K2')
  trip_meta       JSONB NOT NULL,          -- { title, organizerName, startDateIso, numDays, originTz }
  itinerary_json  JSONB NOT NULL,          -- DaySchedule[]
  packing_json    JSONB NOT NULL,          -- PackingItem[]
  schema_version  INTEGER NOT NULL DEFAULT 1,
  is_active       BOOLEAN NOT NULL DEFAULT TRUE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

- **Companion PWA Endpoint (read-only, single query):** `GET /api/trips/:code`
  - Case-insensitive lookup (`UPPER(TRIM(code))`).
  - Returns `200` with `{ code, schemaVersion, tripMeta, itinerary, packing }` for active packages, `404` for unknown/inactive codes, and `429` under basic rate limiting to deter code scraping.
  - All write endpoints (`POST`, `PUT`, `DELETE`) and organizer auth live strictly in the Admin repo.

### 8.3 Architecture & One-Time Hydration Flow

```mermaid
flowchart LR
  Admin["Organizer Desktop Web (umrah-companion-admin repo)"] -->|"Authenticated CRUD"| DB[("Simple DB Table: trip_packages")]
  Code["Unique Code (e.g. UMR-84K2)"] -.->|"Shared via WhatsApp / Briefing"| User["Jama'ah Traveler"]
  User -->|"Optional Entry on Onboarding"| PWA["Companion Mobile PWA (umrah-companion-app)"]
  PWA -->|"One-time GET /api/trips/:code (Online)"| DB
  PWA -->|"Validate & Seed Snapshot Once"| LS["Browser localStorage (umrah_pwa_v1)"]
  LS -->|"100% Offline Runtime (Zero Write-Back)"| PWA
```

### 8.4 Companion PWA Integration Principles (Local-First Preserved)
- **Optional Trip Code in `OnboardingModal`:** Alongside `Traveler Name`, display an optional `Trip Code` input (e.g. `UMR-84K2`). Leaving it blank continues immediately with the built-in default template.
- **Minimal DB Interaction (Read-Only Once):** Entering a code triggers a single `GET /api/trips/:code` request. After schema validation, the returned `tripMeta`, `itinerary`, and `packing` arrays are stored locally in `umrah_pwa_v1` as the user's baseline template.
- **Zero Ongoing DB Dependency:** After onboarding hydration, every checkmark, custom packing item, oleh-oleh, du'a titipan, dzikr count, and tawaf/sa'i lap stays strictly in `localStorage`. No user accounts, no companion login, no background polling, and no write-back to the database.
- **Safe Later Update:** Users can also enter or switch a trip code later from the **Profile / Backup** modal with an explicit confirmation prompt clarifying whether to keep personal `titipanItems` / `duaTitipanItems` / custom packing items when replacing the itinerary and seed packing template.
- **Offline Resilience:** If the user enters a code while offline or the lookup fails, display a clear inline error and offer `Continue with Default Template` or `Retry` so onboarding is never blocked.

### 8.5 Phase 2 Gherkin Acceptance Criteria

#### Scenario 10: Admin Publishes Trip Package & Generates Unique Code
* **Given** an authenticated Tour Leader is using `umrah-companion-admin` on desktop
* **When** they configure a 12-day Umrah trip with title, dates, organizer name, custom itinerary days, and packing items, and click `Publish`
* **Then** the package is saved in `trip_packages` with `is_active = TRUE` and a unique human-typable code (e.g. `UMR-84K2`) is returned and copyable for jama'ah distribution.

#### Scenario 11: Companion PWA Onboarding Hydrates Once from Unique Code
* **Given** a new traveler opens `umrah-companion-app` while online
* **When** they enter their name and trip code `UMR-84K2` on `OnboardingModal` and submit
* **Then** the app calls `GET /api/trips/UMR-84K2` once, validates the payload, writes the 12-day itinerary and packing template into `localStorage` (`umrah_pwa_v1`), and renders all subsequent sessions and Airplane Mode launches with zero further DB requests.

#### Scenario 12: Onboarding Without Code or With Invalid/Offline Code
* **Given** a traveler opens `OnboardingModal` without a code, with an unknown code, or while offline
* **When** they skip the code field or encounter a lookup error and choose `Continue with Default Template`
* **Then** the app initializes cleanly using the built-in default template in `localStorage`, and all offline features work immediately.
