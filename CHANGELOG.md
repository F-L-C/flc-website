# Changelog

All notable changes to the FLC website are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/):
- **Major** - complete redesign or breaking architectural change
- **Minor** - new page, new feature section, or significant new functionality
- **Patch** - bug fixes, content updates, styling tweaks, dependency bumps

---

## [1.0.1] - 2026-03-28

### Added
- **Vercel Analytics** — first-party, privacy-friendly page view tracking via `@vercel/analytics`. `<Analytics />` component mounted in root layout; data visible in the Vercel project dashboard under the Analytics tab. Tracks page views, unique visitors, top pages, referrers, countries, and device/browser breakdown automatically with no extra code per route.

### Dependencies
- `@vercel/analytics` ^2.0.1 added to dependencies
- `cross-env` ^10.1.0 added to devDependencies (fixes `npm run analyze` on Windows PowerShell)

### Bundle
| Version | Compressed | Uncompressed | Modules | Compile | TypeScript | Page data | Static pages |
|---------|------------|--------------|---------|---------|------------|-----------|--------------|
| 1.0.1 | 820.40 KB | 2.57 MB | 498 | 6.0s | 10.5s | 1520ms | 1872ms |

---

## [1.0.0] - 2026-03-28

Initial public release. Full site with all core pages, interactive features, and ambient animations.

### Pages

- **Home (`/`)** - Hero, Announcement Ticker, Highlights Grid, Language Spotlight carousel, Upcoming Events, Latest Articles, Language Quiz, Classes Teaser, Stats Bar
- **About (`/about`)** - Club overview, stats, What We Do cards, goals, Join Us CTA
- **Languages (`/languages`)** - Language Family Tree, language cards, Classes Preview, World Language Map, quote section
- **Language detail (`/languages/[slug]`)** - Hero, facts carousel, study materials, scholarships, knowledge quiz, cultural recommendations (x5 languages)
- **Articles (`/articles`)** - Live search + language filter, article card grid
- **Article detail (`/articles/[slug]`)** - Reading progress bar, markdown body, author card, related articles
- **Events (`/events`)** - Upcoming/Past tabs with animated transitions
- **Gallery (`/events/[id]/gallery`)** - Photo grid with lightbox
- **Members (`/members`)** - Language filter, 3D flip member cards
- **Classes (`/classes`)** - Full schedule with day, time, location, sign-up links
- **Timeline (`/timeline`)** - Vertical GSAP scroll-reveal history

### Features

- **World Language Map** - D3 Natural Earth projection, 195 countries coloured by language family, continent filter chips, hover tooltip on desktop, bottom sheet on mobile
- **Lingua Mascot Widget** - Floating deer mascot on desktop, auto-expands on first home visit of the day, rotating daily tips, glow ring, Framer Motion animations
- **Language Quiz** - 4-question personality quiz with localStorage result saving
- **Knowledge Quizzes** - 5-question multiple-choice quiz on each language page
- **Easter Egg: Konami Code** - Arrow-key sequence spawns falling language pills
- **Easter Egg: "Meeting" trigger** - Typing "meeting" anywhere pops a sticker
- **Night Ghost** - No-Face Lottie animation visible from midnight to 2 am in a timed cycle
- **Witch Flyby** - Ghibli witch Lottie animation at 5 pm, once per session
- **3D Member Cards** - CSS perspective flip on hover
- **Search & Filter** - Live text search and language filter on Articles and Members pages
- **Gallery Lightbox** - Full-screen image viewer with keyboard and click navigation
- **Reading Progress Bar** - Scroll position indicator on article pages
- **Smooth Scroll** - Lenis scroll synced to GSAP ticker
- **Cursor Trail** - Custom trailing cursor effect
- **Page Transitions** - Framer Motion route change animations
- **Announcement Ticker** - Scrolling active announcements with CTA links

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

Bundle reports generated for this release:
- `.next/analyze/client.html`
- `.next/analyze/nodejs.html`
- `.next/analyze/edge.html`

App-wide analyzer summary:

| Scope | Compressed | Uncompressed | Modules |
|-------|------------|--------------|---------|
| All route modules | 818.11 KB (estimated) | 2.57 MB | 497 |

Build timings from the release build:

| Step | Time |
|------|------|
| Production compile | 6.4s |
| TypeScript | 11.8s |
| Collect page data | 1.5s |
| Generate static pages | 1.8s |

Short notes from the analysis:
- The app bundle is reasonable for a first release, but animation-heavy libraries still dominate the largest chunks.
- The heaviest libraries visible in the build are **Lottie**, **GSAP/ScrollTrigger**, and **Three.js**.
- Keep those heavier libraries route-scoped or dynamically loaded where possible.

Future release baseline table:

| Version | Compressed | Uncompressed | Modules | Compile | TypeScript | Page data | Static pages |
|---------|------------|--------------|---------|---------|------------|-----------|--------------|
| 1.0.0 | 818.11 KB | 2.57 MB | 497 | 6.2s | 9.7s | 940ms | 1592ms |
| 1.0.1 | 820.40 KB | 2.57 MB | 498 | 6.0s | 10.5s | 1520ms | 1872ms |
|  |  |  |  |  |  |  |  |

---

<!-- Add new entries above this line. Keep newest at top. -->
