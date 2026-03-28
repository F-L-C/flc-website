# Changelog

All notable changes to the FLC website are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/):
- **Major** — complete redesign or breaking architectural change
- **Minor** — new page, new feature section, or significant new functionality
- **Patch** — bug fixes, content updates, styling tweaks, dependency bumps

---

## [1.0.0] — 2026-03-28

Initial public release. Full site with all core pages, interactive features, and ambient animations.

### Pages

- **Home (`/`)** — Hero, Announcement Ticker, Highlights Grid, Language Spotlight carousel, Upcoming Events, Latest Articles, Language Quiz, Classes Teaser, Stats Bar
- **About (`/about`)** — Club overview, stats, What We Do cards, goals, Join Us CTA
- **Languages (`/languages`)** — Language Family Tree, language cards, Classes Preview, World Language Map, quote section
- **Language detail (`/languages/[slug]`)** — Hero, facts carousel, study materials, scholarships, knowledge quiz, cultural recommendations (×5 languages)
- **Articles (`/articles`)** — Live search + language filter, article card grid
- **Article detail (`/articles/[slug]`)** — Reading progress bar, markdown body, author card, related articles
- **Events (`/events`)** — Upcoming/Past tabs with animated transitions
- **Gallery (`/events/[id]/gallery`)** — Photo grid with lightbox
- **Members (`/members`)** — Language filter, 3D flip member cards
- **Classes (`/classes`)** — Full schedule with day, time, location, sign-up links
- **Timeline (`/timeline`)** — Vertical GSAP scroll-reveal history

### Features

- **World Language Map** — D3 Natural Earth projection, 195 countries coloured by language family, continent filter chips, hover tooltip (desktop) / bottom sheet (mobile)
- **Lingua Mascot Widget** — Floating deer mascot (desktop only), auto-expands on home first visit of day, 6 rotating daily tips, spinning teal glow ring, Framer Motion animations
- **Language Quiz** — 4-question personality quiz → language match, result persisted in localStorage
- **Knowledge Quizzes** — 5-question multiple-choice quiz per language page
- **Easter Egg: Konami Code** — `↑↑↓↓←→←→` spawns 60 falling language pills
- **Easter Egg: "Meeting" trigger** — Type "meeting" anywhere to pop a sticker
- **Night Ghost** — No-Face Lottie animation visible midnight–2 am in a 5-minute visibility cycle
- **Witch Flyby** — Ghibli witch Lottie flies across screen at 5 pm, once per session
- **3D Member Cards** — CSS perspective flip on hover, front/back states
- **Search & Filter** — Live text search and language filter on Articles and Members pages
- **Gallery Lightbox** — Full-screen image viewer with keyboard/click navigation
- **Reading Progress Bar** — Scroll position indicator on article pages
- **Smooth Scroll** — Lenis scroll synced to GSAP ticker
- **Cursor Trail** — Custom trailing cursor effect
- **Page Transitions** — Framer Motion route change animations
- **Announcement Ticker** — Scrolling active announcements with CTA links

### Tech stack

| Layer | Version |
|-------|---------|
| Next.js | 16.2.1 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Framer Motion | 12.x |
| GSAP | 3.x |
| Three.js | 0.183 |
| D3 Geo | 3.x |
| Lenis | 1.x |

### Bundle analysis baseline

Run `npm run analyze` to generate the interactive bundle report.
Record snapshot sizes here after each minor/major release for regression tracking.

| Build target | Approx. first-load JS |
|-------------|----------------------|
| Home (`/`) | — (run analyzer to measure) |
| Languages (`/languages`) | — |
| Language detail | — |

---

<!-- Add new entries above this line. Keep newest at top. -->
