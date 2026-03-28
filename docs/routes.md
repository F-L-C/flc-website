# Route Map

Every URL on the site, what renders there, and how the page is generated.

All pages are **fully static** — pre-rendered at build time from JSON data, no server or database at runtime.

---

## Site map

```
/
├── /about
├── /languages
│   ├── /languages/spanish
│   ├── /languages/french
│   ├── /languages/japanese
│   ├── /languages/german
│   └── /languages/italian
├── /articles
│   ├── /articles/[slug]   (one per article in data/articles.json)
│   └── …
├── /events
│   ├── /events/[id]/gallery   (only events that have a gallery)
│   └── …
├── /members
├── /classes
└── /timeline
```

---

## Route reference

### `/` — Home
**File:** `src/app/page.tsx`
**Generation:** Static (no params)

Sections in render order:
1. `AnnouncementTicker` — scrolling active announcements
2. `HeroSection` — multilingual rotating headline + particle background
3. `HighlightsGrid` — featured event, article, member
4. `LanguageSpotlight` — language carousel
5. `UpcomingEvents` — next events list
6. `LatestArticles` — three most recent articles
7. `LanguageQuiz` — personality quiz → language match
8. `ClassesTeaser` — three class previews
9. `StatsBar` — Founded · Members · Languages counters

---

### `/about` — About the club
**File:** `src/app/about/page.tsx`
**Generation:** Static
**Data:** `getAbout()`

Sections:
1. Hero — tagline
2. Who We Are — `whoWeAre` paragraph + `stats` row
3. What We Do — `whatWeDo` cards (Events, Language Sessions, Cultural Immersion)
4. Our Languages — language flag grid
5. Our Goals — `goals` list
6. Join Us CTA

---

### `/languages` — Languages overview
**File:** `src/app/languages/page.tsx`
**Generation:** Static
**Data:** `getLanguages()`, `getClasses()`, `getCountries()`

Sections:
1. `LanguageFamilyTree` — interactive SVG family tree
2. Language card grid — five `LanguageCard` components
3. `ClassesPreview` — full class schedule
4. `WorldLanguageMap` — D3 geo map coloured by language family
5. Quote section — Cormorant blockquote

---

### `/languages/[slug]` — Language detail
**File:** `src/app/languages/[slug]/page.tsx`
**Generation:** `generateStaticParams` → slugs from `getLanguages()`
**Slugs:** `spanish` · `french` · `japanese` · `german` · `italian`
**Data:** `getLanguageBySlug(slug)`

Sections:
1. Hero — flag, name, native script, tagline
2. About — description paragraph
3. `FactsCarousel` — 5 fun facts
4. Study Materials — `StudyMaterialCard` grid
5. Scholarships — `ScholarshipCard` grid
6. `QuizWidget` — 5-question knowledge quiz
7. `RecommendationsSection` — food, places, music, movies

---

### `/articles` — Article list
**File:** `src/app/articles/page.tsx`
**Generation:** Static
**Data:** `getArticles()`

Sections:
1. `SectionHeading`
2. `SearchFilter` (client) — live search + language filter → `ArticleCard` grid

---

### `/articles/[slug]` — Article detail
**File:** `src/app/articles/[slug]/page.tsx`
**Generation:** `generateStaticParams` → slugs from `getArticles()`
**Data:** `getArticleBySlug(slug)`, `getMemberById(authorId)`, `getArticlesByLanguage(language)`

Sections:
1. `ReadingProgress` — scroll progress bar (fixed, client)
2. Cover image
3. Title, author, date, language badge
4. Markdown body via `react-markdown`
5. Tag list
6. Author card — member photo, role, bio
7. Related articles (same language)

---

### `/events` — Events list
**File:** `src/app/events/page.tsx`
**Generation:** Static
**Data:** `getUpcomingEvents()`, `getPastEvents()`

Sections:
1. `SectionHeading`
2. `EventsTabs` (client) — Upcoming / Past tabs with `EventCard` grids

---

### `/events/[id]/gallery` — Event photo gallery
**File:** `src/app/events/[id]/gallery/page.tsx`
**Generation:** `generateStaticParams` → event IDs that have a gallery in `data/gallery.json`
**Data:** `getEventById(id)`, `getGalleryByEventId(id)`

Sections:
1. Back link → `/events`
2. `SectionHeading` — gallery title and date
3. `GalleryGrid` (client) — image grid with `Lightbox` modal on click

---

### `/members` — Member profiles
**File:** `src/app/members/page.tsx`
**Generation:** Static
**Data:** `getMembers()`

Sections:
1. `MembersBanner` — page header
2. `SectionHeading`
3. `MembersFilter` (client) — language filter + `MemberCard` 3D-flip grid

---

### `/classes` — Class schedule
**File:** `src/app/classes/page.tsx`
**Generation:** Static
**Data:** `getClasses()`

Sections:
1. `SectionHeading`
2. `ClassCard` grid — one per language with sessions and sign-up link

---

### `/timeline` — Club history
**File:** `src/app/timeline/page.tsx`
**Generation:** Static
**Data:** `getTimeline()`

Sections:
1. `SectionHeading`
2. `TimelineList` — vertical list of `TimelineEntry` components, GSAP reveal on scroll

---

## Layout (all routes)

**File:** `src/app/layout.tsx`

Wraps every page with:
- Google Fonts (Cormorant Garamond · DM Sans)
- `SmoothScroll` — Lenis smooth scroll
- `CursorTrail` — custom cursor effect
- `EasterEggs` — Konami code + "meeting" trigger
- `NightGhost` — midnight ambient animation
- `WitchFly` — 5 pm ambient animation
- `Navbar` — sticky top navigation
- `PageTransition` — route change animation
- `Footer`
- `LinguaMascot` — floating mascot widget (desktop only)

---

## Static asset paths

| Path | Contents |
|------|----------|
| `/public/lingua.png` | Lingua mascot image |
| `/public/sample-image.png` | Placeholder for all JSON image fields |
| `/public/flc-logo-removebg.png` | Club logo |
| `/public/parth-sticker.png` | Easter egg sticker |
| `/public/favicon-*.png` | Favicons |
| `/public/apple-touch-icon.png` | Apple touch icon |
| `/public/site.webmanifest` | PWA manifest |
