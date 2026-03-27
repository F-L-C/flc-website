# FLC Website — Feature Batch Design

**Date:** 2026-03-27
**Branch:** tan/web-struc
**Status:** Approved

## Overview

Four new features for the FLC MITAOE static Next.js site:

1. About page
2. Cursor alphabet trail (site-wide)
3. Script morphing hero text
4. Language recommendations (food, places, music, movies)

All features must match the existing theme (`--color-primary: #145a62`, Cormorant Garamond heading font, DM Sans body font, muted background `#f0f7f8`).

---

## 1. About Page

### Route
`/about` — added to `navLinks` in `Navbar.tsx` after "Home".

### Data
New file `data/about.json` with fields:
- `tagline` — one-line hero subtitle
- `whoWeAre` — paragraph text
- `stats` — array of `{ label, value }` (founded year, member count, languages count)
- `whatWeDo` — array of `{ icon, title, description }` (3 items)
- `goals` — array of strings (4–5 goals)

Content drafted from existing site data (`languages.json`, `members.json`).

### New accessor
`getAbout()` in `src/lib/data.ts` — same pattern as existing accessors.

### New type
`About` in `src/lib/types.ts`.

### Page structure (`src/app/about/page.tsx`)
Server Component. Sections rendered top-to-bottom:

1. **Hero** — `SectionHeading` with "About Us" title + tagline, `center` prop, muted background, full-width, `py-24`
2. **Who We Are** — 2-column grid (text left, stat block right). Stats rendered as large number + label pairs in primary colour.
3. **What We Do** — 3-card grid with icon, title, description. Cards use `bg-white border border-primary/20 rounded-xl` — same style as timeline cards.
4. **Our Languages** — horizontal flex-wrap of language chips (flag + name), each a `<Link>` to `/languages/[slug]`. Data from `getLanguages()`.
5. **Our Goals** — numbered list, numbers styled in primary colour, text in `text-dark/80`.
6. **Join Us CTA** — centred section with two `<Button>` components: "Explore Languages" (`/languages`) and "Meet Our Members" (`/members`).

### Metadata
`title: 'About — FLC MITAOE'`

---

## 2. Cursor Alphabet Trail

### Component
`src/components/layout/CursorTrail.tsx` — `'use client'`, added to `src/app/layout.tsx` inside `<body>` before `<Navbar />`.

### Character pool (~60 chars)
- **Japanese hiragana:** あいうえおかきくけこさしすせそなにぬねのは
- **Japanese katakana:** アイウエオカキクケコ
- **Devanagari (Hindi):** अआइईउऊकखगघचछजझ
- **Cyrillic (Russian):** АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЮЯабвгд
- **Latin accented (French/Italian/German/Spanish):** àáâãäåæçèéêëìíîïñòóôõöùúûüý

### Behaviour
- `mousemove` listener on `window`, throttled to fire at most once per **80ms** via a `lastSpawn` ref timestamp check
- On each spawn: create a `<span>`, set `position: fixed`, `left: e.clientX`, `top: e.clientY`, `pointerEvents: none`, `zIndex: 9999`
- Random character from pool, `font-family: var(--font-dm-sans)`, `font-size: 1rem`, `color: #145a62`, `transform: rotate(Ndeg)` where N is random ±15
- Apply CSS class `cursor-trail-char` which runs a keyframe: `opacity: 1 → 0` + `translateY(-8px)` over **800ms**
- After 800ms (`setTimeout`), remove the element from the DOM
- Keyframe defined in `globals.css`
- **Touch guard:** if `'ontouchstart' in window` on mount, return null — no listener attached
- Cleanup: `removeEventListener` in the `useEffect` return

---

## 3. Script Morphing Hero Text

### File modified
`src/components/home/HeroSection.tsx`

### Implementation
- Add `useState<number>(index)` and `useEffect` with `setInterval(5000)` to cycle through 8 entries (including English)
- Wrap the `<motion.h1>` in Framer Motion `<AnimatePresence mode="wait">`
- Each `motion.h1` gets `key={index}` so AnimatePresence triggers on change
- Exit animation: `opacity: 0`, `y: -10`, duration 0.4s
- Enter animation: `opacity: 1`, `y: 0`, duration 0.5s (existing `fadeUp` variant reused)
- `setInterval` cleaned up in `useEffect` return

### Translation pool

| Index | Language | Line 1 | Line 2 | Line 3 |
|-------|----------|--------|--------|--------|
| 0 | English | Foreign | Language | Club |
| 1 | Japanese | 外国語 | クラブ | — |
| 2 | Hindi | विदेशी भाषा | क्लब | — |
| 3 | French | Club de | Langues | Étrangères |
| 4 | Italian | Club di | Lingue | Straniere |
| 5 | German | Fremd | sprachen | Club |
| 6 | Russian | Клуб | иностранных | языков |
| 7 | Spanish | Club de | Idiomas | Extranjeros |

Font stays `font-heading` (Cormorant Garamond) for all entries. Non-Latin scripts fall back to system fonts gracefully. Subtitle and buttons are static and unaffected.

---

## 4. Language Recommendations

### Data schema
New `recommendations` field added to each language object in `data/languages.json`:

```json
"recommendations": {
  "food": [
    { "name": "string", "image": "https://images.unsplash.com/..." }
  ],
  "places": [
    { "name": "string", "image": "https://images.unsplash.com/..." }
  ],
  "music": [
    { "name": "string", "artist": "string", "image": "https://images.unsplash.com/..." }
  ],
  "movies": [
    { "name": "string", "year": 2000, "image": "https://images.unsplash.com/..." }
  ]
}
```

3 items per category, 12 Unsplash images per language. All 5 languages populated (Spanish, French, Japanese, German, Italian).

### New types (`src/lib/types.ts`)
```ts
interface RecommendationItem { name: string; image: string }
interface MusicItem extends RecommendationItem { artist: string }
interface MovieItem extends RecommendationItem { year: number }
interface Recommendations {
  food: RecommendationItem[]
  places: RecommendationItem[]
  music: MusicItem[]
  movies: MovieItem[]
}
```
`recommendations` field added to `Language` type.

### Component
`src/components/languages/RecommendationsSection.tsx` — `'use client'`

- Props: `recommendations: Recommendations`
- Local `useState<Tab>` where `Tab = 'food' | 'places' | 'music' | 'movies'`
- 4 pill tabs rendered as `<button>` with active state (`bg-primary text-white` vs `bg-muted text-text-dark`)
- Tab content wrapped in `<AnimatePresence mode="wait">` + `<motion.div key={tab}>` for fade transition (0.25s)
- Content: 3-column grid of cards — `next/image` with `fill` + `object-cover` in a `relative h-40` container, name (+ artist/year where applicable) below
- Images use `next/image` — Unsplash domains added to `next.config.ts` `images.remotePatterns`

### Placement
Added at the bottom of `src/app/languages/[slug]/page.tsx`, below the existing quiz section.

---

## Files Changed

| File | Change |
|------|--------|
| `data/about.json` | New — About page content |
| `data/languages.json` | Extend each language with `recommendations` |
| `src/lib/types.ts` | Add `About`, `Recommendations`, `MusicItem`, `MovieItem` types; extend `Language` |
| `src/lib/data.ts` | Add `getAbout()` accessor |
| `src/app/about/page.tsx` | New — About page (Server Component) |
| `src/components/layout/CursorTrail.tsx` | New — site-wide cursor trail |
| `src/app/layout.tsx` | Add `<CursorTrail />` |
| `src/app/globals.css` | Add `@keyframes cursor-trail` |
| `src/components/layout/Navbar.tsx` | Add `/about` to `navLinks` |
| `src/components/home/HeroSection.tsx` | Script morphing h1 with AnimatePresence |
| `src/components/languages/RecommendationsSection.tsx` | New — tabbed recommendations UI |
| `src/app/languages/[slug]/page.tsx` | Add `<RecommendationsSection />` |
| `next.config.ts` | Add Unsplash to `images.remotePatterns` |
