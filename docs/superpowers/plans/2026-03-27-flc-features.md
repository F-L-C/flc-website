# FLC Feature Batch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an About page, site-wide cursor alphabet trail, script-morphing hero heading, and language recommendation tabs (food/places/music/movies) to the FLC MITAOE static Next.js site.

**Architecture:** All data lives in JSON files under `data/`; typed accessors in `src/lib/data.ts` expose it to Server Components. Client-only features (cursor trail, hero morph, recommendation tabs) are `'use client'` components. No API routes, no database — fully static build.

**Tech Stack:** Next.js 16, React 19, Framer Motion, Tailwind CSS v4, TypeScript, Vitest, `next/image`

---

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `src/lib/types.ts` | Modify | Add `About`, `RecommendationItem`, `MusicItem`, `MovieItem`, `Recommendations`; extend `Language` |
| `src/lib/data.ts` | Modify | Add `getAbout()` accessor |
| `src/lib/data.test.ts` | Modify | Tests for `getAbout()` and `Language.recommendations` shape |
| `data/about.json` | Create | About page content |
| `data/languages.json` | Modify | Add `recommendations` to all 5 languages |
| `next.config.ts` | Modify | Add Unsplash to `images.remotePatterns` |
| `src/app/globals.css` | Modify | Add `@keyframes cursor-trail-fade` and `.cursor-trail-char` |
| `src/components/layout/CursorTrail.tsx` | Create | Site-wide cursor letter-spawning component |
| `src/app/layout.tsx` | Modify | Add `<CursorTrail />` |
| `src/components/home/HeroSection.tsx` | Modify | Script-morphing `h1` with AnimatePresence |
| `src/components/layout/Navbar.tsx` | Modify | Add `/about` to `navLinks` |
| `data/about.json` | Create | Content for about page |
| `src/app/about/page.tsx` | Create | About page (Server Component) |
| `src/components/languages/RecommendationsSection.tsx` | Create | Tabbed recommendations UI |
| `src/app/languages/[slug]/page.tsx` | Modify | Add `<RecommendationsSection />` at bottom |

---

## Task 1: Extend Types

**Files:**
- Modify: `src/lib/types.ts`

- [ ] **Step 1: Add new types and extend Language**

Open `src/lib/types.ts` and add the following block **after** the `QuizQuestion` interface and **before** the `Language` interface. Then add the `recommendations` field to `Language`:

```ts
export interface RecommendationItem {
  name: string
  image: string
}

export interface MusicItem extends RecommendationItem {
  artist: string
}

export interface MovieItem extends RecommendationItem {
  year: number
}

export interface Recommendations {
  food: RecommendationItem[]
  places: RecommendationItem[]
  music: MusicItem[]
  movies: MovieItem[]
}

export interface About {
  tagline: string
  whoWeAre: string
  stats: { label: string; value: string }[]
  whatWeDo: { icon: string; title: string; description: string }[]
  goals: string[]
}
```

In the `Language` interface add at the end:
```ts
  recommendations: Recommendations
```

Full updated `Language` interface:
```ts
export interface Language {
  id: string
  name: string
  slug: string
  nativeScript: string
  flag: string
  tagline: string
  about: string
  facts: string[]
  studyMaterial: StudyMaterial[]
  scholarships: Scholarship[]
  quizzes: QuizQuestion[]
  recommendations: Recommendations
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: no errors (data.ts will error until Task 2 — that's fine if you run this after Task 2).

---

## Task 2: About Data + Accessor + Tests

**Files:**
- Create: `data/about.json`
- Modify: `src/lib/data.ts`
- Modify: `src/lib/data.test.ts`

- [ ] **Step 1: Write failing tests**

Add to the bottom of `src/lib/data.test.ts`:

```ts
import { getAbout } from './data'

describe('getAbout', () => {
  it('returns an about object with required fields', () => {
    const about = getAbout()
    expect(about.tagline).toBeTruthy()
    expect(about.whoWeAre).toBeTruthy()
    expect(about.stats).toHaveLength(3)
    expect(about.whatWeDo).toHaveLength(3)
    expect(about.goals.length).toBeGreaterThanOrEqual(4)
  })
})
```

- [ ] **Step 2: Run to confirm it fails**

```bash
npx vitest run src/lib/data.test.ts
```

Expected: FAIL — `getAbout is not a function`

- [ ] **Step 3: Create `data/about.json`**

```json
{
  "tagline": "Celebrating language, culture, and the joy of communication.",
  "whoWeAre": "The Foreign Language Club (FLC) at MIT Academy of Engineering, Alandi, is a student-run community united by a shared passion for languages and cultures. Founded in 2019 with just 12 members, we have grown into a thriving multilingual community of over 80 students learning Spanish, French, Japanese, German, and Italian together.",
  "stats": [
    { "label": "Founded", "value": "2019" },
    { "label": "Members", "value": "80+" },
    { "label": "Languages", "value": "5" }
  ],
  "whatWeDo": [
    {
      "icon": "🎭",
      "title": "Events & Workshops",
      "description": "From cultural nights to language challenges, we host events that bring languages to life."
    },
    {
      "icon": "📚",
      "title": "Language Sessions",
      "description": "Regular peer-led sessions where members practise conversation, grammar, and pronunciation together."
    },
    {
      "icon": "🌍",
      "title": "Cultural Immersion",
      "description": "Film screenings, food tastings, and curated resources that connect you to the culture behind the language."
    }
  ],
  "goals": [
    "Make language learning accessible and enjoyable for every student at MITAOE.",
    "Build a multilingual community that celebrates cultural diversity.",
    "Connect members to global opportunities through scholarships and language certifications.",
    "Foster cross-cultural understanding and empathy through shared experiences.",
    "Create a platform where students can explore, learn, and teach languages peer-to-peer."
  ]
}
```

- [ ] **Step 4: Add accessor to `src/lib/data.ts`**

Add the import at the top of `src/lib/data.ts` (with the other imports):
```ts
import type { Language, Member, Article, Event, TimelineEntry, Gallery, Announcement, About } from './types'
import aboutRaw from '../../data/about.json'
```

Add the cast below the other casts:
```ts
const about = aboutRaw as About
```

Add the accessor function at the bottom of the file:
```ts
export function getAbout(): About {
  return about
}
```

- [ ] **Step 5: Run tests to confirm pass**

```bash
npx vitest run src/lib/data.test.ts
```

Expected: all tests PASS

- [ ] **Step 6: Commit**

```bash
git add data/about.json src/lib/types.ts src/lib/data.ts src/lib/data.test.ts
git commit -m "feat: add About type, data, and getAbout accessor"
```

---

## Task 3: Add Unsplash to `next.config.ts`

**Files:**
- Modify: `next.config.ts`

- [ ] **Step 1: Update next.config.ts**

Replace the entire file with:

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
}

export default nextConfig
```

- [ ] **Step 2: Commit**

```bash
git add next.config.ts
git commit -m "feat: allow Unsplash images via remotePatterns"
```

---

## Task 4: Language Recommendations Data

**Files:**
- Modify: `data/languages.json`

- [ ] **Step 1: Add `recommendations` to each language in `data/languages.json`**

Add the following `recommendations` field to each language object. Place it after the `quizzes` array.

**Spanish:**
```json
"recommendations": {
  "food": [
    { "name": "Tacos al Pastor", "image": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80" },
    { "name": "Paella Valenciana", "image": "https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=600&q=80" },
    { "name": "Churros con Chocolate", "image": "https://images.unsplash.com/photo-1617093727343-374698b1b08d?auto=format&fit=crop&w=600&q=80" }
  ],
  "places": [
    { "name": "Sagrada Família, Barcelona", "image": "https://images.unsplash.com/photo-1539037116277-eff8057d3775?auto=format&fit=crop&w=600&q=80" },
    { "name": "Alhambra, Granada", "image": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80" },
    { "name": "Plaza Mayor, Madrid", "image": "https://images.unsplash.com/photo-1543783207-ec64e4d95325?auto=format&fit=crop&w=600&q=80" }
  ],
  "music": [
    { "name": "Malamente", "artist": "Rosalía", "image": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" },
    { "name": "Hips Don't Lie", "artist": "Shakira", "image": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80" },
    { "name": "Despacito", "artist": "Luis Fonsi", "image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80" }
  ],
  "movies": [
    { "name": "Y Tu Mamá También", "year": 2001, "image": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80" },
    { "name": "Pan's Labyrinth", "year": 2006, "image": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80" },
    { "name": "Volver", "year": 2006, "image": "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=600&q=80" }
  ]
}
```

**French:**
```json
"recommendations": {
  "food": [
    { "name": "Croissant", "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
    { "name": "Crème Brûlée", "image": "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=600&q=80" },
    { "name": "Escargot", "image": "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80" }
  ],
  "places": [
    { "name": "Eiffel Tower, Paris", "image": "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80" },
    { "name": "Mont Saint-Michel", "image": "https://images.unsplash.com/photo-1570168778925-a7f5de4b0b40?auto=format&fit=crop&w=600&q=80" },
    { "name": "Palace of Versailles", "image": "https://images.unsplash.com/photo-1597040663342-45b6af3d91a5?auto=format&fit=crop&w=600&q=80" }
  ],
  "music": [
    { "name": "La Vie en Rose", "artist": "Édith Piaf", "image": "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=600&q=80" },
    { "name": "Get Lucky", "artist": "Daft Punk", "image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80" },
    { "name": "Papaoutai", "artist": "Stromae", "image": "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=600&q=80" }
  ],
  "movies": [
    { "name": "Amélie", "year": 2001, "image": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80" },
    { "name": "The Intouchables", "year": 2011, "image": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80" },
    { "name": "Breathless", "year": 1960, "image": "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=600&q=80" }
  ]
}
```

**Japanese:**
```json
"recommendations": {
  "food": [
    { "name": "Ramen", "image": "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80" },
    { "name": "Sushi", "image": "https://images.unsplash.com/photo-1617196034183-421b4040ed20?auto=format&fit=crop&w=600&q=80" },
    { "name": "Tempura", "image": "https://images.unsplash.com/photo-1559410545-0bdcd187e0a6?auto=format&fit=crop&w=600&q=80" }
  ],
  "places": [
    { "name": "Mount Fuji", "image": "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=600&q=80" },
    { "name": "Fushimi Inari Shrine, Kyoto", "image": "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=600&q=80" },
    { "name": "Shibuya Crossing, Tokyo", "image": "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=600&q=80" }
  ],
  "music": [
    { "name": "Lemon", "artist": "Kenshi Yonezu", "image": "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80" },
    { "name": "Idol", "artist": "YOASOBI", "image": "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&q=80" },
    { "name": "First Love", "artist": "Hikaru Utada", "image": "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=600&q=80" }
  ],
  "movies": [
    { "name": "Spirited Away", "year": 2001, "image": "https://images.unsplash.com/photo-1605106702734-205df224ecce?auto=format&fit=crop&w=600&q=80" },
    { "name": "Your Name", "year": 2016, "image": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80" },
    { "name": "Rashomon", "year": 1950, "image": "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=600&q=80" }
  ]
}
```

**German:**
```json
"recommendations": {
  "food": [
    { "name": "Bratwurst", "image": "https://images.unsplash.com/photo-1534482421-64566f976cfa?auto=format&fit=crop&w=600&q=80" },
    { "name": "Soft Pretzel", "image": "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80" },
    { "name": "Black Forest Cake", "image": "https://images.unsplash.com/photo-1578985545062-7b6f3a659f11?auto=format&fit=crop&w=600&q=80" }
  ],
  "places": [
    { "name": "Neuschwanstein Castle", "image": "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=600&q=80" },
    { "name": "Brandenburg Gate, Berlin", "image": "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=600&q=80" },
    { "name": "Cologne Cathedral", "image": "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=600&q=80" }
  ],
  "music": [
    { "name": "Du Hast", "artist": "Rammstein", "image": "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=600&q=80" },
    { "name": "Autobahn", "artist": "Kraftwerk", "image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80" },
    { "name": "Mensch", "artist": "Herbert Grönemeyer", "image": "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=600&q=80" }
  ],
  "movies": [
    { "name": "Das Boot", "year": 1981, "image": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80" },
    { "name": "Run Lola Run", "year": 1998, "image": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80" },
    { "name": "The Lives of Others", "year": 2006, "image": "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=600&q=80" }
  ]
}
```

**Italian:**
```json
"recommendations": {
  "food": [
    { "name": "Pizza Margherita", "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80" },
    { "name": "Pasta Carbonara", "image": "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=80" },
    { "name": "Tiramisu", "image": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=600&q=80" }
  ],
  "places": [
    { "name": "Colosseum, Rome", "image": "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80" },
    { "name": "Amalfi Coast", "image": "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?auto=format&fit=crop&w=600&q=80" },
    { "name": "Venice Grand Canal", "image": "https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=600&q=80" }
  ],
  "music": [
    { "name": "Con Te Partirò", "artist": "Andrea Bocelli", "image": "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=600&q=80" },
    { "name": "Volare", "artist": "Domenico Modugno", "image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80" },
    { "name": "L'Ombelico del Mondo", "artist": "Jovanotti", "image": "https://images.unsplash.com/photo-1501612780327-45045538702b?auto=format&fit=crop&w=600&q=80" }
  ],
  "movies": [
    { "name": "Cinema Paradiso", "year": 1988, "image": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=600&q=80" },
    { "name": "Life is Beautiful", "year": 1997, "image": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=600&q=80" },
    { "name": "The Great Beauty", "year": 2013, "image": "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?auto=format&fit=crop&w=600&q=80" }
  ]
}
```

- [ ] **Step 2: Add test for recommendations shape**

Add to `src/lib/data.test.ts` inside the existing `describe('getLanguages', ...)` block, as a new `it`:

```ts
  it('each language has recommendations with 4 categories of 3 items each', () => {
    getLanguages().forEach(lang => {
      expect(lang.recommendations.food).toHaveLength(3)
      expect(lang.recommendations.places).toHaveLength(3)
      expect(lang.recommendations.music).toHaveLength(3)
      expect(lang.recommendations.movies).toHaveLength(3)
      lang.recommendations.music.forEach(m => expect(m.artist).toBeTruthy())
      lang.recommendations.movies.forEach(m => expect(typeof m.year).toBe('number'))
    })
  })
```

- [ ] **Step 3: Run tests**

```bash
npx vitest run src/lib/data.test.ts
```

Expected: all PASS

- [ ] **Step 4: Commit**

```bash
git add data/languages.json src/lib/data.test.ts
git commit -m "feat: add recommendations data to all 5 languages"
```

---

## Task 5: Cursor Trail Keyframe in globals.css

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add keyframe and utility class**

At the bottom of `src/app/globals.css`, add:

```css
@keyframes cursor-trail-fade {
  0% {
    opacity: 1;
    transform: translateY(0) rotate(var(--trail-rotate));
  }
  100% {
    opacity: 0;
    transform: translateY(-8px) rotate(var(--trail-rotate));
  }
}

.cursor-trail-char {
  position: fixed;
  pointer-events: none;
  z-index: 9999;
  font-family: var(--font-dm-sans), sans-serif;
  font-size: 1rem;
  color: #145a62;
  user-select: none;
  animation: cursor-trail-fade 800ms ease-out forwards;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/app/globals.css
git commit -m "feat: add cursor-trail keyframe animation to globals.css"
```

---

## Task 6: CursorTrail Component

**Files:**
- Create: `src/components/layout/CursorTrail.tsx`

- [ ] **Step 1: Create the component**

```tsx
'use client'

import { useEffect } from 'react'

const CHARS = [
  // Japanese hiragana
  'あ','い','う','え','お','か','き','く','け','こ','さ','し','す','せ','そ','な','に','ぬ','ね','の','は',
  // Japanese katakana
  'ア','イ','ウ','エ','オ','カ','キ','ク','ケ','コ',
  // Devanagari (Hindi)
  'अ','आ','इ','ई','उ','ऊ','क','ख','ग','घ','च','छ','ज','झ',
  // Cyrillic (Russian)
  'А','Б','В','Г','Д','Е','Ж','З','И','К','Л','М','Н','О','П','Р','С','Т','У','Ф','Х','Ц','Ч','Ш','Щ',
  // Latin accented (French/Italian/German/Spanish)
  'à','á','â','ä','æ','ç','è','é','ê','ë','ì','í','î','ï','ñ','ò','ó','ô','ö','ù','ú','û','ü','ý',
]

export default function CursorTrail() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    if ('ontouchstart' in window) return

    let lastSpawn = 0

    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now()
      if (now - lastSpawn < 80) return
      lastSpawn = now

      const char = CHARS[Math.floor(Math.random() * CHARS.length)]
      const rotate = Math.floor(Math.random() * 31) - 15 // -15 to +15 deg

      const span = document.createElement('span')
      span.textContent = char
      span.className = 'cursor-trail-char'
      span.style.left = `${e.clientX}px`
      span.style.top = `${e.clientY}px`
      span.style.setProperty('--trail-rotate', `${rotate}deg`)

      document.body.appendChild(span)
      setTimeout(() => span.remove(), 800)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return null
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/CursorTrail.tsx
git commit -m "feat: add CursorTrail component with multi-script letter spawning"
```

---

## Task 7: Add CursorTrail to Root Layout

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Import and add CursorTrail**

Add import at the top of `src/app/layout.tsx` with the other layout imports:
```ts
import CursorTrail from '@/components/layout/CursorTrail'
```

Inside the `<body>` tag, add `<CursorTrail />` directly after `<SmoothScroll />`:
```tsx
<body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
  <SmoothScroll />
  <CursorTrail />
  <Navbar />
  <PageTransition>
    <main className="flex-1">{children}</main>
  </PageTransition>
  <Footer />
</body>
```

- [ ] **Step 2: Start dev server and verify trail appears**

```bash
npm run dev
```

Open `http://localhost:3000`. Move the mouse — letters from different scripts should appear and fade out after ~800ms. Verify on touch simulation: trail should not appear.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: add CursorTrail to root layout"
```

---

## Task 8: Script Morphing Hero Text

**Files:**
- Modify: `src/components/home/HeroSection.tsx`

- [ ] **Step 1: Update HeroSection.tsx**

Replace the entire file with:

```tsx
'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { motion, AnimatePresence } from 'framer-motion'
import Button from '@/components/ui/Button'

const ScriptParticles = dynamic(() => import('./ScriptParticles'), { ssr: false })

const SCRIPTS = [
  { key: 'en', lines: ['Foreign', 'Language', 'Club'] },
  { key: 'ja', lines: ['外国語', 'クラブ', ''] },
  { key: 'hi', lines: ['विदेशी भाषा', 'क्लब', ''] },
  { key: 'fr', lines: ['Club de', 'Langues', 'Étrangères'] },
  { key: 'it', lines: ['Club di', 'Lingue', 'Straniere'] },
  { key: 'de', lines: ['Fremd', 'sprachen', 'Club'] },
  { key: 'ru', lines: ['Клуб', 'иностранных', 'языков'] },
  { key: 'es', lines: ['Club de', 'Idiomas', 'Extranjeros'] },
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function HeroSection() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % SCRIPTS.length)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  const current = SCRIPTS[index]

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted">
      <ScriptParticles />
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4"
        >
          MIT Academy of Engineering, Alandi
        </motion.p>

        <AnimatePresence mode="wait">
          <motion.h1
            key={current.key}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-6xl md:text-8xl font-bold text-text-dark leading-tight"
          >
            {current.lines[0]}
            {current.lines[1] && <><br />{current.lines[1]}</>}
            {current.lines[2] && <><br />{current.lines[2]}</>}
          </motion.h1>
        </AnimatePresence>

        <motion.p
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 font-body text-xl text-text-dark/70"
        >
          Life Long Language Learning
        </motion.p>
        <motion.div
          variants={fadeUp}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4 justify-center"
        >
          <Button href="/languages">Explore Languages</Button>
          <Button href="/members" variant="outline">Meet the Club</Button>
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```

Open `http://localhost:3000`. Watch the heading — after 5 seconds it should crossfade to the next script. Subtitle and buttons stay static.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/HeroSection.tsx
git commit -m "feat: script morphing hero h1 cycles through 8 language translations"
```

---

## Task 9: Add /about to Navbar

**Files:**
- Modify: `src/components/layout/Navbar.tsx`

- [ ] **Step 1: Add about link**

In `src/components/layout/Navbar.tsx`, update the `navLinks` array to insert `/about` after `/`:

```ts
const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/languages', label: 'Languages' },
  { href: '/articles', label: 'Articles' },
  { href: '/members', label: 'Members' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/events', label: 'Events' },
]
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/Navbar.tsx
git commit -m "feat: add About link to navbar"
```

---

## Task 10: About Page

**Files:**
- Create: `src/app/about/page.tsx`

- [ ] **Step 1: Create the page**

```tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { getAbout, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'

export const metadata: Metadata = { title: 'About — FLC MITAOE' }

export default function AboutPage() {
  const about = getAbout()
  const languages = getLanguages()

  return (
    <div>
      {/* Hero */}
      <div className="bg-muted py-24 px-6 text-center">
        <SectionHeading
          title="About Us"
          subtitle={about.tagline}
          center
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 space-y-24">

        {/* Who We Are */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary font-body mb-4">Who We Are</p>
            <p className="font-body text-lg text-text-dark/70 leading-relaxed">{about.whoWeAre}</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {about.stats.map(stat => (
              <div key={stat.label} className="text-center bg-white border border-primary/20 rounded-xl p-6">
                <p className="font-heading text-4xl font-bold text-primary">{stat.value}</p>
                <p className="font-body text-sm text-text-dark/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Do */}
        <section>
          <SectionHeading title="What We Do" />
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {about.whatWeDo.map(item => (
              <div key={item.title} className="bg-white border border-primary/20 rounded-xl p-6 shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-xl font-semibold text-text-dark mb-2">{item.title}</h3>
                <p className="font-body text-text-dark/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Languages */}
        <section>
          <SectionHeading title="Our Languages" />
          <div className="flex flex-wrap gap-3 mt-8">
            {languages.map(lang => (
              <Link
                key={lang.id}
                href={`/languages/${lang.slug}`}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-primary/20 rounded-full font-body text-sm text-text-dark hover:border-primary hover:text-primary transition-colors"
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Our Goals */}
        <section>
          <SectionHeading title="Our Goals" />
          <ol className="mt-8 space-y-4">
            {about.goals.map((goal, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-heading text-2xl font-bold text-primary shrink-0 w-8">
                  {i + 1}.
                </span>
                <p className="font-body text-text-dark/80 text-lg leading-relaxed">{goal}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Join Us CTA */}
        <section className="text-center py-12 bg-muted rounded-2xl">
          <h2 className="font-heading text-4xl font-bold text-text-dark mb-4">Join the Club</h2>
          <p className="font-body text-text-dark/70 mb-8 max-w-md mx-auto">
            Dive into a new language, connect with fellow learners, and discover the world one word at a time.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/languages">Explore Languages</Button>
            <Button href="/members" variant="outline">Meet Our Members</Button>
          </div>
        </section>

      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```

Open `http://localhost:3000/about`. Verify all 6 sections render. Language chips link to `/languages/[slug]`. Both CTA buttons link correctly.

- [ ] **Step 3: Commit**

```bash
git add src/app/about/page.tsx
git commit -m "feat: add About page with full story layout"
```

---

## Task 11: RecommendationsSection Component

**Files:**
- Create: `src/components/languages/RecommendationsSection.tsx`

- [ ] **Step 1: Create the component**

```tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import type { Recommendations } from '@/lib/types'

type Tab = 'food' | 'places' | 'music' | 'movies'

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: 'food', label: 'Food', icon: '🍜' },
  { key: 'places', label: 'Places', icon: '📍' },
  { key: 'music', label: 'Music', icon: '🎵' },
  { key: 'movies', label: 'Movies', icon: '🎬' },
]

interface Props {
  recommendations: Recommendations
}

export default function RecommendationsSection({ recommendations }: Props) {
  const [active, setActive] = useState<Tab>('food')

  const items = recommendations[active]

  return (
    <div>
      {/* Tab pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium transition-colors ${
              active === tab.key
                ? 'bg-primary text-white'
                : 'bg-muted text-text-dark hover:bg-primary/10'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {items.map((item, i) => (
            <div key={i} className="bg-white border border-primary/20 rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-40">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-body font-semibold text-text-dark text-sm">{item.name}</p>
                {'artist' in item && (
                  <p className="font-body text-text-dark/60 text-xs mt-0.5">{(item as { artist: string }).artist}</p>
                )}
                {'year' in item && (
                  <p className="font-body text-text-dark/60 text-xs mt-0.5">{(item as { year: number }).year}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/languages/RecommendationsSection.tsx
git commit -m "feat: add RecommendationsSection tabbed component for language pages"
```

---

## Task 12: Add RecommendationsSection to Language Detail Page

**Files:**
- Modify: `src/app/languages/[slug]/page.tsx`

- [ ] **Step 1: Import and add component**

Add import to `src/app/languages/[slug]/page.tsx`:
```ts
import RecommendationsSection from '@/components/languages/RecommendationsSection'
```

Inside the `<div className="max-w-4xl mx-auto px-6 py-20 space-y-20">`, add after the Quiz section:

```tsx
{/* Recommendations */}
<section>
  <SectionHeading
    title="Discover More"
    subtitle={`Food, places, music & movies from the ${language.name}-speaking world`}
  />
  <RecommendationsSection recommendations={language.recommendations} />
</section>
```

- [ ] **Step 2: Verify in browser**

```bash
npm run dev
```

Open `http://localhost:3000/languages/spanish`. Scroll to the bottom — "Discover More" section should show 4 tab pills. Click each tab to verify content and animation. Verify images load from Unsplash. Check all 5 language pages.

- [ ] **Step 3: Run full build to catch any type errors**

```bash
npm run build
```

Expected: successful build, no TypeScript errors.

- [ ] **Step 4: Run tests**

```bash
npm test
```

Expected: all tests PASS.

- [ ] **Step 5: Final commit**

```bash
git add src/app/languages/[slug]/page.tsx
git commit -m "feat: add Discover More recommendations section to language detail pages"
```

---

## Self-Review

**Spec coverage:**
- ✅ About page — Task 10 (data: Task 2, types: Task 1, nav: Task 9)
- ✅ Cursor trail — Tasks 5, 6, 7
- ✅ Script morphing hero — Task 8
- ✅ Language recommendations — Tasks 1, 3, 4, 11, 12

**Placeholder scan:** No TBDs, TODOs, or vague steps. Every step has exact code.

**Type consistency:**
- `Recommendations` defined in Task 1, used in Task 11 (`Props`) and Task 3 (data shape)
- `MusicItem` / `MovieItem` referenced via `'artist' in item` / `'year' in item` narrowing in Task 11 — no cast needed for the check, cast only for accessing the property
- `getAbout()` defined in Task 2, used in Task 10
- `About` type defined in Task 1, used in Tasks 2 and 10
