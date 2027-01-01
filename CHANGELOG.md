# Changelog

All notable changes to **Mehdi Apps** (`m38d1/mehdi-apps`) are documented in this file.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

**Deployment status (1 January 2027):**
`1.0.0` and `1.1.0` are **live on `main`** (27 apps, commit `2b02359`). Everything delivered afterwards — `2.0.0`, `2.1.0`, `Unreleased`, `3.0.0` and `3.1.0` — ships in one merge overlay: **`mehdi-apps-ready-to-push-v3.zip`** (+ `PUSH_GUIDE_V3.md`, `MERGE_MANIFEST_V3.json`), which supersedes `mehdi-apps-ready-to-push-v2.zip` and publishes the **Bento Visual Grid hub v3.1** and **32 apps** (all 5 QA fixes applied). `3.1.1` is the repository state after the same day's companion asset packs (covers, OG images, empty states, share-card kit, APK factory, Android widgets) were merged on top.

---

## [3.2.0] — 2027-01-01 · Unified shell (header · language · theme) + default `data.mehdiaskari.ir` wiring

### Added
- **Unified top bar for the hub + all 32 apps** — `assets/mehdi-shell.css` + `assets/mehdi-shell.js` (loaded with safe relative paths: `../../assets/…` from apps, `./assets/…` from the hub). Every app now shares the same sticky translucent **Swiss Paper / Obsidian Calm** bar: Back-to-Hub button (`../../`), app icon (`assets/app-icons/<slug>.webp`) + single-line title, consistent EXTRA action buttons (add / print / search / chips), one pill-style language switcher (crisp inline-SVG flags + `FA · EN · AR · ZH`; single-language apps keep a subtle `🇮🇷 FA` badge), and one light/dark toggle (sun/moon). Existing controls are *moved* (not re-created) so every app listener, translation table and `localStorage` data stays intact.
- **Shared theme + language keys** — `ui:theme` / `ui:lang` are now mirrored to the legacy keys (`panel_theme`, `arshad-it-offline:theme`, `pg_theme`, `st:theme`, `hub_lang_v3`, `lang`) and reconciled through each app's own control; switching theme or language in any app carries over to the hub and the other apps. Single-language apps (`arshad-it-offline`, `fa-invoice`, `offline-survival-kit`, `party-games-fa`, `pmbok8-offline`) never touch the shared language key.
- **Default data-hub connection (optional, offline-first)** — `assets/datahub-optional.js` (public `https://data.mehdiaskari.ir`, no keys, CORS for `m38d1.github.io`) with per-app helpers:
  - `movies-list-fa` — `https://data.mehdiaskari.ir` is now the **built-in default** Worker proxy (no setup needed for «کشف آنلاین»; user’s own TMDB key / Worker URL still overrides, clearing restores the default) + live «داغ‌های این هفته» from `/v1/movies`.
  - `currency-gold-fa` — `/v1/rates` (8 rates derived from fx/gold/crypto; currently `sample:true` → clearly labelled «نمونهٔ آفلاین — نرخ زنده نیست» and never written over existing rates).
  - `football-predict-fa` — `/v1/football` (fixtures; currently `sample:true` → labelled sample only when the list is empty; live responses merge without touching user predictions/votes).
  - `party-games-fa` — `/v1/games` (live `embedded-default`; +3 Spyfall locations and extra pantomime words, cached locally, additive only).
  - Hub — `/v1/catalog` (live; marks the 4 data-backed tiles with a small green dot).
  - All other apps have no matching endpoint and were left untouched (no fake calls).
- **Service workers** — every app `sw.js` bumped + precaches the shared shell files (`../../assets/mehdi-shell.*`, its app icon, transport where used); the hub `sw.js` bumps to `v3.2` and precaches `./assets/mehdi-shell.*` + `./assets/datahub-optional.js`. Shared shell assets still load and render offline after the first visit.

### Verified
- `node scripts/offline-audit.mjs`: **34 units · 32 apps · 0 errors · 0 warnings**.
- Playwright (desktop 1280×800 + mobile 390×844, light & dark, all 33 targets = 132 checks): 0 console errors, 0 page errors, 0 HTTP≥400 on local assets, 0 horizontal overflow, bar height 56 px everywhere.
- Theme toggle + language switch + back link verified on all 33 targets; cross-app persistence (theme + language) verified; app action buttons (add / search / print / sidebar) verified on the apps that have them; SW offline reload verified.
- `movies-list-fa` «کشف آنلاین» returns live TMDB results with zero configuration (trending 12 items, search 10 results, import saves to library).

## [3.1.1] — 2027-01-01 · Companion assets, tooling & merge fixes

Applied on top of the `ready-to-push-v3` overlay when merging the day's companion packs into the repository.

### Added
- **`assets/covers/`** — seven 3D matte hero covers (`*.webp` 1280×720 + `*.png` 1344×756 masters) with `assets/hero-card.css`, `assets/fonts/` and the demo/guide in `docs/covers/`.
- **`assets/og/`** — 33 Open Graph covers (1200×630): the 32 from `mehdi-apps-og-images` plus `party-games-fa.png`; ready-to-paste tags in `docs/og/og-meta-snippets.json` and `docs/og/og-meta-snippet-party-games-fa.json`.
- **`assets/empty-states/`** — six empty-state SVGs (one per accent group), `empty-states.css`, an offline demo and an overview poster.
- **`tooling/share-cards/`** — offline 1080×1920 story-card kit (`share-card.js`, four templates, Vazirmatn, `demo.html`, overview poster). The eight full-resolution preview PNGs (~8.7 MB) are intentionally not committed to keep Pages lean; `demo.html` regenerates them.
- **`apk-factory/`** — Capacitor Android APK build factory for GitHub Actions (no signing keys in the repo).
- **`android-widgets/`** — home-screen widget sources for four apps (Kotlin providers, JS adapters, previews).
- **Unified sleek icon pack** applied to 26 apps (icon.svg added, `icon-maskable-512.png` added where the manifest already referenced it and the file was missing). The five apps that ship their own newer custom icon set in the v3 overlay (`arshad-it-offline`, `fa-invoice`, `movies-list-fa`, `offline-survival-kit`, `pmbok8-offline`) keep their bundled icons; hub icons were already identical.

### Fixed
- **`<meta name="mobile-web-app-capable" content="yes">`** added to the five shared apps that lacked it (`doc-reminders`, `everyday-toolbox`, `pdf-toolkit`, `triple-calendar`, `unit-calc`) and, for consistency, to `party-games-fa`, `offline-survival-kit` and `fa-invoice` (now 32/32 apps carry it).
- **`apps/pmbok8-offline`** — Edition 7 no longer shows «فرآیند ۴۹» in the ۶ ← ۷ ← ۸ timeline: the card now reads «فرآیند — · اصل ۱۲ · حوزه ۸» with the footnote «۴۹ فرآیند · راهنمای جدا» and an explanatory note below the diagram stating that PMBOK 7 itself has no processes and the 49 processes belong to the separate *Process Groups: A Practice Guide* (reduced to 40 in Edition 8). The SVG aria-label and README were updated to match.
- **`docs/covers/hero-covers-demo.html`** — category pill for `movies-list-fa` corrected from «بازی و سرگرمی» to «رسانه و سرگرمی» (matching the hub's `media` category); `party-games-fa` keeps «بازی و سرگرمی».

### Verified
- `node scripts/offline-audit.mjs`: **34 units · 32 apps · 0 errors · 0 warnings** after every overlay step (v3 → sleek icons → missing meta tags → pmbok copy fix).
- Companion files (`assets/`, `docs/`, `tooling/`, `apk-factory/`, `android-widgets/`) are outside the hub's `sw.js` PRECACHE, so the hub shell stays the same size.

---

## [3.1.0] — 2027-01-01 · QA polish patch + zero-warning audit (`ready-to-push-v3`)

Applies the 5 QA findings from `FULL_32_APP_QA_REPORT.md` on top of `ready-to-push-v2`; the bundle is still a clean overlay against `main@2b02359`.

### Fixed
- **`apps/music-board-fa` (sw `v1.1`) — zero 404s on preview tracks.** The 12 catalog entries without a bundled audio file no longer point `<audio>.src` at a missing `preview/apple/us/*.m4a`. Tapping Play/Next keeps the track in the player with a friendly localized toast («پیش‌نمایش آفلاین در دسترس نیست — از لینک Apple Music باز کنید»), hides the play control, dims the progress bar and pulses the external Apple Music link; the 4 bundled `.mp3` tracks still play (`readyState=4`). Lane moves the tag to «لینک Apple Music · آنلاین» and the hero meta no longer claims 12 previews.
- **Hub (`mehdi-apps-hub-v3-bento`, sw `v3.1`, cache `mehdi-apps-hub-v3.1`) — mobile category pills.** At 390px `#pills` now carries a theme-agnostic edge fade mask (`mask-image` driven by the edge that actually hides content, both themes), `scroll-snap-type: x proximity`, `overscroll-behavior-x: contain` and tighter chips (gap 7px, padding-inline 12px) so 6 of 8 chips are fully visible at load; desktop ≥880px keeps the wrapping layout with the mask disabled. Zero page-level overflow.
- **`apps/movies-list-fa` v3.2 (sw `v3.2`) — compact first-run hero.** With 0 tracked titles the 180px zero-stat card collapses into a 58px single-row strip (`#heroStrip`) so the suggested posters sit fully above the fold and above the bottom nav at 390×844; the full `hero-card` and Up Next return as soon as one item is tracked. Also isolates the optional TMDB/Worker connector into `tmdb-optional.js` (`window.MoviesOnlineTransport.getJSON`) — `app.js` contains no `fetch`, and `scripts/offline-audit.mjs` reports 0 warnings.
- **`scripts/offline-audit.mjs`** — a reviewed, user-triggered network helper is reported as a *note* (not a warning) only when the file is named `*-optional.js` and its first line is a block comment declaring `offline-audit: optional-network — <reason>`; every other `fetch`/XHR still warns and all external-request rules are unchanged.

### Added
- **`apps/expense-ledger-fa` v5.2 (sw `v5.2`)** — rich first-run empty state: dashed empty donut ring SVG, «اولین هزینه را ثبت کن» (opens the existing + sheet) and «بارگذاری داده نمونه» which writes a realistic sample month (9 transactions in 7 categories + 6 budget caps) so the donut and budget bars render live; a 🧪 «این داده‌ها نمونه است / حذف داده نمونه» banner appears on every tab and clears every sample key in one tap. v5.1 behaviours (`<bdi dir="ltr">` budget subtitles, 8px bars, month switcher) verified unchanged.

### Verified
- `node scripts/offline-audit.mjs`: **34 units · 32 apps · 0 errors · 0 warnings**.
- Playwright + Chromium headless on the v3 tree: **34/34 units** (Hub + 32 apps + `party-rooms-online-v2 ?demo=1`) at 390×844 and 1280×900 — 0 console errors, 0 page errors, 0 HTTP ≥400, 0 external requests, 0 overflow, SW active and offline reload OK; **53/53** targeted v3 probes (hub pills, ledger empty/sample/clear + v5.1 regression, movies compact/after + mocked optional TMDB flow, music-board toast/offline playback) passed.
- Side-by-side showcase: `work_ready_to_push_v3/v3-fixes-side-by-side.png`.

---

## [3.0.0] — 2027-01-01 · Visual Bento hub v3 + 32 apps (`ready-to-push-v2`)

The consolidated release bundle (`mehdi-apps-ready-to-push-v2.zip`) that supersedes `mehdi-apps-ready-to-push.zip` and ships every approved upgrade of 1 January 2027 in one clean tree.

### Added

- **Hub v3 — «Bento Visual Grid»** — replaces the Hub v2 root files (`index.html`, `hub.css`, `hub.js`, `data/apps.js`, `sw.js`, `manifest.json`, `tokens.css`, `components.css`, `rtl-utils.js`, `icons/`):
  - image-tile Bento grid (2 columns on mobile, 3–4 on desktop), the featured row of 5 apps, per-category colour aura via `data-accent`, instant search, single-line category pills, pins (`hub_pins_v2`) and recents (`hub_recent_v2`);
  - the four-language switch `FA | EN | AR | ZH` (`hub_lang_v3`, Persian/Arabic RTL, English/Chinese LTR, localized numerals) and the light/dark/system theme;
  - `data/apps.js` lists **32 apps** with 2–3-word short titles in four languages and **no `soon: true`**; **32** transparent 256×256 WebP tiles in `assets/app-icons/`; new `sleek` hub icons;
  - `sw.js` **v3** — cache `mehdi-apps-hub-v3`, network-first with a 3 s timeout for HTML/JS/CSS/JSON, cache-first for fonts/icons/WebP/SVG, automatic removal of older `mehdi-apps-hub-*` caches, and it never intercepts `./apps/`;
  - `HUB_V3_BENTO.md` (Persian hub guide).
- **`apps/party-games-fa` — visual v2 (role cards)** — card-first, low-text edition of the party-games guide: 3D flip illustrated role cards (Mafia, Godfather, Doctor, Detective, Sniper, Citizen, Spy, plus Hokm and UNO cards), floating «play / show / hide role» shortcut, three picture steps per game, six offline games (Mafia, Spy, Esm-Famil, Hokm, Shelem, Pantomime/UNO), `sw.js` v2 (network-first) and a new sleek-style icon. Wired as the **32nd app** of the hub (category `media`, `accent: play`).
- **`apps/movies-list-fa` v3.1** — 45 centred MUBI/A24-style SVG posters, `sw.js` v3.1, no RTL clipping. (An optional online-search helper stays off unless the user enters their own endpoint — the app is fully usable offline.)
- **`apps/expense-ledger-fa` v5.1** — visual-first finance upgrade: interactive SVG donut ring on the home tab, 46px tinted category icon tiles, budget bars with a real 8px fill (`.brow .bar i` height fix) and `sw.js` v5 (network-first). **v5.1** isolates each amount in `<bdi dir="ltr">` inside the RTL budget-row subtitle so the line always reads «۱٬۰۳۵٬۰۰۰ از ۶٬۰۰۰٬۰۰۰» (spent از cap) in correct right-to-left order, and bumps `sw.js` to v5.1 and the in-app version label to 5.1.
- **`apps/fa-invoice` — visual v2** — live A4 mini preview beside the form, payment/pre-invoice stamps, `sw.js` v2.
- **CI and docs** — `scripts/offline-audit.mjs` (zero-dependency Node 20 audit), `.github/workflows/offline-audit.yml`, refreshed `README.md`, this `CHANGELOG.md`, `PUSH_GUIDE_V2.md` and `MERGE_MANIFEST_V2.json`.

### Verified

- `node scripts/offline-audit.mjs` on the merged tree: **34 units · 32 apps · 0 errors · 1 warning** (the warning is the optional online `fetch` in `movies-list-fa`).
- Headless Chromium smoke tests: hub v3 renders all 32 tiles with zero console/page/external-request errors; `expense-ledger-fa` v5.1 Budget tab — «۱٬۰۳۵٬۰۰۰ از ۶٬۰۰۰٬۰۰۰» in right-to-left reading order and filled `.brow .bar i` bars (8px); `movies-list-fa` centred posters; `fa-invoice` live A4 preview; `party-games-fa` 3D role cards.

---

## [Unreleased] — 2027-01-01 · ready to push

Documentation, automation and the standalone design-system repo.

### Added

- **`README.md` (rewritten, FA/EN showcase)** — live status (27 live apps vs 4 delivered and ready to push), offline-first architecture contract, bilingual 31-app catalog in 6 categories with live links, the shared design-system section, the `worker-api-template` guide, local/GitHub Pages setup, and license/contribution notes.
- **`CHANGELOG.md`** — this chronological log through 2027-01-01.
- **`scripts/offline-audit.mjs`** — zero-dependency Node 20 audit runnable locally and in CI:
  every `manifest.json` parses and has required fields, strictly relative `./` paths (manifest, HTML attributes, CSS `url()`/`@import`, `sw.js` literals), **zero external `http(s)://` font/CDN/script references** inside offline apps, `node --check` on every `sw.js`, all manifest icons and all `SW` precache entries exist on disk, `index.html` has `<!doctype html>` + `<html lang="fa" dir="rtl">` + charset/viewport, all local references resolve, and the `data/apps.js` catalog is consistent (unique slugs, valid categories, existing app folders, leftover `soon: true`, uncatalogued apps). Supports `--root`, `--json`, `--quiet` and GitHub Actions annotations.
- **`.github/workflows/offline-audit.yml`** — runs the audit on Node 20 (no `npm install`) for every push to `main` and every pull request.
- **`APPLY_CI_DOCS.md`** — short Persian guide for dropping these files into `m38d1/mehdi-apps`.
- **`persian-minimal-rtl-ui` repo template (companion deliverable)** — the shared Persian/RTL design kit packaged as a standalone MIT repo (`tokens.css`, `components.css`, `rtl-utils.js`, offline Vazirmatn, live demo `index.html`, bilingual README, `GUIDE.md`, `MIGRATION_MEHDI_APPS.md`, zero-dependency validator + CI).
- **`mehdi-apps-ready-to-push.zip` (companion deliverable)** — single merge overlay: Hub v2 root, 9 new/updated app folders, `data/apps.js` with 31 slugs and no `soon: true`, `.nojekyll`, `MERGE_MANIFEST.json`, `PUSH_GUIDE.md`.

### Verified

- `node scripts/offline-audit.mjs` on the ready-to-push merged tree: **0 errors · 0 warnings** across the hub + 31 apps (catalog: 31 apps · 8 categories).
- Negative test on a synthetic broken tree: catches invalid manifest JSON, missing manifest icon, `dir="ltr"`, external `<script src>`, root-absolute `<link href>`, missing local image, external CSS `url()`/`@import`, `sw.js` syntax error, root-absolute and missing precache entries, external `.src` injection and JS syntax errors (exit code 1).

---

## [2.1.0] — 2026-12-31 · ready to push (overnight deliveries)

The three big apps delivered after Hub v2, plus the content update for the exam tutor.

### Added

- **`apps/offline-survival-kit`** — offline readiness dashboard for internet outages: readiness score and checklist (auto-saved, JSON export/import), local network services cards (router/OpenWrt, NAS, local DNS…), a three-tab crisis guide (first 5 minutes, OpenWrt checklist, offline communication), companion-app launcher, one-page A4 emergency print, light/dark/system theme (`panel_theme`) and PWA with relative `./` paths. Verified with 239/239 checks.
- **`apps/fa-invoice`** — minimal Persian invoice / proforma maker: dynamic line items, per-line and total discounts, editable VAT (default 10%), totals in toman and rial, accurate Persian amount-in-words up to 18 digits, optional payment link builder (base `https://my.itha.ir/pay`), drafts (`fa_invoice_drafts_v1`) with JSON backup, Jalali issue/due dates, A4 print stylesheet and offline PWA. Verified with 50 + 232 + 49 checks.
- **`apps/pmbok8-offline`** — interactive offline PMBOK® Guide Eighth Edition notebook (ANSI/PMI 99-001-2025 structure): 7×5 domain × focus-area matrix of all 40 processes with Iranian examples, inputs/tools/outputs and checklists; 6 principles; 6→7→8 comparison; 68 Leitner flashcards; 63 multiple-choice questions with explanations and a mistake bank; 6 knowledge-base articles; instant search, bookmarks and A4 print. Verified with 747/747 structural + 167/167 Chromium checks.
- **`apps/arshad-it-offline` v2** — offline study app for the Iranian IT master's exam (code 1276): expanded to 36 lessons (weeks 1–6, six non-math subjects), 216 Leitner flashcards, 180 questions with step-by-step explanations, five complete knowledge bases (MSP, Excel, Windows 11, macOS, OpenWrt), 18-week calendar, mistake bank, raw and real (negative-marking) percentages, 10-minute quick start and JSON backup.

### Notes

- `my-itha-pay` (standalone payment page) remains a companion page linked from `fa-invoice`; it is intentionally not a hub app.
- `pmbok8-offline` is added to the hub catalog by the ready-to-push merge (Hub v2 shipped with 30 entries; merged `data/apps.js` has 31).

---

## [2.0.0] — 2026-12-31 · ready to push (Hub v2)

The unified, minimal Persian/RTL hub that replaces the Round 1 launchpad.

### Added

- **New hub (`index.html`, `hub.css`, `hub.js`, `data/apps.js`)** — one page, low-noise indigo design built on the shared `persian-rtl-design-system` kit (`tokens.css`, `components.css`, `rtl-utils.js`, local Vazirmatn):
  - **30 apps in 6 categories** — Finance, Time & Planning, Tools & Files, Learning, Media & Fun, Network & Offline — plus the «همه» and «علاقه‌مندی‌ها» (pinned) filters.
  - **Instant offline search** in title, description, keywords and slug, normalized with `RTLUtils.normalizePersianText` + `toLatinDigits` (Arabic ي/ك, ZWNJ, Persian digits and case all match); `/` focuses search, `Esc` clears it.
  - **Pins** (`hub_pins_v2`) and **recently opened** row (`hub_recent_v2`).
  - **Light / dark / system theme** stored in `panel_theme` — shared with every app and the design kit — with a pre-CSS boot script.
  - **Clean PWA Service Worker** — caches only the hub shell with relative `./` paths and **never intercepts `./apps/*`**, so each app's own SW keeps working; works from `file://`.
  - Linked footer to `https://mehdiaskari.ir`.
  - Persian `INTEGRATION.md` merge guide; counts, section titles and hero totals are derived from `data/apps.js`.

### Changed

- Root hub files (`index.html`, styles, scripts, capital fonts/icons, `manifest.json`, `sw.js`) are replaced on merge; the 22 existing app folders under `apps/` are left untouched.

### Verified

- 213/213 Playwright + Chromium checks on the hub (30 cards, search in Persian/Arabic/English/digits, category filters, pins and recents persisted after reload, theme switch, zero console errors, zero external requests, no horizontal overflow at 390px and 1280px, hub SW ready and offline reload works).

---

## [1.1.0] — 2026-12-31 · live on `main`

Five new four-language offline apps and the mobile QA pass.

### Added

- **Batch 1 (`mehdi-apps-new-batch1.zip`)** — `apps/unit-calc` (calculator with history + length/weight/temperature/area/volume/speed/data/time units), `apps/triple-calendar` (Jalali, Gregorian and Hijri calendars, date conversion, age and date-difference tools), `apps/doc-reminders` (countdowns for documents, insurance, warranties and subscriptions).
- **Batch 2 (`mehdi-apps-new-batch2.zip`)** — `apps/everyday-toolbox` (QR generator, strong password generator, world clock, bill splitter) and `apps/pdf-toolkit` (image→PDF, merge, page extraction — all in the browser, no upload).
- **Shared traits** — zero-dependency, `file://` safe, PWA (`manifest.json` + `sw.js` + icons + local Vazirmatn), strictly relative `./` paths, **four languages FA / EN / AR / ZH** with flag switcher and automatic RTL/LTR, light/dark theme persisted in `panel_theme`, and a Persian-first minimal UI.
- **Hub integration notes** (`HUB_INTEGRATION_NEW5.md`) for adding the five apps to the Round 1 launchpad.

### Fixed

- **Mobile QA (`mehdi-apps-new-batch1-qa.zip`, `mehdi-apps-new-batch2-qa.zip`, `QA_REPORT.md`)** — real Chromium QA at 390×844 and 1280×800 in light/dark × fa/en: 124/124 functional checks passed, zero console/page/network errors, zero horizontal overflow. Three mobile CSS issues were fixed: one in `doc-reminders`, one in `everyday-toolbox` and one in `pdf-toolkit`. (`unit-calc` and `triple-calendar` needed no change.)

### Verified

- Offline reload with Service Worker, Vazirmatn loaded via `document.fonts.check`, four-language switching persisted after reload, and the new apps run directly from `file://`.

---

## [1.0.0] — 2026-12-31 · live on `main`

### Added

- **Round 1 — PWA conversion of the hub and all 22 apps (`mehdi-apps-pwa-all23.zip`)**:
  - Offline launchpad (`index.html`) bundling all 22 self-contained mini-apps with relative links `apps/<slug>/index.html`.
  - Four-language interface — `🇮🇷 FA` · `🇬🇧 EN` · `🇸🇦 AR` · `🇨🇳 ZH` — with automatic RTL/LTR direction and `ui:lang` persistence.
  - Glassmorphism sticky header, manual light/dark toggle (`ui:theme`) and bundled offline **Vazirmatn**.
  - Live search across titles, descriptions and slugs in all four languages; category filter pills with counts; empty state with one-click reset.
  - Bilingual Persian/English `README.md` with clone / Download ZIP / `python3 -m http.server` instructions and the full app list.
  - Bundled local icons (`assets/pictures/*.svg`) and backdrop images (`assets/backdrops/*.jpg`) for every app that referenced platform paths.
  - PWA for every app: `manifest.json`, offline-first `sw.js`, local icons (`icon-192`, `icon-512`, `icon-maskable-512`, `apple-touch-icon`), local fonts, and `.nojekyll` at the root for GitHub Pages.
- **`worker-api-template/` (`mehdi-apps-worker-api-template.zip`)** — zero-dependency Cloudflare Worker (ES module) caching proxy with KV / Cache API storage, `X-Cache` headers (`HIT` / `MISS` / `STALE` / `FALLBACK`), CORS, `/api/health`, `/api/rates`, `/api/football`, `/api/internet-packages`, `/api/all`, bundled sample JSON marked `"sample": true`, and `client-fallback.js` for localStorage last-known-good data. `UPSTREAM_*` variables and the optional KV namespace are placeholders for the owner to fill in.
- **`my-itha-pay` (companion page)** — standalone Persian RTL payment page with neutral placeholders, toman/rial copy, card-to-card copy, discount hook, receipt upload and four result states.

### Fixed

- Replaced all `_platform/...` image references inside the 22 apps with self-contained `assets/...` files, so the whole hub loads with zero failed requests from `file://` and offline.

### Verified

- Playwright (Chromium headless) on a fresh clone over `file://`: 22/22 card links resolve, zero console errors, zero external requests, zero failed asset loads.
- Language switching and theme switching persist after reload; live search, category filters and the empty state work; 22/22 standalone apps open cleanly at 390px with no horizontal overflow; desktop layout checked at 1280px.

---
