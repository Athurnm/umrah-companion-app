# PRD: Umrah Companion Mobile PWA

| Field | Value |
| :--- | :--- |
| **Title** | Umrah Companion Mobile PWA |
| **Owner** | Athur Naufan Muharam (`Athurnm`) |
| **Tier** | S (single-user static web app, <12 hours build, zero backend or external APIs) |
| **Stage** | Solution |
| **Target Ship** | Sat, Dec 19, 2026, 12:00 WIB (Feature Freeze: 09:00 WIB) |
| **Links** | [concepts_brief.md](concepts_brief.md), [umrah_9_day_itinerary_pacing.md](docs/umrah_9_day_itinerary_pacing.md), [umrah_packing_action_checklist.md](docs/umrah_packing_action_checklist.md), [mazhab_syafi_i_fiqh_du_a_pocket_guide.md](docs/mazhab_syafi_i_fiqh_du_a_pocket_guide.md), [umrah_trip_overview_logistics.md](docs/umrah_trip_overview_logistics.md) |
| **RACI** | **A / R:** Athur Naufan Muharam (Operator & Solo User). No other stakeholders. |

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
| **Live RouterPlex LLM API integration** | Calling an LLM API from a static site exposes credentials or requires building and securing a backend proxy, and fails offline inside Masjidil Haram. |
| **Server-side database, auth, and multi-user family sync** | Strictly single-user on Athur's phone; browser-local storage plus JSON Backup/Restore avoids schema, migration, and network sync failures. |
| **Storing or publishing sensitive travel credentials** | Public static hosting must hold zero PII (no flight PNRs, passport numbers, e-ticket numbers, eSIM reference codes, ICV IDs, or full legal passenger lists). |
| **Web push notifications and dynamic prayer-time APIs** | Web push is unreliable on iOS PWAs and unnecessary; native phone alarms handle wakeups and Haram/Nabawi adzan sets prayer times. |

---

## 3. Options Considered & Decision Log

| Question | Option Rejected | Why Rejected | Who / Date |
| :--- | :--- | :--- | :--- |
| Track SAR cash & Bank Jago ATM promos in-app? | Built-in SAR expense module | Redundant with existing wallet app; adds scope risk before noon deadline. | Athur / 2026-12-18 |
| Use RouterPlex API for alternative du'a variants? | Live RouterPlex integration + Coolify DB | API key exposure risk, proxy overhead, offline failure in Haram; replaced by 1-tap Gemini prompt copy. | Athur / 2026-12-18 |
| Store user state in a backend database? | Coolify Postgres/SQLite + multi-user sync | Single-user on one phone; `localStorage` + Copy/Paste JSON backup eliminates backend complexity. | Athur / 2026-12-18 |
| Use Next.js SSR and path routing (`/dua`)? | Next.js + React Router path URLs | Unnecessary server runtime; path routes risk 404s on static Nginx if Home Screen reopens a deep URL. | Brainstorm / 2026-12-18 |
| Load Arabic fonts from Google Fonts CDN? | External `<link>` stylesheet | Fails offline in Airplane Mode and inside Masjidil Haram; self-hosted WOFF2 or system Arabic stack works offline. | Brainstorm / 2026-12-18 |
| Deploy via Nixpacks auto-detect on Coolify? | Nixpacks default static build | Less predictable caching headers; a 2-stage Dockerfile (`node:20-alpine` -> `nginx:alpine`) enforces `no-cache` on `index.html` and `sw.js`. | Brainstorm / 2026-12-18 |

---

## 4. Solution Specification & Architecture

### 4.1 Stack & Runtime Architecture
- **Frontend:** Vite + React + TypeScript + Tailwind CSS + `vite-plugin-pwa` (Workbox `generateSW`, precaching `**/*.{js,css,html,ico,png,svg,woff2}`).
- **Routing:** In-memory React state synchronized with URL hash (`#itinerary`, `#pack`, `#titipan`, `#dua`) and a fixed 4-tab bottom navigation bar (`>= 44x44px` touch targets for one-handed thumb reach). Zero server-side rewrite rules required.
- **Fonts & Assets:** Zero external CDN requests at runtime. Bundle either one self-hosted Arabic WOFF2 subset (e.g. `Noto Naskh Arabic`) or rely on clean system Arabic stack (`'Geeza Pro', 'Noto Naskh Arabic', serif`) rendered at `22px-26px` with `line-height: 2.0`.
- **Hosting:** 2-stage Dockerfile (`node:20-alpine` build -> `nginx:alpine` serve) deployed on Coolify over HTTPS (Let's Encrypt).

```mermaid
flowchart LR
  Repo["Static Repo (Zero PII Seed Data)"] -->|"2-stage Docker Build"| Coolify["Coolify Nginx HTTPS"]
  Coolify -->|"Precache 100% Assets via Workbox SW"| Phone["Phone Home Screen PWA"]
  Phone <-->|"Read/Write umrah_pwa_v1"| LS["Browser localStorage"]
  Phone -->|"JSON Snapshot Export/Import"| Backup["User Notes / Clipboard"]
  Phone -->|"3-Tier Copy Prompt (Online Only)"| Gemini["External Gemini App"]
```

### 4.2 Core User Flow

```mermaid
flowchart TD
  Open["Open PWA (Online or Airplane Mode)"] --> Header["View Dual Clock (WIB | AST) + Select Tab"]
  Header -->|"#itinerary"| DayView["Select Day (Prep Day - Day 8/9)"]
  DayView --> AlertTap["Tap Alert Deep-Link (e.g. Miqat Bir Ali)"]
  AlertTap -->|"#dua"| DuaCard["Read Verified Mazhab Syafi'i Du'a / Ruling"]
  DuaCard --> CopyBtn["Tap 'Copy Prompt for Gemini'"]
  CopyBtn --> Clip3["3-Tier Clipboard (API -> textarea -> Manual Sheet)"]
  Header -->|"#pack"| PackList["Filter / Check Items + Add Custom Item"]
  Header -->|"#titipan"| TitipanList["Add Souvenir + Toggle Bought / Packed"]
  PackList --> Persist["Save Immediately to umrah_pwa_v1"]
  TitipanList --> Persist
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

export interface DuaCard {
  id: string;
  moment: string;
  days: number[];             // Day indices where this du'a applies
  arabic: string;
  latin: string;
  basis: string;
  geminiPrompt: string;       // Pre-engineered Mazhab Syafi'i prompt for Gemini
}

export interface PersistedState {
  version: 1;
  checkedPackingIds: string[];
  customPackingItems: PackingItem[];
  deletedSeedPackingIds: string[];
  checkedPrepIds: string[];
  titipanItems: TitipanItem[];
  arabicFontScale: 'sm' | 'md' | 'lg' | 'xl';
  tawafLapCount: number;      // Stretch P1 (0..7)
  saiLapCount: number;        // Stretch P1 (0..7)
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

- **REQ-3: Souvenirs / Titipan Tracker (`#titipan`)**
  - Local CRUD form with `Requester`, `Item`, `Qty` (default `"1"`), and optional `Notes`.
  - Each card exposes two independent 44px touch toggles: `Bought` and `Packed` (since buying in Madinah/Makkah happens separately from packing the extra tote for the 2-piece `SV822` return).
  - Filter chips: `All`, `To Buy` (`!bought`), `To Pack` (`bought && !packed`), `Done` (`bought && packed`), plus an edit/delete action with confirmation.

- **REQ-4: Mazhab Syafi'i Sunnah & Du'a Pocket Guide (`#dua`)**
  - Seed offline content from `mazhab_syafi_i_fiqh_du_a_pocket_guide.md`:
    - Section A: **5 Rukun Umrah & Wajib Umrah** summary card.
    - Section B: **6 Trip-Specific Practical Rulings** (Musafir Jama'/Qashar, Tawaf wudhu with Dara -- hold sleeve/abaya/strap, Sa'i wudhu, Ji'ronah lunch Ihram prohibitions, Tahallul 3-strand minimum vs *halq*, Tawaf Wada post-tawaf brevity).
    - Section C: **10 Essential Du'a Cards** (Niat Umrah, Talbiyah, Hajar Aswad, Rukun Yamani -> Hajar Aswad, 2 Rak'at Post-Tawaf, Drinking Zamzam, Safa Start, Atop Safa & Marwa, Entering Mosque, Madinah Salam), filterable by `All` or `Today's Day`.
  - Include an `A- / A+` Arabic font-size control (`20px`, `24px`, `28px`, `32px`) persisted in `arabicFontScale`.
  - Every Du'a card and Ruling card has a 1-tap **"Copy Prompt for Gemini"** button using a 3-tier synchronous clipboard helper:
    1. `navigator.clipboard.writeText(prompt)` called synchronously inside click handler (no preceding `await`).
    2. Fallback: off-screen `<textarea>` + `select()` + `document.execCommand('copy')`.
    3. Last resort: open a modal bottom sheet with the prompt pre-selected so Athur can tap native Copy.
  - Pre-engineered prompt format injects: Mazhab Syafi'i context, exact ritual moment, and a request for other authentic Qur'an/Hadith variants with Arabic (full harakat), Latin transliteration, Indonesian/English meaning, and hadith grading.

- **REQ-5: Persistence, Backup & Installability**
  - Persist all mutations synchronously to `localStorage` under key `umrah_pwa_v1` using stable string IDs.
  - Call `navigator.storage?.persist?.()` on app mount.
  - Show a dismissible one-time banner prompting Athur to install via **Add to Home Screen** when not running in `display-mode: standalone`.
  - Provide a compact **Backup / Restore** drawer (accessible from header gear icon): `Copy JSON Backup` (using the 3-tier clipboard helper) and `Restore from JSON` textarea with schema validation (`version === 1`) before overwriting state.

- **REQ-6: Privacy & Coolify Deployment**
  - Zero literal PNRs, e-ticket numbers, passport numbers, eSIM reference IDs, ICV IDs, full legal passenger lists, or API keys in `src/` or `dist/`.
  - `nginx.conf` inside the 2-stage Dockerfile sets `Cache-Control: no-cache, no-store, must-revalidate` on `/index.html` and `/sw.js`, and `Cache-Control: public, max-age=31536000, immutable` on `/assets/*`.
  - Full `manifest.webmanifest` (`name: "Umrah Companion"`, `short_name: "Umrah"`, `display: "standalone"`, `theme_color` + `background_color` configured, 192px & 512px PNG icons bundled locally).

- **REQ-7: 7-Lap Tawaf / Sa'i Counter (Stretch P1)**
  - Build ONLY if REQ-1 through REQ-6 are complete before `09:00 WIB Sat Dec 19`.
  - Compact sticky widget at the top of `#dua` with `+1 Lap` and `Reset` buttons for Tawaf (`0-7`) and Sa'i (`0-7`), persisted in `tawafLapCount` and `saiLapCount`.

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
