# Changelog

All notable changes to the FLC website are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/):
- **Major** - complete redesign or breaking architectural change
- **Minor** - new page, new feature section, or significant new functionality
- **Patch** - bug fixes, content updates, styling tweaks, dependency bumps

---

## [1.0.2] - 2026-04-01

### Added

- **Honeycomb Members Page** — complete rebuild of `/members`. Replaced the 3D flip card grid with a fully dynamic `HiveGrid` + `HexCell` honeycomb layout. Hexagons tessellate correctly at any container width (responsive to `sm`/`md`/`lg` breakpoints). Each hex: clips to `polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)`, cycles between photo and gif-photo on hover (900ms interval), reveals member first name in an aurora gradient on hover, shows side language labels at 60°/−60°/0° on hover, expands with spring animation on click to open a detail panel. Year-based batch filter pills replace the old language chips. Neighbour dimming and blur on hover. SVG hex border brightens on hover. Hex utility functions (`getSideLabelSlots`, `getNeighbourIndices`, `filterMembersByYear`) live in `src/lib/members.ts` with full Vitest coverage.

- **ArticleCard redesign** — CodePen-inspired layout (Andy Tran reference). Fixed `h-[470px]` card with full-bleed thumbnail that darkens and zooms on hover. Circular date badge (day / month / year) top-right. Teal language label floats above the content panel. Excerpt hidden by default, reveals on hover via `max-h-0 → max-h-40` + opacity transition. Applied to both `/articles` grid and the LatestArticles section on home — both now use the shared `ArticleCard` component.

- **Footer redesign** — Statement footer replacing the plain 3-column layout. Faint multilingual watermark (`LINGUA · 言語 · LANGUE · SPRACHE · IDIOMA · 언어 · 语言`) anchored to the bottom at `opacity: 0.05` in `font-heading`. 3px teal top border. Centered brand block: FLC logo + Cormorant name + institution in small-caps DM Sans. Thin teal divider. Three columns: Explore nav links, Languages We Teach pills (from `getLanguages()` using `lang.nativeScript` + `lang.slug`), Connect with inline-SVG social icon tiles + contact email. No `'use client'`, no icon library dependency.

- **EventPopup** — Sliding bottom-left notification for the German Demo Class (01 April 2026). Appears after an 8-second delay via `setTimeout`. Three states: `hidden` → `open` (spring slide-up) → `minimized` (teal flag tab anchored to left edge). Event poster image (`/Apr1-German.jpeg`) at top of card is clickable — springs open to full poster height (413px), content section slides away via `AnimatePresence`. Minimized state is a Chrome-tab-style pill with flag emoji, event name, and date. WhatsApp group link CTA.

### Performance

- **WorldLanguageMap mousemove fix** — `mousePos` state was in the parent component, causing the entire SVG (all 195 country paths, fill/stroke calculations, path generation) to re-render on every `mousemove` event even when no tooltip was visible. Mouse tracking moved into `MapTooltip` using a `useRef` + imperative `el.style.left/top` update. Parent component no longer re-renders on mouse movement.

### Fixed

- Members hex right-edge clip on expand — dynamic `xShift` translateX prevents hexes near the right edge from being clipped when expanding
- HiveGrid bounds guard — `members[idx]` access guarded to prevent out-of-bounds render on last row
- Removed dead `ROWS.tablet` constant and stale `MemberCard` / filter CSS

### Docs

- `prompt.md` updated — Footer redesign, EventPopup, ArticleCard, WorldLanguageMap perf note
- Footer redesign spec: `docs/superpowers/specs/2026-04-01-footer-design.md`
- Footer implementation plan: `docs/superpowers/plans/2026-04-01-footer-redesign.md`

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
| 1.0.2 | 824.73 KB | 2.59 MB | 499 | 5.0s | 8.0s | 958ms | 1158ms |
|  |  |  |  |  |  |  |  |

---

<!-- Add new entries above this line. Keep newest at top. -->
