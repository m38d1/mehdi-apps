# Changelog

All notable changes to **Mehdi Apps** (`mehdi-apps`) are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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
