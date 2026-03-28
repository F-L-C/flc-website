# Features & Sections

Every visible feature and page section, where the code lives, and how it works.

---

## Layout — present on every page

### Navbar
`src/components/layout/Navbar.tsx`

Sticky header that overlays page content. Desktop shows all nav links with an animated underline on the active route (detected via `usePathname`). Mobile collapses to a hamburger icon that slides open a full-width menu with an animated X.

### Footer
`src/components/layout/Footer.tsx`

Three-column layout: brand blurb + tagline, Explore links, Connect links (Instagram, LinkedIn, Store).

### Smooth Scroll
`src/components/layout/SmoothScroll.tsx`

Wraps Lenis smooth scroll, synced to GSAP's ticker for scroll-driven animations. Renders nothing to the DOM.

### Cursor Trail
`src/components/layout/CursorTrail.tsx`

Custom cursor effect — renders a trailing dot that follows the pointer with a slight lag. Client-only.

### Page Transitions
`src/components/layout/PageTransition.tsx`

Framer Motion wrapper around `{children}`. Fades/slides content in on each navigation.

### Lingua Mascot Widget
`src/components/mascot/LinguaMascot.tsx` · `src/lib/mascot.ts`

A floating deer mascot fixed to the bottom-right corner of every page — desktop only.

- **First home-page visit of the day:** auto-expands after a 4-second delay showing the next tip in rotation
- **Same-day return or any other page:** stays as a small circle
- **Circle:** 58×58 px, white background, teal spinning-gradient glow ring (uiverse-style), pulsing dot indicator
- **Expanded:** speech bubble (200 px wide, drop-shadow) + mascot image (240 px, no frame)
- **6 rotating tips** (greeting → site highlights → language facts) persisted in `localStorage`
- **Prev/Next arrows** let the user browse tips in-session without advancing the stored index
- **✕ close** shrinks back to circle — widget never fully disappears
- State keys: `lingua_last_seen` (ISO date), `lingua_tip_index` (0–5)

---

## Home page (`/`)

### Hero Section
`src/components/home/HeroSection.tsx` · `src/components/home/ScriptParticles.tsx`

The full-viewport landing section. The headline cycles through 8 languages (English, Japanese, Hindi, French, Italian, German, Russian, Spanish) every 5 seconds, each rendered in its native script with a crossfade transition. The background is a Three.js particle system (`ScriptParticles`) dynamically imported with `ssr: false`.

### Announcement Ticker
`src/components/home/AnnouncementTicker.tsx`

A horizontally scrolling bar immediately below the hero showing active announcements from `data/announcements.json`. Each announcement can have an inline CTA link.

### Highlights Grid
`src/components/home/HighlightsGrid.tsx`

A three-column grid spotlighting one recent event, one recent article, and one featured member. Each card uses GSAP ScrollTrigger to reveal on scroll.

### Language Spotlight
`src/components/home/LanguageSpotlight.tsx`

Horizontal carousel of the five FLC languages. Driven by GSAP — draggable, auto-plays, links to individual language pages.

### Upcoming Events
`src/components/home/UpcomingEvents.tsx`

Compact list of the next upcoming events with date, time, and location pulled from `data/events.json`.

### Latest Articles
`src/components/home/LatestArticles.tsx`

Three most recent article cards (title, excerpt, author, date, tags). Links to `/articles/[slug]`.

### Language Quiz
`src/components/home/LanguageQuiz.tsx`

A four-question personality quiz that matches the user to one of the five FLC languages.

- Questions cover travel style, content preference, vibe, and motivation
- Result computed by `computeQuizResult()` in `src/lib/quiz.ts` — tallies per-language votes, breaks ties by last-answered question
- Personalised result message from `WHY_BLURBS` map
- Result saved in `localStorage` so it persists across visits; Retake button resets it

### Classes Teaser
`src/components/home/ClassesTeaser.tsx`

Preview of three language class cards linking to `/classes`.

### Stats Bar
`src/components/home/StatsBar.tsx`

Animated counter row (Founded year · Members · Languages). Numbers count up via `CountUp` on scroll.

---

## Languages (`/languages`)

### Language Cards
`src/components/languages/LanguageCard.tsx`

Grid of five cards — one per language — with flag emoji, name, native script, and tagline. Each links to `/languages/[slug]`.

### Language Family Tree
`src/components/languages/LanguageFamilyTree.tsx`

An SVG diagram drawn with D3 showing where the five FLC languages sit within the broader Indo-European and Japonic family trees. Context languages (English, Dutch, Russian, etc.) are shown in muted style; FLC languages are highlighted. Nodes are clickable and navigate to the corresponding language page.

### World Language Map
`src/components/languages/WorldLanguageMap.tsx`

Interactive geospatial map powered by `d3-geo` (Natural Earth projection) and `topojson-client`.

- 195 countries coloured by primary language family using 11 distinct colours
- **Continent filter chips** (All · Europe · Asia · Americas · Africa · Oceania) zoom to region
- **Desktop:** hover tooltip showing country name, languages, native scripts, and speaker counts
- **Mobile:** tap opens a bottom sheet with the same information
- Country-to-feature matching uses ISO numeric codes from `data/countries.json`
- Framer Motion `AnimatePresence` for tooltip/sheet transitions

### Classes Preview
`src/components/languages/ClassesPreview.tsx`

Full grid of all language classes, linking to `/classes`.

### Quote Section

A static white section below the map with a Cormorant Garamond blockquote about shared humanity across languages.

---

## Language detail (`/languages/[slug]`)

A fully static page generated for each of the five languages via `generateStaticParams`.

| Section | Component |
|---------|-----------|
| Hero | Inline — flag, name, native script, tagline |
| About | Inline — `about` text from JSON |
| Fun Facts | `FactsCarousel` — 5 scrollable cards |
| Study Materials | `StudyMaterialCard` — app/book/website/YouTube links |
| Scholarships | `ScholarshipCard` — title, description, deadline, link |
| Knowledge Quiz | `QuizWidget` — 5 multiple-choice questions, score display |
| Recommendations | `RecommendationsSection` — food, places, music, movies |

---

## Articles (`/articles` and `/articles/[slug]`)

### Article list
`src/components/articles/SearchFilter.tsx`

Client component with a live search input (matches title, excerpt, tags) and language filter buttons. Results update on every keystroke via `useMemo`.

### Article detail
`src/app/articles/[slug]/page.tsx`

- Reading progress bar (`ReadingProgress`) fixed at top of viewport
- Cover image, title, author, date, language badge
- Markdown body rendered via `react-markdown`
- Tag list
- Author card linking back to `/members`
- Related articles (same language)

---

## Events (`/events`)

### Events Tabs
`src/components/events/EventsTabs.tsx`

Client component with Upcoming / Past tabs. Switching tabs crossfades the card grid via Framer Motion `AnimatePresence`.

### Event Gallery (`/events/[id]/gallery`)

`src/components/events/GalleryGrid.tsx` · `src/components/events/Lightbox.tsx`

Responsive grid of gallery photos with captions. Clicking any image opens a full-screen lightbox modal with keyboard/click navigation.

---

## Members (`/members`)

### Members Filter
`src/components/members/MembersFilter.tsx`

Client component with language filter buttons. Selecting a language filters the grid to members who focus on it.

### Member Card
`src/components/members/MemberCard.tsx`

3D flip card — front shows photo, name, and role; hover flips to reveal languages and fun fact. Uses CSS perspective combined with Framer Motion for the rotation animation.

---

## Classes (`/classes`)

### Class Cards
`src/components/classes/ClassCard.tsx`

One card per language showing flag, level, all session days/times/locations, and a sign-up link.

---

## Timeline (`/timeline`)

`src/components/timeline/TimelineList.tsx` · `src/components/timeline/TimelineEntry.tsx`

Vertical timeline of club milestones from 2018 to present. Each entry reveals on scroll via GSAP ScrollTrigger.

---

## Easter Eggs

`src/components/layout/EasterEggs.tsx` · `src/lib/easter-eggs.ts`

Two hidden interactions active on every page:

### Konami Code
Type `↑ ↑ ↓ ↓ ← → ← →` on any page. Spawns 60 language-name pills (Spanish, Français, 日本語, …) that rain down from the top of the viewport with randomised rotation, scale, and timing over ~5 seconds.

### "Meeting" trigger
Type the word `meeting` anywhere on any page. A sticker image (`public/parth-sticker.png`) pops into the bottom-right corner for 3 seconds then fades out. Has a cooldown to prevent spam.

---

## Time-Based Ambient Animations

Logic in `src/lib/time-animations.ts` (pure functions, fully unit-tested).

### Night Ghost
`src/components/layout/NightGhost.tsx`

Between midnight and 2 am local time, a No-Face (Spirited Away) Lottie animation fades into view. It follows a 5-minute cycle: visible for 2 minutes, hidden for 3. Home page only.

### Witch Flyby
`src/components/layout/WitchFly.tsx`

At exactly 5 pm local time, a Ghibli witch Lottie animation flies across the screen from right to left over 5 seconds. Shown once per browser session (`sessionStorage` flag).
