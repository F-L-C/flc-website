# FLC Website — Design Spec
**Date:** 2026-03-26
**Project:** Foreign Language Club (FLC) — MIT Academy of Engineering, Alandi (MITAOE)
**Tagline:** Life Long Language Learning
**Status:** Approved

---

## 1. Overview

A fully static Next.js website for the Foreign Language Club of MITAOE. All content is managed through flat JSON files — no database, no auth, no API routes. Editors add or update content by editing JSON files and pushing to the repository.

---

## 2. Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 16.2.1, App Router, `src/` directory, TypeScript |
| Styling | Tailwind CSS v4 |
| Heading font | Cormorant Garamond (serif) via next/font |
| Body/UI font | DM Sans (sans-serif) via next/font |
| Smooth scroll | Lenis (global, initialized in layout.tsx) |
| Scroll animations | GSAP + ScrollTrigger |
| Transitions & micro | Framer Motion |
| 3D hero | Three.js (dynamic import, ssr: false) |
| Article rendering | react-markdown |
| Photo lightbox | yet-another-react-lightbox |
| Data | Flat JSON in `/data/*.json` |
| Rendering | 100% static — generateStaticParams for all dynamic routes |

**Note:** Prompt specified Next.js 14 but the project already has 16.2.1 installed. Built against v16 throughout. Async request APIs, `proxy.ts` (not `middleware.ts`), and Tailwind v4 config format apply.

---

## 3. Color Theme

| Token | Value | Usage |
|---|---|---|
| Primary | `#145a62` | Buttons, nav underlines, borders, tags, accents |
| Background | `#ffffff` | Default page background |
| Accent | `#1d7a87` | Hover states |
| Muted | `#f0f7f8` | Alternating section backgrounds |
| Text Dark | `#0f1f21` | Body text |
| Text Light | `#ffffff` | On dark/teal backgrounds |

---

## 4. Data Layer

All content lives in `/data/*.json`. Pages never import JSON directly — they use typed helpers from `/lib/data.ts`.

### Flow
```
/data/*.json → /lib/types.ts → /lib/data.ts (helpers) → Page components
```

### JSON Files

**`languages.json`** (5 entries: Spanish, French, Japanese, German, Italian)
```ts
{ id, name, slug, nativeScript, flag, tagline, about,
  facts[],
  studyMaterial[{ title, type, link, description }],
  scholarships[{ title, description, link, deadline }],
  quizzes[{ question, options[], answer }] }
```

**`members.json`** (8 entries: President, Secretary, 3 Language Leads, 3 General Members)
```ts
{ id, name, photo, gifPhoto, role, languages[], bio, funFact, joinedYear }
```

The **featured member** shown in the Highlights Grid is always the member whose `role` is `"President"`. No separate `featured` flag needed — the rule is hardcoded in `HighlightsGrid.tsx`.

**`articles.json`** (5 entries, one per language)
```ts
{ id, slug, title, excerpt, content, author, date, language, coverImage, tags[] }
// content: markdown string, author: member id
```

**`events.json`** (6 entries: 2 upcoming, 4 past)
```ts
{ id, title, date, time, location, description, type, coverImage, gallery[] }
```

**`timeline.json`** (10 entries, club founding to present)
```ts
{ id, year, month, title, description, image }
```

**`gallery.json`** (2 entries, 6 photos each)
```ts
{ id, title, date, event, images[{ src, caption }] }
// event: event id
```

**`announcements.json`** (3 entries)
```ts
{ id, text, link, linkLabel, active }
// active: boolean — only active:true shown in ticker
```

### Typed Helpers (`/lib/data.ts`)

```ts
getLanguages() → Language[]
getLanguageBySlug(slug) → Language | undefined
getMembers() → Member[]
getMemberById(id) → Member | undefined
getArticles() → Article[]
getArticleBySlug(slug) → Article | undefined
getArticlesByLanguage(lang) → Article[]
getEvents() → Event[]
getUpcomingEvents() → Event[]
getPastEvents() → Event[]
getEventById(id) → Event | undefined
getTimeline() → TimelineEntry[]
getGalleryByEventId(id) → Gallery | undefined
getActiveAnnouncements() → Announcement[]
```

---

## 5. Routes & Pages

| Route | Description |
|---|---|
| `/` | Homepage — 8 sections |
| `/languages` | Language grid overview |
| `/languages/[slug]` | Individual language page (6 static pages) |
| `/articles` | Masonry grid with search + language filter |
| `/articles/[slug]` | Article detail with reading progress |
| `/members` | Flip card grid with language filter |
| `/timeline` | Vertical club history timeline |
| `/events` | Tabbed: upcoming / past events |
| `/events/[id]/gallery` | Photo gallery with lightbox |

### Homepage Sections (in order)
1. **Hero** — Three.js particle canvas + headline + tagline + 2 CTAs
2. **Announcement Ticker** — marquee of active announcements, teal bg, pauses on hover
3. **Highlights Grid** — bento-style: 2 recent events + 3 recent articles + 1 featured member
4. **Language of the Month** — GSAP horizontal carousel cycling through all languages
5. **Upcoming Events Preview** — horizontal scroll strip of next 3–4 events
6. **Latest Articles** — row of 3 article cards
7. **Club Stats Bar** — animated counters: languages, members, articles, events
8. **Footer** — logo, nav links, Instagram, LinkedIn, online store, club tagline

---

## 6. Component Architecture

### `components/layout/`
| Component | Rendering | Notes |
|---|---|---|
| `Navbar.tsx` | client | Sticky, backdrop blur on scroll, active teal underline |
| `Footer.tsx` | server | Logo, nav, social icons (Instagram, LinkedIn, store — placeholders) |
| `PageTransition.tsx` | client | Framer Motion teal curtain wrapper |
| `SmoothScroll.tsx` | client | Lenis init, synced to GSAP ScrollTrigger |

### `components/home/`
| Component | Rendering | Notes |
|---|---|---|
| `HeroSection.tsx` | client | Three.js canvas + headline + CTAs |
| `ScriptParticles.tsx` | dynamic (ssr:false) | Three.js particle scene |
| `AnnouncementTicker.tsx` | client | Infinite marquee, hover pause |
| `HighlightsGrid.tsx` | client | GSAP stagger reveal |
| `LanguageSpotlight.tsx` | client | GSAP horizontal carousel |
| `UpcomingEvents.tsx` | server | Horizontal scroll strip |
| `LatestArticles.tsx` | server | 3 article cards |
| `StatsBar.tsx` | client | GSAP CountUp on scroll |

### `components/languages/`
| Component | Rendering | Notes |
|---|---|---|
| `LanguageCard.tsx` | server | Flag, name, native script, tagline |
| `FactsCarousel.tsx` | client | GSAP flip/slide, prev/next |
| `StudyMaterialCard.tsx` | server | Type badge, external link |
| `ScholarshipCard.tsx` | server | Deadline badge, apply link |
| `QuizWidget.tsx` | client | JSON-driven, Framer Motion answer states |

### `components/members/`
| Component | Rendering | Notes |
|---|---|---|
| `MemberCard.tsx` | client | 3D CSS perspective flip — front: photo/name/role; back: GIF + languages + fun fact |
| `MembersFilter.tsx` | client | Filter by language |

### `components/articles/`
| Component | Rendering | Notes |
|---|---|---|
| `ArticleCard.tsx` | server | Cover image, tag, title, author, date, excerpt |
| `ArticleGrid.tsx` | client | Masonry layout |
| `SearchFilter.tsx` | client | Live search + language filter |
| `ReadingProgress.tsx` | client | GSAP ScrollTrigger scrub |

### `components/timeline/`
| Component | Rendering | Notes |
|---|---|---|
| `TimelineEntry.tsx` | client | GSAP alternating left/right animate-in |

### `components/events/`
| Component | Rendering | Notes |
|---|---|---|
| `EventCard.tsx` | server | Date countdown for upcoming |
| `EventsTabs.tsx` | client | Framer Motion tab crossfade |
| `GalleryGrid.tsx` | client | Masonry, Framer layout animations |
| `Lightbox.tsx` | client | yet-another-react-lightbox |

### `components/ui/`
| Component | Rendering | Notes |
|---|---|---|
| `SectionHeading.tsx` | client | GSAP clip-path reveal |
| `Tag.tsx` | server | Teal pill badge |
| `Button.tsx` | server | Clip-path hover fill (CSS) |
| `CountUp.tsx` | client | GSAP number counter |

---

## 7. Animation Plan

### Lenis (global)
- Initialized once in `SmoothScroll.tsx`, wrapped around app in `layout.tsx`
- Synced to GSAP: `lenis.on('scroll', ScrollTrigger.update)`
- Applies to all pages automatically

### GSAP + ScrollTrigger
- Section headings: clip-path reveal from bottom
- Cards/grids: stagger fade + slide-up on viewport entry
- Homepage stats: number counter on scroll
- Language spotlight: GSAP horizontal auto-rotating carousel
- Timeline: entries animate in from alternating left/right; connecting line strokes in (stroke animation)
- Article reading progress bar (ScrollTrigger scrub)

### Framer Motion
- Page transitions: full-screen `#145a62` curtain wipe in → retracts on every route change
- Hero text: staggered fade-up on mount
- Events tabs: content crossfade on tab switch
- Quiz answer states: scale + color feedback (correct/incorrect)
- Member card back-face: fade in after 3D flip
- Gallery: layout animations

### Three.js (hero only)
- `ScriptParticles.tsx` — dynamic import, `ssr: false`
- Instanced plane meshes, each displaying one Unicode glyph from the club's languages (Japanese: 語 学 習, Spanish: á é ñ, French: è â ç, German: ü ö ä, Italian: à è ì)
- Slow random drift + gentle Y-axis rotation per particle
- Mouse parallax: particles shift subtly toward cursor
- Color: `#145a62` at 15–25% opacity
- Fallback: static teal gradient if WebGL not supported

### CSS Micro-interactions (no JS)
- Buttons: clip-path fill from bottom on hover
- Nav links: teal underline slides in from left on hover
- Language cards: scale + teal shadow on hover
- Member cards: 3D CSS perspective flip on hover
- Article cards: cover image subtle zoom on hover
- Announcement ticker: `animation-play-state: paused` on hover

---

## 8. Build Phases

### Phase 1 — Foundation + Data
- Install and configure all dependencies (GSAP, Lenis, Framer Motion, Three.js, react-markdown, yet-another-react-lightbox)
- Configure `tailwind.config.ts`, `next.config.ts`, font setup
- Write all 7 JSON seed data files
- Write `/lib/types.ts` (all TypeScript interfaces)
- Write `/lib/data.ts` (all typed helper functions)
- Build layout components: `Navbar`, `Footer`, `PageTransition`, `SmoothScroll`
- Set up `app/layout.tsx` with fonts, smooth scroll wrapper, page transition wrapper

### Phase 2 — All Pages (no animations)
- All 9 routes fully built and styled with Tailwind
- All components implemented (static, no GSAP/Framer Motion calls)
- `generateStaticParams` for `/languages/[slug]`, `/articles/[slug]`, `/events/[id]/gallery`
- `QuizWidget` fully interactive (client-side, no animation yet)
- Member card CSS flip working
- Events tabs working
- Article search + filter working
- Photo gallery + lightbox working
- Site is deployable and fully browsable after this phase

### Phase 3 — Animations + Polish
- `SmoothScroll.tsx` (Lenis) wired up
- All GSAP ScrollTrigger animations (headings, stagger, stats, timeline, spotlight)
- All Framer Motion (page transitions, hero entrance, quiz, tabs, gallery)
- Three.js `ScriptParticles` hero scene
- All CSS micro-interactions
- README.md (how to add language, member, article, event, announcement)

---

## 9. Folder Structure

The project uses a `src/` directory layout. `app/`, `components/`, and `lib/` all live under `src/`. `data/` lives at the project root (it is content, not source code).

```
/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── languages/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── articles/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── members/page.tsx
│   │   ├── timeline/page.tsx
│   │   └── events/
│   │       ├── page.tsx
│   │       └── [id]/gallery/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── languages/
│   │   ├── members/
│   │   ├── articles/
│   │   ├── timeline/
│   │   ├── events/
│   │   └── ui/
│   └── lib/
│       ├── types.ts
│       └── data.ts
├── data/
│   ├── languages.json
│   ├── members.json
│   ├── articles.json
│   ├── timeline.json
│   ├── events.json
│   ├── announcements.json
│   └── gallery.json
└── public/
    ├── flc-logo-removebg.png
    └── images/
        ├── members/
        ├── events/
        └── articles/
```

---

## 10. Additional Requirements

- Fully responsive, mobile-first throughout
- Accessible: ARIA labels on interactive elements, keyboard navigation, focus rings in `#145a62`
- `ScriptParticles` must be dynamically imported with `{ ssr: false }`
- All image paths in JSON use `/images/...` paths (editors swap in real images)
- Social links (Instagram, LinkedIn, online store) use `#` placeholders — to be filled in
- `README.md` covers: add language, add member, publish article, add event + gallery, post announcement
