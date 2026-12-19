# DESIGN.md - Umrah Companion Mobile PWA

> **Antislop Mode:** Mode 1 (DURING) - `antislop` + `antislop-ui` + `ui-ux-pro-max` mobile guidelines.
> **Design DNA Source:** `dna:recipe-app-bento-dna` (via `needmcp`).
> **Design Read:** Reading this as: Mobile offline travel & worship companion PWA for a solo Umrah traveler, in a Recipe-App Bento DNA warm-modular style, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

---

## 1. Visual Direction & DNA Reconciliation (R-37, R-31)

`dna:recipe-app-bento-dna` establishes a warm, compartmentalized mobile bento grammar: a cream canvas, one saturated lead hero card per screen, hairline-bordered white bento cards (`28px` radius), oversized stat numerals paired with uppercase micro labels, `16px` tinted feed rows with `40px` icon tiles, and a floating `30px`-radius bottom pill navigation bar with an active dot indicator.

To align `recipe-app-bento-dna` with `antislop-ui` and Masjidil Haram / 03:00 Fajr legibility:
- **Kept from DNA:** Single-column mobile canvas (`max-width: 480px`), 1 saturated hero card per tabbed screen, `28px` bento cards with hairline borders on white surfaces, oversized `36-40px` stat numerals with uppercase labels, `16px` tinted checklist/itinerary rows with `40px` icon tiles, `44x24px` pill toggles, `12px`-radius primary CTA bars, and the mandatory 4-item floating pill nav (`30px` radius, `max-width: 332px`).
- **Dropped from DNA (R-04, R-05, R-09, R-31):** Organic corner blobs, ghost corner watermark icons, food cutout photography, and redundant eyebrow pills that merely repeat the `H1` title. Every eyebrow label used here carries distinct operational metadata (day location, category context, or Mazhab scope) not repeated in the `H1`.

---

## 2. Color Tokens (Daylight Haram Light & 03:00 Fajr Dark)

Active palette obeys R-29 (2 core colors + 1 deliberate accent + neutrals) and R-34 (both themes verified >= 4.5:1 WCAG AA contrast).

| DNA Token Binding | Role in UI | Light Mode (Daylight) | Dark Mode (03:00 Fajr) | Verified Contrast |
| :--- | :--- | :--- | :--- | :--- |
| `--color-background` | App canvas | `#FBF7F0` (Warm Cream) | `#111614` (Deep Slate) | Base canvas |
| `--color-surface-card` | White/dark bento cards | `#FFFFFF` | `#1A221F` | Card surface |
| `--color-surface-muted` | Tinted `16px` feed rows | `#F3EDE2` | `#222D29` | Subtle surface |
| `--color-primary` | Saturated hero fill & primary CTA | `#164E3F` (Madinah Emerald) | `#1E6B56` | Core brand |
| `--color-on-primary` | Text/icons on primary fill | `#FFFFFF` | `#FFFFFF` | Light `9.56:1`, Dark `6.38:1` |
| `--color-secondary` | Soft tinted bento stat cells | `#E8EFEA` | `#222D29` | Light `14.43:1`, Dark `12.62:1` (vs fg) |
| `--color-warning` | Single deliberate accent (active nav dot/icon, tight-window alerts, key badges) | `#B45309` (Warm Terracotta) | `#F09348` (Lantern Amber) | Light `5.02:1` on `#FFF` (`4.70:1` on `#FBF7F0`), Dark `7.81:1` vs `#111614` |
| `--color-on-warning` | Text/icons on warning fill | `#FFFFFF` | `#111614` | Light `5.02:1`, Dark `7.81:1` |
| `--color-foreground` | Primary body & headings | `#1A1E1B` | `#F4F1EA` | Light `16.86:1` (card), Dark `14.40:1` (card) |
| `--color-foreground-muted` | Meta, captions, secondary notes | `#525B55` | `#B2BDB7` | Light `7.03:1` (card), Dark `8.40:1` (card) |
| `--color-border` | Hairline border on non-saturated cards | `#E4DCCF` | `#2C3934` | >= 1px crisp separation |
| `--color-primary-subtle` | Icon tile tint & active chip bg | `#DCE9E3` | `#1A3A31` | Subtle container |
| `--color-success-subtle` | Bought / Done status tint | `#DCF2E4` | `#193829` | Status container |
| `--color-warning-subtle` | Warning callout row tint | `#FEF3C7` | `#3B2613` | Alert container |
| `--elevation-level-1` | Bento card soft lift | `0 2px 10px rgba(26, 30, 27, 0.05)` | `0 2px 10px rgba(0, 0, 0, 0.28)` | Single-layer shadow <= 20px blur |
| `--elevation-level-3` | Floating pill nav & sticky sheet bar | `0 10px 20px rgba(26, 30, 27, 0.14)` | `0 10px 20px rgba(0, 0, 0, 0.45)` | Floats nav above scroll feed |

---

## 3. Typography & Offline Arabic Script

Zero external CDN font calls (`fonts.googleapis.com` is forbidden so the app never stalls or degrades offline in Airplane Mode).

### 3.1 UI Typography (Geometric Humanist Sans)
- **Font Family:** Self-hosted `Plus Jakarta Sans` WOFF2 (regular, semibold, bold, extrabold) with system fallback `-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Segoe UI', sans-serif`. Chosen for friendly geometric warmth matching Indonesian/Umrah mobile legibility instead of generic Inter or monospace defaults (R-06).
- **Scale Roles (aligned with `recipe-app-bento-dna`, bumped >= `12px` for mobile legibility where needed):**
  - `Display`: `32px` bold, `tracking-tight`, `leading-tight` (hero milestone title)
  - `Heading 1`: `28px` bold, `tracking-tight` (screen title)
  - `Heading 2`: `15px` bold uppercase (section header)
  - `Heading 3`: `13px` bold (card title)
  - `Body`: `13-14px` semibold (feed row & checklist label)
  - `Body Small`: `12px` medium/semibold (supporting notes & basis)
  - `Micro / Eyebrow`: `10-11px` bold uppercase, `tracking-wider` (only for distinct context such as `DAY 4 · MADINAH -> MAKKAH` or `WIB` / `AST` timezone badges)
  - `Numeric Hero`: `36-40px` extrabold/black, `leading-none`, `tabular-nums` (stat bento numerals)

### 3.2 Arabic Du'a Script (Offline-First RTL)
- **Font Family:** Self-hosted `Digital Khatt V2` OpenType (SIL OFL, precached by Workbox), falling back to `'Noto Naskh Arabic', 'Geeza Pro', serif`.
- **Attributes:** Always set `dir="rtl"` and `lang="ar"`, true calligraphic weight `400` (`font-synthesis: none`), `line-height: 2.28`, `word-spacing: 0.08em`, `max-width: 36ch` centered for readable RTL line width, and crisp vowel-mark (*harakat*) clearance.
- **User Scaler (`A- / A+`):** 4 persisted steps (`sm: 22px`, `md: 26px`, `lg: 31px`, `xl: 36px`), default `md (26px)`.

---

## 4. Shape, Elevation, Motion & Iconography

- **Radius Scale (R-11):**
  - Saturated Hero Cards: `28px` (`rounded-[28px]`)
  - White Hairline Bento Cards: `28px` (`rounded-[28px]`, `1px solid var(--color-border)`, `--elevation-level-1`)
  - Tinted Feed / Checklist Rows & Modal Sheets: `16px` (`rounded-[16px]`)
  - Icon Tiles: `12px` (`rounded-[12px]`, `36-40px` square tinted disc)
  - Primary Action CTA Bars (e.g., `Copy Prompt for Gemini`, `+ Add Titipan`): `12px` (`rounded-[12px]`, height >= `44px`) -- distinct from pill filter chips
  - Filter Chips & Dress-Code Badges: `9999px` (`rounded-full`)
  - Floating Pill Nav: `30px` (`rounded-[30px]`)
  - Toggle Switch: `44x24px` pill track with `20px` white circular knob
- **Elevation & Blur Caps (R-10, R-12, R-13):**
  - Saturated hero cards have zero border and zero shadow (their color saturation establishes hierarchy).
  - White bento cards use `--elevation-level-1` only.
  - Blur/frosted backdrop (`backdrop-filter: blur(12px)`) is restricted to at most 1 element: the floating pill nav (or sticky bottom sheet header). Zero glow effects (`box-shadow` glow forbidden).
- **Motion (Dial: MOTION 1, R-19):**
  - Subtle `100-150ms` press feedback (`active:scale-[0.98]` or background/opacity shift without shifting neighbor layout bounds).
  - Zero continuous pulse animations, zero floating/bouncing loops, zero staggered scroll-reveal theater.
  - Respect `@media (prefers-reduced-motion: reduce)` by disabling transforms/transitions.
- **Iconography (R-04):**
  - **Phosphor Icons** (`@phosphor-icons/react`) at consistent `regular` / `duotone` weights (`22px` in Floating Pill Nav, `20px` inside `40px` tinted row tiles, `16px` inline badges).
  - Decorative icons beside text use `aria-hidden="true"`. Standalone icon buttons carry explicit `aria-label` and `44x44px` minimum hit targets. Zero emojis in UI chrome.

---

## 5. Layout, Safe Areas & Navigation Contract

- **Viewport Frame:** Single-column mobile flow (`max-width: 480px`, `margin: 0 auto`), `20px` horizontal screen padding, `12px` gap between bento cards and sections, `10px` vertical gap between feed rows.
- **Safe Area Compliance:**
  - Top header respects `env(safe-area-inset-top)`.
  - Scrollable main content adds `padding-bottom: calc(108px + env(safe-area-inset-bottom))` so the floating pill nav never obscures the bottom row or CTA.
- **Compact Top Utility Strip (NOT a full-width nav bar):**
  - Left: Dual-clock pill (`WIB HH:MM | AST HH:MM`) computed from UTC (`UTC+7` and `UTC+3`) with `tabular-nums`.
  - Right: Two `44x44px` icon buttons: **Fajr Dark Mode Toggle** (`Sun` / `Moon` icon) and **Backup / Settings Drawer** (`SlidersHorizontal` / `FloppyDisk` icon).
- **Mandatory Floating Pill Navigation (`recipe-app-bento-dna` contract):**
  - Fixed centered at bottom: `bottom: calc(20px + env(safe-area-inset-bottom))`, `width: 85%`, `max-width: 332px`, `border-radius: 30px`, `padding: 8px 20px`, `--elevation-level-3`, surface `var(--color-surface-card)` with `1px solid var(--color-border)`.
  - **4 Fixed Items in Order:**
    1. `Itinerary` (`#itinerary`, Calendar/Compass icon)
    2. `Pack` (`#pack`, Backpack/CheckSquare icon)
    3. `Titipan` (`#titipan`, Bag/Gift icon)
    4. `Du'a` (`#dua`, BookOpenText icon)
  - Each button is `48x48px` with `22px` icon. Exactly one active item renders `--color-warning` icon color plus a static `6px` circular dot directly beneath it (real active route state, zero glow or pulse).
  - On `#dua` or when a modal bottom sheet (Add Titipan / JSON Backup / Manual Copy Fallback) is open, modal overlays sit above the nav and close cleanly with `Escape` or a `44x44px` close button.

---

## 6. Screen-by-Screen Bento Specifications

### 6.1 Tab 1: Itinerary & Preps (`#itinerary`)
- **Header:** Eyebrow `DEC 19-28 · <LOCATION>` + H1 `Day Schedule`.
- **Saturated Hero Card (1 per screen):** Madinah Emerald (`--color-primary`) card showing the active day's headline milestone (e.g., `1st Umrah via Miqat Bir Ali`), dress-code overlay pill (`Putih Seragam` / `Seragam Batik` / `Ihram #1` / `Ihram #2`), and a direct white pill action button (`Open Matching Du'a ->`) when a ritual is linked.
- **2-Column Bento Row (`grid-cols-2 gap-3`):**
  - *Left Card (Tinted `--color-secondary`):* Oversized `36px` numeral showing remaining/completed prep tasks for the selected day + `PREPS DONE` micro label.
  - *Right Card (White + hairline border):* Today's Dress Code badge + primary operational warning summary (e.g., `1h Bir Ali -> Train window` or `Dara Glysolid reminder`).
- **9-Day Horizontal Pill Switcher:** `Prep`, `D1` .. `D8-9` (`44px` tall touch chips, active pill filled `--color-primary`).
- **Timeline Feed (`16px` tinted rows, `10px` gap):**
  - Left: Explicit wall-clock time (`15:30`) + `WIB` or `AST` micro badge (`tabular-nums`).
  - Center: Activity title, optional warning note (`--color-warning-subtle` surface when `alertLevel === 'warning'`), and optional `Open Du'a / Ruling` chip.
  - Right: `44x44px` prep completion checkbox when `isPrepTask === true`.
- **Footer Bento Card:** Collapsible **Barakah & Energy Optimization** 5-point list.
- **States (R-27):** Default seeded 9-day schedule always renders offline; no remote loading dependency.

### 6.2 Tab 2: Baggage & Packing (`#pack`)
- **Header:** Eyebrow `6 BAGGAGE & PREP GROUPS` + H1 `Packing`.
- **Saturated Hero Card:** Emerald (`--color-primary`) summary showing oversized `40px` numeral (`checked / total` packed) and an inline `44x24px` **Hide checked** toggle switch.
- **Category Filter Chips:** `All`, `Pre-Departure`, `On Hand`, `Uniforms & Ihram`, `Sling`, `Cabin`, `Checked` (each showing compact `x/y` count).
- **Checklist Feed (`16px` tinted rows):**
  - `44x44px` hit area containing a `40px` check tile (`12px` radius). Checked items show `--color-success-subtle` check tile + strikethrough title at `0.65` opacity (no layout shift).
  - Custom items show a `44x44px` delete button; seeded items stay safe from accidental deletion (optional soft-hide if desired).
- **Inline `+ Add Item` Card:** `12px`-radius CTA + category selector (`44px` inputs) for adding last-minute items.
- **States (R-27):**
  - *Empty filtered state:* When `Hide checked` is ON and all items in the active category are checked, render an explicit card: `"All items in [Category] are packed. Turn off Hide checked to review them."` with a 1-tap `Show checked items` button.

### 6.3 Tab 3: Souvenirs / Titipan (`#titipan`)
- **Header:** Eyebrow `OLEH-OLEH & REQUESTS` + H1 `Titipan`.
- **2-Column Bento Stat Pair (replaces saturated hero here to vary rhythm per R-05):**
  - *Left Card (`--color-warning-subtle` / `--color-secondary`):* Oversized `36px` numeral for `TO BUY` count.
  - *Right Card (`--color-primary-subtle`):* Oversized `36px` numeral for `TO PACK` count (`bought && !packed`).
- **Primary Action CTA:** Full-width `12px`-radius Emerald button (`+ Add Titipan Request`, `48px` tall) opening a clean modal/inline form (`Requester`, `Item`, `Qty`, `Notes`).
- **Status Filter Chips:** `All`, `To Buy`, `To Pack`, `Done`.
- **Titipan Feed (`16px` tinted rows):**
  - Title (`Item` + `Qty`), subtitle (`For: Requester` + `Notes`).
  - Two independent `44px`-tall toggle pills per row: `Bought` and `Packed`, plus edit/delete controls.
- **States (R-27):**
  - *Empty initial state:* `"No titipan requests added yet. Tap + Add Titipan Request to track family or friend oleh-oleh."`
  - *Empty filtered state:* `"Nothing under [Filter]. Switch to All or add a new request."`

### 6.4 Tab 4: Sunnah & Du'a Pocket Guide (`#dua`)
- **Header:** Eyebrow `MAZHAB SYAFI'I · OFFLINE` + H1 `Sunnah & Du'a`.
- **Saturated Hero Card:** Emerald card highlighting the key ritual for the active day (or Stretch P1 **7-Lap Tawaf / Sa'i Counter** if built before 09:00 WIB) paired with an `A- / A+` Arabic font-size control (`44x44px` buttons).
- **Segmented Control + Day Filter:** `Du'a` | `Fiqh Rulings` | `Rukun & Wajib`, plus `All` | `Today` toggle on Du'a.
- **Du'a & Ruling Cards (`28px` white hairline-bordered bento cards):**
  - Card title + applicable Day chips (`D4`, `D7`, `D8`).
  - RTL Arabic block (`Noto Naskh Arabic`, `line-height: 2.05`, user-scaled `20-32px`) inside a `--color-surface-muted` `16px` inner panel for crisp contrast.
  - Latin transliteration + concise Mazhab Syafi'i basis note.
  - Full-width `12px`-radius secondary/primary button: **"Copy Prompt for Gemini"** (`44px` min height) wired to the 3-tier synchronous clipboard helper.
- **States (R-27):**
  - *Copy Success Feedback:* Button label swaps to `"Prompt copied - paste in Gemini"` for `2.5s`.
  - *Clipboard Fallback Sheet:* If Tier 1 & Tier 2 fail, opens a dismissible bottom sheet (`Escape` + Close button) with pre-selected prompt text for native mobile Copy.

---

## 7. Antislop Written Reasons (R-31 Compliance)

- **Why this color palette:** Warm cream (`#FBF7F0`) reduces harsh glare under Saudi midday sun, Madinah Emerald (`#164E3F`) anchors spiritual identity, and a single Terracotta/Lantern Amber (`#B45309` / `#F09348`) highlights urgent operational windows and active nav state without rainbow clutter.
- **Why this layout:** Modular bento separation lets a tired traveler check just today's dress code, just the next time block, or just `To Buy` vs `To Pack` counts one-handed without scrolling through walls of markdown.
- **Why this typography:** Self-hosted `Plus Jakarta Sans` avoids cold monospace or generic Inter defaults while `Noto Naskh Arabic` at `2.05` line-height keeps *harakat* legible during Tawaf and Sa'i offline.
- **Why this spacing & elevation:** A consistent `12px` card grid and `10px` row gap with `calc(108px + safe-area)` bottom padding prevent accidental mis-taps in crowds and keep the floating pill nav clear of list actions.
- **Why these cards & radii:** `28px` bento cards with hairline borders group high-level summaries while `16px` tinted rows and `12px` rectangular CTA buttons distinguish containers from actions.
- **Why these icons & motion:** Phosphor vector icons inside `40px` tinted tiles replace decorative emojis, and `MOTION 1` (`100-150ms` tap feedback, zero looping pulses) preserves battery and focus during worship.
