# Changelog

All notable changes to **Mehdi Apps** (`mehdi-apps`) are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] — 2026-12-31

### Added

- Full offline PWA upgrade for the hub and all 22 existing apps: `manifest.json`, four icons (`icon-192`, `icon-512`, `icon-maskable-512`, `apple-touch-icon`), `sw.js` with complete app-shell precache, `<head>` install metadata and Service Worker registration; the hub Service Worker serves only its own shell and leaves `apps/*` to each app's own worker.
- Five new 4-language offline PWA mini-apps: **Unit Calc & Converter** (`unit-calc`), **Triple Calendar & Date Converter** (`triple-calendar`), **Document & Warranty Reminders** (`doc-reminders`), **Everyday Toolbox** (`everyday-toolbox`) and **Offline PDF Toolkit** (`pdf-toolkit`) — hub now lists **27 apps** (Tools & Productivity 13).
- **iOS 27 Liquid Glass** design layer across all 22 existing apps (previously only in the hub), and the 4-language flag strip on `expense-ledger-fa`.
- `worker-api-template/` — zero-dependency Cloudflare Worker caching API template (placeholder-only upstream URLs, sample fallback JSON, optional KV); no secrets or tokens included.
- README sections for PWA installation and the Worker API template.

### Verified

- Headless Chromium at 390×844 (light & dark): 27 cards, zero console errors, zero horizontal overflow, FA/EN/AR/ZH switching, light/dark toggle, category filters, and Service Worker offline reload for the hub and `unit-calc`.

## [1.0.0] — 2026-12-31

### Added

- Offline launchpad (`index.html`) bundling all 22 self-contained mini-apps, with relative links to `apps/<slug>/index.html`.
- Four-language interface — `🇮🇷 FA` · `🇬🇧 EN` · `🇸🇦 AR` · `🇨🇳 ZH` — with automatic RTL/LTR direction and `ui:lang` persistence.
- Glassmorphism sticky header, manual light/dark theme toggle (`ui:theme`) and the bundled offline **Vazirmatn** font.
- Live search across titles, descriptions and slugs in all four languages.
- Category filter pills with counts: همه / آموزش / ابزار و بهره‌وری / مالی و روزمره / رسانه و سرگرمی.
- Empty state with a one-click “clear search & filter” action.
- Bilingual Persian/English `README.md` with clone / Download ZIP / `python3 -m http.server` instructions and the full app list.
- Bundled local icons (`assets/pictures/*.svg`) and backdrop images (`assets/backdrops/*.jpg`) for every app that referenced platform image paths.

### Fixed

- Replaced all `_platform/...` image references inside the 22 apps with self-contained `assets/...` files, so the whole hub loads with zero failed requests from `file://` and offline.

### Verified

- Playwright (Chromium headless) on a fresh clone over `file://`: 22/22 card links resolve, zero console errors, zero external requests, zero failed asset loads.
- Language switching (persisted after reload), theme switching (persisted after reload), live search, category filters, empty state, and 22/22 standalone apps open cleanly at 390px with no horizontal overflow; desktop layout checked at 1280px.
