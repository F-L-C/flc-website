# FLC Website — Claude Context File

> **How to use this file:** Paste the entire contents of this file into your Claude conversation before asking for help. It gives Claude a complete picture of the codebase — architecture, conventions, data shapes, components, and patterns — so it can implement features correctly without seeing the actual code.

---

## Project Overview

**Foreign Language Club — MITAOE** official website.
Covers five languages: Spanish, French, Japanese, German, Italian.

**Stack:**
- Next.js 16.2.1 (App Router, fully static export)
- React 19
- TypeScript 5
- Tailwind CSS v4 (CSS-only config, no `tailwind.config.ts`)
- Framer Motion 12 (UI animations, route transitions)
- GSAP 3 + ScrollTrigger (scroll-driven animations)
- Three.js 0.183 (hero particles)
- Lenis 1 (smooth scroll)
- D3 Geo 3 + topojson-client (World Language Map)
- Lottie React (animated SVGs)
- `@vercel/analytics` (page view tracking, mounted in root layout)
- No database — all data is flat JSON files

**Current version:** `1.0.1`
**Branch convention:** `feat/`, `fix/`, `content/`, `style/`, `refactor/`, `chore/`, `docs/`

---

## Critical Next.js 16 Rules

These break silently if you get them wrong:

1. **All request APIs are async** — `await cookies()`, `await headers()`, `await params`, `await searchParams`
2. **`proxy.ts` not `middleware.ts`** — Next.js 16 renamed middleware; place it alongside `app/`
3. **Turbopack config is top-level** in `next.config.ts`, not under `experimental.turbopack`
4. **Server Components by default** — only add `'use client'` when you need browser APIs or interactivity
5. **`generateStaticParams`** required on all dynamic routes for static generation

---

## Repository Structure

```
flc-website/
├── data/                         # All JSON content (no database)
│   ├── about.json
│   ├── announcements.json
│   ├── articles.json
│   ├── classes.json
│   ├── countries.json            # 195 countries for WorldLanguageMap
│   ├── events.json
│   ├── gallery.json
│   ├── languages.json
│   ├── members.json
│   └── timeline.json
│
├── public/                       # Static assets
│   ├── easter-eggs/
│   │   └── parth-sticker.png
│   ├── Apr1-German.jpeg          # German demo class event poster (used by EventPopup)
│   ├── flc-logo-removebg.png
│   ├── lingua.png                # Mascot deer image
│   ├── pen-nib-cursor.svg
│   ├── sample-image.png          # Placeholder for all image fields
│   └── [favicons, PWA icons, svg files]
│
├── src/
│   ├── app/                      # Next.js App Router routes
│   │   ├── layout.tsx            # Root layout — fonts, global components
│   │   ├── globals.css           # Tailwind + theme + all custom CSS
│   │   ├── page.tsx              # Home /
│   │   ├── about/page.tsx        # /about
│   │   ├── articles/
│   │   │   ├── page.tsx          # /articles
│   │   │   └── [slug]/page.tsx   # /articles/[slug]
│   │   ├── classes/page.tsx      # /classes
│   │   ├── events/
│   │   │   ├── page.tsx          # /events
│   │   │   └── [id]/gallery/page.tsx  # /events/[id]/gallery
│   │   ├── languages/
│   │   │   ├── page.tsx          # /languages
│   │   │   └── [slug]/page.tsx   # /languages/[slug]
│   │   ├── members/page.tsx      # /members
│   │   └── timeline/page.tsx     # /timeline
│   │
│   ├── components/
│   │   ├── articles/
│   │   │   ├── ArticleCard.tsx       # CodePen-inspired card: full-bleed image, date badge, hover reveal
│   │   │   ├── ReadingProgress.tsx   # Scroll % bar on article pages
│   │   │   └── SearchFilter.tsx      # Live search + language filter
│   │   ├── classes/
│   │   │   ├── ClassCard.tsx
│   │   │   ├── ClassesPreview.tsx    # Used on /languages
│   │   │   └── ClassesTeaser.tsx     # Used on home
│   │   ├── events/
│   │   │   ├── EventCard.tsx
│   │   │   ├── EventsTabs.tsx        # Upcoming/Past tab switcher
│   │   │   ├── GalleryGrid.tsx       # Photo grid
│   │   │   └── Lightbox.tsx          # Full-screen image viewer
│   │   ├── home/
│   │   │   ├── AnnouncementTicker.tsx  # Scrolling ticker
│   │   │   ├── HeroSection.tsx         # Hero with particles bg
│   │   │   ├── HighlightsGrid.tsx      # GSAP scroll reveals
│   │   │   ├── LanguageQuiz.tsx        # 4-question personality quiz
│   │   │   ├── LanguageSpotlight.tsx   # GSAP carousel
│   │   │   ├── LatestArticles.tsx
│   │   │   ├── ScriptParticles.tsx     # Three.js, dynamic import ssr:false
│   │   │   ├── StatsBar.tsx            # CountUp animated numbers
│   │   │   └── UpcomingEvents.tsx
│   │   ├── languages/
│   │   │   ├── FactsCarousel.tsx
│   │   │   ├── LanguageCard.tsx
│   │   │   ├── LanguageFamilyTree.tsx  # Visual tree diagram
│   │   │   ├── QuizWidget.tsx          # 5-question knowledge quiz
│   │   │   ├── RecommendationsSection.tsx  # Food/places/music/movies
│   │   │   ├── ScholarshipCard.tsx
│   │   │   ├── StudyMaterialCard.tsx
│   │   │   └── WorldLanguageMap.tsx    # D3 Natural Earth, 195 countries
│   │   ├── layout/
│   │   │   ├── CursorTrail.tsx         # Trailing characters on cursor
│   │   │   ├── EasterEggs.tsx          # Konami code + "meeting" trigger
│   │   │   ├── EventPopup.tsx          # Sliding event notification, appears after 8s
│   │   │   ├── Footer.tsx              # Statement footer — watermark, language pills, social icons
│   │   │   ├── Navbar.tsx
│   │   │   ├── NightGhost.tsx          # No-Face Lottie, midnight–2am
│   │   │   ├── PageTransition.tsx      # Framer Motion route transitions
│   │   │   ├── SmoothScroll.tsx        # Lenis synced to GSAP ticker
│   │   │   └── WitchFly.tsx            # Ghibli witch Lottie, 5pm
│   │   ├── mascot/
│   │   │   └── LinguaMascot.tsx        # Floating deer widget
│   │   ├── members/
│   │   │   ├── MemberCard.tsx          # 3D CSS flip card
│   │   │   ├── MembersBanner.tsx
│   │   │   └── MembersFilter.tsx       # Language filter chips
│   │   ├── timeline/
│   │   │   ├── TimelineEntry.tsx       # GSAP scroll reveal
│   │   │   └── TimelineList.tsx
│   │   └── ui/
│   │       ├── Button.tsx              # Uses .btn-clip class
│   │       ├── CountUp.tsx             # GSAP number counter
│   │       ├── SectionHeading.tsx      # GSAP clip-path reveal
│   │       └── Tag.tsx
│   │
│   └── lib/
│       ├── types.ts                    # All TypeScript interfaces
│       ├── data.ts                     # Typed accessor functions
│       ├── quiz.ts                     # Quiz logic
│       ├── mascot.ts                   # Mascot tip rotation logic
│       ├── easter-eggs.ts              # Easter egg trigger logic
│       ├── time-animations.ts          # Time-based visibility logic
│       ├── lottie/                     # Lottie JSON animation files
│       │   ├── ghibli-witch.json
│       │   ├── landing-banner.json
│       │   ├── no-face-baby.json
│       │   └── translate.json
│       └── *.test.ts                   # Vitest tests
│
├── docs/
│   ├── data.md                         # JSON schema docs
│   ├── features.md                     # Feature inventory
│   ├── routes.md                       # Route map
│   └── versioning.md                   # Release process
│
├── next.config.ts                      # Bundle analyzer wired up
├── package.json                        # version: 1.0.1
├── CHANGELOG.md
└── README.md
```

---

## Data Flow

```
data/*.json
  → src/lib/data.ts (typed accessor functions)
  → app/*/page.tsx (Server Component, calls accessor at build time)
  → client components (receive typed props)
```

**Rule:** Never import JSON directly in components. Always use the accessor function from `src/lib/data.ts`. Never add `'use client'` to a page file — keep pages as Server Components and push `'use client'` down to the interactive leaf components.

---

## TypeScript Interfaces (`src/lib/types.ts`)

```typescript
interface Language {
  id: string; name: string; slug: string; nativeScript: string; flag: string
  tagline: string; about: string; facts: string[]
  studyMaterial: StudyMaterial[]; scholarships: Scholarship[]
  quizzes: QuizQuestion[]; recommendations: Recommendations
}

interface Member {
  id: string; name: string; photo: string; gifPhoto: string
  role: 'President' | 'Secretary' | 'Language Lead' | 'General Member'
  languages: string[]; bio: string; funFact: string; joinedYear: number
}

interface Article {
  id: string; slug: string; title: string; excerpt: string; content: string
  author: string; date: string; language: string; coverImage: string; tags: string[]
}

interface Event {
  id: string; title: string; date: string; time: string; location: string
  description: string; type: 'Workshop' | 'Cultural Night' | 'Competition' | 'Social' | 'Talk' | 'Other'
  coverImage: string; gallery: string[]
}

interface TimelineEntry {
  id: string; year: number; month: string; title: string; description: string; image?: string
}

interface Gallery {
  id: string; title: string; date: string; event: string; images: GalleryImage[]
}

interface GalleryImage { src: string; caption: string }

interface Announcement {
  id: string; text: string; link: string; linkLabel: string; active: boolean
}

interface ClassInfo {
  languageId: string; name: string; flag: string
  sessions: ClassSession[]; level: string; signUpUrl: string
}

interface ClassSession { day: string; time: string; location: string }

interface About {
  tagline: string; whoWeAre: string
  stats: { label: string; value: string }[]
  whatWeDo: { icon: string; title: string; description: string }[]
  goals: string[]
}

interface CountryEntry {
  iso: string; isoNumeric: number; name: string; flag: string; continent: string
  languages: CountryLanguage[]
}

interface CountryLanguage {
  name: string; native: string; family: string; speakers: string; facts: string[]
}

interface StudyMaterial { title: string; type: 'Book'|'App'|'YouTube'|'Website'; link: string; description: string }
interface Scholarship { title: string; description: string; link: string; deadline: string }
interface QuizQuestion { question: string; options: string[]; answer: string }
interface Recommendations {
  food: RecommendationItem[]; places: RecommendationItem[]
  music: MusicItem[]; movies: MovieItem[]
}
interface RecommendationItem { name: string; image: string }
interface MusicItem extends RecommendationItem { artist: string }
interface MovieItem extends RecommendationItem { year: number }
```

---

## Accessor Functions (`src/lib/data.ts`)

```typescript
getLanguages(): Language[]
getLanguageBySlug(slug: string): Language | undefined
getMembers(): Member[]
getMemberById(id: string): Member | undefined
getArticles(): Article[]
getArticleBySlug(slug: string): Article | undefined
getArticlesByLanguage(language: string): Article[]
getEvents(): Event[]
getUpcomingEvents(): Event[]           // date >= today, sorted asc
getPastEvents(): Event[]               // date < today, sorted desc
getEventById(id: string): Event | undefined
getTimeline(): TimelineEntry[]         // sorted by year asc
getGalleries(): Gallery[]
getGalleryByEventId(eventId: string): Gallery | undefined
getActiveAnnouncements(): Announcement[]
getAbout(): About
getClasses(): ClassInfo[]
getCountries(): CountryEntry[]
```

---

## Styling System

**Tailwind CSS v4** — no `tailwind.config.ts`. Everything is in `src/app/globals.css`.

### Theme Tokens

```css
--color-primary:    #145a62   /* dark teal — main brand */
--color-accent:     #1d7a87   /* lighter teal — hover, highlights */
--color-muted:      #f0f7f8   /* near-white teal — backgrounds */
--color-text-dark:  #0f1f21   /* near-black — body text */
--font-heading:     var(--font-cormorant)  /* Cormorant Garamond — serif */
--font-body:        var(--font-dm-sans)    /* DM Sans — sans-serif */
```

Use `text-primary`, `bg-muted`, `font-heading`, `font-body` etc. as Tailwind utilities.

### Custom CSS Classes (defined in globals.css — do not redefine)

| Class | Purpose |
|-------|---------|
| `.btn-clip` | Button with clip-path fill-from-bottom hover effect |
| `.ticker-track` | Infinite horizontal scroll animation (30s) |
| `.member-card` | Container for 3D flip card |
| `.member-card-inner` | 3D transform wrapper (preserve-3d) |
| `.member-card-front` | Front face (backface-hidden) |
| `.member-card-back` | Back face (rotateY 180, backface-hidden) |
| `.cursor-trail-char` | Each trailing character on cursor |
| `.flc-pill` | Easter egg floating language pill |
| `.lingua-spinner` | Rotating gradient ring on mascot |

### Custom Keyframes (in globals.css)

`ticker-scroll`, `cursor-trail-fade`, `flc-float-up`, `flc-sticker-in`, `flc-sticker-out`, `witch-fly`, `lingua-spin`

---

## Animation Stack

### GSAP + ScrollTrigger

Used in: `SectionHeading`, `HighlightsGrid`, `TimelineEntry`, `ReadingProgress`, `CountUp`, `LanguageSpotlight`

Pattern:
```tsx
'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)   // must be at module level

export default function MyComponent() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%' } })
    tl.from(ref.current, { opacity: 0, y: 40 })
    return () => { tl.kill() }   // always clean up
  }, [])
  return <div ref={ref}>...</div>
}
```

**Gotcha:** `SectionHeading` uses `clipPath: inset(0 0 100% 0)`. Cormorant Garamond descenders ('g','p','y') fall below baseline and get clipped — add `pb-2` to heading elements inside GSAP clip-path containers.

### Framer Motion

Used in: `PageTransition`, `MemberCard`, `QuizWidget`, `EventsTabs`, `GalleryGrid`, `LinguaMascot`

Pattern for animated presence:
```tsx
'use client'
import { motion, AnimatePresence } from 'framer-motion'
// use AnimatePresence around conditionally rendered motion elements
```

### Three.js (ScriptParticles)

Always dynamically imported with `ssr: false`:
```tsx
const ScriptParticles = dynamic(() => import('@/components/home/ScriptParticles'), { ssr: false })
```

### Lenis (SmoothScroll)

`SmoothScroll` component returns `null`, mounts Lenis synced to GSAP ticker. Imported once in root layout.

---

## Root Layout (`src/app/layout.tsx`)

```tsx
// Fonts: Cormorant Garamond (--font-cormorant) + DM Sans (--font-dm-sans)
// Global components mounted once in <body>:
<SmoothScroll />     // Lenis smooth scroll, returns null
<CursorTrail />      // Trailing characters, returns null
<EasterEggs />       // Konami + "meeting" listener, returns null
<NightGhost />       // No-Face Lottie, midnight–2am
<WitchFly />         // Ghibli witch Lottie, 5pm
<Navbar />
<PageTransition>
  <main>{children}</main>
</PageTransition>
<Footer />
<LinguaMascot />     // Floating deer mascot
<EventPopup />       // Sliding event notification, bottom-left, 8s delay
<Analytics />        // @vercel/analytics
```

---

## Dynamic Routes + Static Generation

All dynamic routes must export `generateStaticParams`:

```tsx
// /languages/[slug]/page.tsx
export async function generateStaticParams() {
  return getLanguages().map(l => ({ slug: l.slug }))
}

// /articles/[slug]/page.tsx
export async function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }))
}

// /events/[id]/gallery/page.tsx
export async function generateStaticParams() {
  return getEvents().map(e => ({ id: e.id }))
}
```

---

## Path Alias

`@/*` → `./src/*`. Always use this for imports from `src/`.

```tsx
import { getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
```

---

## Implemented Features

### Pages

| Route | File | What's on it |
|-------|------|-------------|
| `/` | `app/page.tsx` | AnnouncementTicker, HeroSection (Three.js bg), HighlightsGrid, LanguageSpotlight, UpcomingEvents, LatestArticles, LanguageQuiz, ClassesTeaser, StatsBar |
| `/about` | `app/about/page.tsx` | Club overview, stats, WhatWeDo cards, goals, Join Us CTA |
| `/languages` | `app/languages/page.tsx` | LanguageFamilyTree, LanguageCard grid, ClassesPreview, WorldLanguageMap, quote |
| `/languages/[slug]` | `app/languages/[slug]/page.tsx` | Hero, FactsCarousel, StudyMaterials, Scholarships, QuizWidget, RecommendationsSection |
| `/articles` | `app/articles/page.tsx` | SearchFilter (live text + language), ArticleCard grid |
| `/articles/[slug]` | `app/articles/[slug]/page.tsx` | ReadingProgress bar, markdown body, author, related articles |
| `/events` | `app/events/page.tsx` | EventsTabs (Upcoming/Past with Framer Motion transitions) |
| `/events/[id]/gallery` | `app/events/[id]/gallery/page.tsx` | GalleryGrid + Lightbox |
| `/members` | `app/members/page.tsx` | MembersBanner, MembersFilter (language chips), MemberCard grid (3D flip) |
| `/classes` | `app/classes/page.tsx` | Full schedule — day, time, location, sign-up links |
| `/timeline` | `app/timeline/page.tsx` | Vertical GSAP scroll-reveal history |

### Ambient / Layout Features

| Feature | File | How it works |
|---------|------|-------------|
| **EventPopup** | `components/layout/EventPopup.tsx` | Framer Motion sliding notification, bottom-left. Three states: `hidden` → `open` (slides up after 8s) → `minimized` (tab button anchored to left edge). Image at top is clickable — springs open to full poster height (413px), content section slides away. Minimize chevron on image. Minimized state: teal flag tile + text pill slides in from left. |
| **Lingua Mascot** | `components/mascot/LinguaMascot.tsx` | Floating deer (`/lingua.png`). Desktop only (`hidden md:flex`). Auto-expands once per day (localStorage `lingua_last_seen`). Rotating daily tips (localStorage `lingua_tip_index`). Minimised: 58×58 circle with spinning gradient ring (`.lingua-spinner`). Expanded: speech bubble + 240×240 deer image. SSR guard: returns null until `mounted`. |
| **Footer** | `components/layout/Footer.tsx` | Statement footer. Dark bg (`#0f1f21`). 3px teal top border. Faint multilingual watermark (`LINGUA · 言語 · LANGUE…`) anchored to bottom via `absolute bottom-11`, `opacity: 0.05`, `font-heading`. Centered brand block (logo + Cormorant name + institution). Thin teal divider. 3-column grid: Explore (8 nav links), Languages We Teach (pills from `getLanguages()` using `lang.nativeScript` + `lang.slug`), Connect (3 inline-SVG social tiles + email). No `'use client'`, no icon library. |
| **WorldLanguageMap** | `components/languages/WorldLanguageMap.tsx` | D3 Natural Earth projection. 195 countries coloured by language family. 11 family colours. Continent filter chips. Hover tooltip on desktop, bottom sheet on mobile. Mouse tracking is handled imperatively inside `MapTooltip` via `useRef` + DOM style updates (not state) to avoid re-rendering the map on every mousemove. |
| **NightGhost** | `components/layout/NightGhost.tsx` | No-Face Lottie. Visible midnight–2am only (checked client-side). Timed appearance cycle. |
| **WitchFly** | `components/layout/WitchFly.tsx` | Ghibli witch Lottie. Flies across screen at 5pm, once per session. |
| **CursorTrail** | `components/layout/CursorTrail.tsx` | Script characters trail the cursor. CSS `cursor-trail-char` class. |
| **EasterEggs** | `components/layout/EasterEggs.tsx` | Konami code (↑↑↓↓←→←→BA) spawns falling language pills. Typing "meeting" pops parth-sticker. |
| **PageTransition** | `components/layout/PageTransition.tsx` | Framer Motion wraps `<main>` for route change animations. |
| **SmoothScroll** | `components/layout/SmoothScroll.tsx` | Lenis instance synced to GSAP ticker. Returns null (no DOM output). |

### UI Primitives

| Component | Props | Notes |
|-----------|-------|-------|
| `SectionHeading` | `title`, `subtitle?`, `align?` | GSAP clip-path reveal. Add `pb-2` on descender text. |
| `Button` | `href?`, `onClick?`, `variant?` | Uses `.btn-clip` for hover fill effect. |
| `CountUp` | `end`, `suffix?`, `duration?` | GSAP number counter on scroll. |
| `Tag` | `children`, `color?` | Pill-shaped tag for article/member tags. |

---

## Mascot Details

`src/components/mascot/LinguaMascot.tsx` — `'use client'`

**State:**
- `open` (boolean) — expanded vs minimised
- `mounted` (boolean) — SSR guard, returns null until true
- `tipIndex` (number) — current tip index, persisted to localStorage

**localStorage keys:**
- `lingua_last_seen` — ISO date string, auto-expands if last seen !== today
- `lingua_tip_index` — number, rotates through tips array

**Layout:**
- Fixed bottom-right: `fixed bottom-6 right-6 z-50`
- Desktop only: `hidden md:flex flex-col items-end gap-3`
- Minimised button: 58×58 circle, mascot image 45×45, spinning gradient ring + glow
- Expanded: speech bubble (200px wide) above the button, mascot image 240×240 with drop-shadow

**Spinning ring implementation (CSS + inline styles):**
```tsx
{/* Outer rotating gradient */}
<span className="lingua-spinner" style={{
  position:'absolute', inset:-4, borderRadius:'50%',
  backgroundImage:'linear-gradient(#145a62 35%, #23a0b5)',
  filter:'blur(1px)',
  boxShadow:'0px -5px 20px 0px #145a62, 0px 5px 20px 0px #23a0b5',
  pointerEvents:'none', zIndex:0,
}} />
{/* Inner dark blur — hollow ring illusion */}
<span style={{
  position:'absolute', inset:-4, borderRadius:'50%',
  background:'#2d6b73', filter:'blur(8px)',
  pointerEvents:'none', zIndex:0,
}} />
```

---

## WorldLanguageMap Details

`src/components/languages/WorldLanguageMap.tsx` — `'use client'`

- Reads `getCountries()` → 195 `CountryEntry` objects
- D3 Natural Earth projection
- 11 language family colour map: `Indo-European`, `Sino-Tibetan`, `Afro-Asiatic`, `Austronesian`, `Dravidian`, `Japonic`, `Turkic`, `Niger-Congo`, `Austroasiatic`, `Semitic`, `Other`
- Continent filter chips: All, Asia, Europe, Africa, Americas, Oceania
- Desktop: hover tooltip with country name + languages
- Mobile: bottom sheet opens on tap

---

## Content Placeholders

All `photo`, `coverImage`, `image`, `src` fields in JSON currently point to `/sample-image.png`. When real images are ready, update the JSON — no component changes needed.

---

## Adding New Content (No Code Changes Needed)

| To add | Edit file |
|--------|-----------|
| New article | `data/articles.json` — add entry with all Article fields |
| New member | `data/members.json` — add entry with all Member fields |
| New event | `data/events.json` — add entry with all Event fields |
| Gallery for event | `data/gallery.json` — add entry, `event` field = event id |
| Timeline entry | `data/timeline.json` — add entry |
| Announcement | `data/announcements.json` — add entry, set `active: true` |
| Class schedule | `data/classes.json` — update sessions array |

---

## Adding a New Page

1. Create `src/app/<route>/page.tsx` as a Server Component
2. Import data accessor from `@/lib/data`
3. Pass data as props to client components
4. If dynamic: export `generateStaticParams`
5. Use `SectionHeading` for section titles (remember `pb-2` on descender text)
6. Use `font-heading` for display text, `font-body` for body text
7. Use `text-primary` / `bg-muted` / `text-accent` for brand colours

---

## Adding a New Component

**Server Component** (no interactivity, no browser APIs):
```tsx
// src/components/<folder>/<Name>.tsx
import type { TypeName } from '@/lib/types'

interface Props { data: TypeName }

export default function MyComponent({ data }: Props) {
  return <div className="font-body text-text-dark">...</div>
}
```

**Client Component** (interactive, uses hooks, browser APIs):
```tsx
'use client'
import { useState } from 'react'

export default function MyInteractiveComponent() {
  const [state, setState] = useState(false)
  return <div>...</div>
}
```

**SSR Guard** (required for any component that reads `window`, `localStorage`, or `Date`):
```tsx
'use client'
import { useState, useEffect } from 'react'

export default function MyComponent() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  // now safe to use browser APIs
}
```

---

## Commands

```bash
npm run dev      # dev server at localhost:3000
npm run build    # production build
npm run lint     # ESLint
npm test         # vitest run (all tests)
npm run analyze  # bundle analysis — opens treemap in browser
```

---

## Git Conventions

- **Never commit directly to `main`** — always branch
- **Never add `Co-Authored-By` lines** to commit messages
- Follow Conventional Commits: `feat:`, `fix:`, `content:`, `style:`, `refactor:`, `chore:`, `docs:`
- Version bumps go in `package.json` `version` field + `CHANGELOG.md` + git tag

---

## Release Process (Summary)

1. Finish work on feature branch
2. Run `npm run analyze` — check bundle size
3. Update `CHANGELOG.md` — add entry at top above `<!-- Add new entries above -->`
4. Bump `package.json` version: patch = bug fix, minor = new page/feature, major = redesign
5. Commit: `chore: release vX.Y.Z`
6. Tag: `git tag -a vX.Y.Z -m "vX.Y.Z — summary"`
7. Merge to `main` and push tag

---

## What Claude Should Know Before Implementing Features

1. **This is a fully static site.** No API routes, no server actions, no database. Data comes from JSON files read at build time.
2. **All pages are Server Components.** Push `'use client'` down to the smallest interactive piece.
3. **Styling uses Tailwind v4 tokens.** Use `text-primary`, `bg-muted`, `font-heading`, `font-body` — not raw hex colours or font names.
4. **GSAP components must clean up.** Always return `() => { tl.kill() }` from `useEffect`.
5. **`SectionHeading` needs `pb-2` for headings with descenders.** It uses clip-path animation.
6. **Dynamic imports for heavy client libs.** Three.js, large charting libs → `dynamic(() => import(...), { ssr: false })`.
7. **Images are all `/sample-image.png` placeholders.** That's intentional — update JSON when real images exist.
8. **`@/*` is the import alias** for `./src/*`. Always use it.
9. **Five languages only:** Spanish, French, Japanese, German, Italian. Language slugs are their lowercase names.
10. **`lib/` utilities have tests.** If you modify `quiz.ts`, `mascot.ts`, `easter-eggs.ts`, `time-animations.ts` — run `npm test` to verify.
