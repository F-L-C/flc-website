# FLC Website Phase 3 — Animations & Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add all animations (Lenis, GSAP, Framer Motion, Three.js) and CSS micro-interactions to the fully-built Phase 2 site, then write the README.

**Architecture:** Each animation library has a dedicated lane with no overlap. Lenis handles smooth scroll globally; GSAP+ScrollTrigger drives scroll-driven reveals; Framer Motion handles route transitions and discrete UI states; Three.js is isolated to the hero particle canvas via dynamic import.

**Tech Stack:** Lenis, GSAP + ScrollTrigger, Framer Motion, Three.js (@types/three), CSS custom properties for micro-interactions.

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `src/components/layout/SmoothScroll.tsx` | Modify | Initialize Lenis, sync to GSAP ScrollTrigger |
| `src/components/layout/PageTransition.tsx` | Modify | Framer Motion teal curtain wipe on route change |
| `src/app/layout.tsx` | Modify | Wrap with AnimatePresence for page transitions |
| `src/app/globals.css` | Modify | All CSS micro-interaction rules |
| `src/components/ui/SectionHeading.tsx` | Modify | GSAP clip-path reveal on scroll |
| `src/components/ui/CountUp.tsx` | Modify | GSAP number counter on scroll |
| `src/components/home/HeroSection.tsx` | Modify | Framer Motion staggered fade-up on mount |
| `src/components/home/HighlightsGrid.tsx` | Modify | GSAP stagger reveal cards |
| `src/components/home/LanguageSpotlight.tsx` | Modify | GSAP horizontal auto-rotating carousel |
| `src/components/home/StatsBar.tsx` | Modify | Trigger CountUp via ScrollTrigger |
| `src/components/home/ScriptParticles.tsx` | Create | Three.js particle canvas (dynamic, ssr:false) |
| `src/components/home/HeroSection.tsx` | Modify | Dynamic import ScriptParticles |
| `src/components/articles/ReadingProgress.tsx` | Modify | GSAP ScrollTrigger scrub |
| `src/components/timeline/TimelineEntry.tsx` | Modify | GSAP alternating left/right animate-in |
| `src/components/events/EventsTabs.tsx` | Modify | Framer Motion tab content crossfade |
| `src/components/events/GalleryGrid.tsx` | Modify | Framer Motion layout animations |
| `src/components/languages/QuizWidget.tsx` | Modify | Framer Motion answer state scale + color |
| `src/components/members/MemberCard.tsx` | Modify | Framer Motion back-face fade after CSS flip |
| `README.md` | Create | Content editor guide |

---

## Task 16: Lenis Smooth Scroll + GSAP Sync

**Files:**
- Modify: `src/components/layout/SmoothScroll.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Wire Lenis in SmoothScroll.tsx**

Replace the placeholder with the real Lenis implementation:

```tsx
'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis()

    lenis.on('scroll', ScrollTrigger.update)

    // Store reference so the same function can be removed from the ticker
    const rafFn = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(rafFn)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(rafFn)
    }
  }, [])

  return null
}
```

- [ ] **Step 2: Update layout.tsx — change SmoothScroll from wrapper to self-closing**

Phase 1 created `SmoothScroll` with a `children` prop that wrapped `{children}`. The new implementation returns `null` and has no children prop. Open `src/app/layout.tsx` and update the body to use `<SmoothScroll />` as a self-closing sibling, not a wrapper:

```tsx
// Before (Phase 1 pattern — remove this):
<SmoothScroll>
  <Navbar />
  {children}
  <Footer />
</SmoothScroll>

// After (Phase 3 pattern — use this):
<SmoothScroll />
<Navbar />
{children}
<Footer />
```

If Phase 1 already used the self-closing form, no change is needed.

- [ ] **Step 3: Start dev server and verify smooth scroll**

```bash
npm run dev
```

Navigate to `http://localhost:3000` — scrolling should feel buttery/momentum-based. No console errors.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/SmoothScroll.tsx src/app/layout.tsx
git commit -m "feat: initialize Lenis smooth scroll synced to GSAP ticker"
```

---

## Task 17: CSS Micro-interactions

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add all micro-interaction rules to globals.css**

Append these rules after the `@theme {}` block (do not replace existing styles):

```css
/* ── Nav link hover underline ── */
.nav-link {
  position: relative;
  text-decoration: none;
}
.nav-link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width 0.25s ease;
}
.nav-link:hover::after,
.nav-link[data-active='true']::after {
  width: 100%;
}

/* ── Button clip-path fill from bottom ── */
.btn-clip {
  position: relative;
  overflow: hidden;
  z-index: 0;
}
.btn-clip::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--color-accent);
  clip-path: inset(100% 0 0 0);
  transition: clip-path 0.3s ease;
  z-index: -1;
}
.btn-clip:hover::before {
  clip-path: inset(0 0 0 0);
}

/* ── Language card hover ── */
.language-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.language-card:hover {
  transform: scale(1.03);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--color-primary) 20%, transparent);
}

/* ── Article card cover zoom ── */
.article-cover {
  overflow: hidden;
}
.article-cover img {
  transition: transform 0.4s ease;
}
.article-cover:hover img {
  transform: scale(1.05);
}

/* ── Announcement ticker pause on hover ── */
.ticker-track {
  animation: ticker-scroll 30s linear infinite;
}
.ticker-track:hover {
  animation-play-state: paused;
}

@keyframes ticker-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

/* ── Member card 3D flip ── */
.member-card-inner {
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
.member-card:hover .member-card-inner {
  transform: rotateY(180deg);
}
.member-card-front,
.member-card-back {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.member-card-back {
  transform: rotateY(180deg);
}
```

- [ ] **Step 2: Apply classes in Navbar.tsx**

Open `src/components/layout/Navbar.tsx`. Add `nav-link` class to each `<Link>` in the nav. Add `data-active` attribute using `usePathname()`.

- [ ] **Step 3: Apply classes in Button.tsx**

Open `src/components/ui/Button.tsx`. Add `btn-clip` class to the primary variant button element.

- [ ] **Step 4: Apply classes in LanguageCard.tsx**

Open `src/components/languages/LanguageCard.tsx`. Add `language-card` class to the card wrapper.

- [ ] **Step 5: Apply classes in ArticleCard.tsx**

Open `src/components/articles/ArticleCard.tsx`. Add `article-cover` class to the image container.

- [ ] **Step 6: Apply classes in AnnouncementTicker.tsx and remove old keyframe**

Open `src/components/home/AnnouncementTicker.tsx`. Replace any inline animation style with the `ticker-track` class.

Then open `src/app/globals.css` and remove the old Phase 2 `@keyframes ticker` block if present — it conflicts with the new `@keyframes ticker-scroll`. Search for `@keyframes ticker {` (not `ticker-scroll`) and delete it along with any `animate-[ticker_...]` Tailwind JIT class references in the ticker component.

- [ ] **Step 7: Apply classes in MemberCard.tsx**

Open `src/components/members/MemberCard.tsx`. Ensure the structure is:
```tsx
<div className="member-card" style={{ perspective: '1000px' }}>
  <div className="member-card-inner relative w-full h-full">
    <div className="member-card-front absolute inset-0">...</div>
    <div className="member-card-back absolute inset-0">...</div>
  </div>
</div>
```

- [ ] **Step 8: Verify all micro-interactions in browser**

Check: nav underline on hover, button fill, language card scale, article image zoom, ticker pause on hover, member card flip.

- [ ] **Step 9: Commit**

```bash
git add src/app/globals.css src/components/layout/Navbar.tsx src/components/ui/Button.tsx \
  src/components/languages/LanguageCard.tsx src/components/articles/ArticleCard.tsx \
  src/components/home/AnnouncementTicker.tsx src/components/members/MemberCard.tsx
git commit -m "feat: add all CSS micro-interactions (nav, buttons, cards, ticker, flip)"
```

---

## Task 18: GSAP SectionHeading Reveal

**Files:**
- Modify: `src/components/ui/SectionHeading.tsx`

- [ ] **Step 1: Add clip-path reveal animation**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  title: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ title, subtitle, center = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const heading = el.querySelector('h2')
    const sub = el.querySelector('p')

    gsap.set([heading, sub].filter(Boolean), {
      clipPath: 'inset(0 0 100% 0)',
      opacity: 0,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
    })

    tl.to(heading, {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration: 0.7,
      ease: 'power3.out',
    })

    if (sub) {
      tl.to(sub, {
        clipPath: 'inset(0 0 0% 0)',
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out',
      }, '-=0.3')
    }

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div ref={ref} className={center ? 'text-center' : ''}>
      <h2 className="font-heading text-3xl md:text-4xl font-semibold text-[#0f1f21]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-[#0f1f21]/70 font-body">
          {subtitle}
        </p>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Update all call sites — rename `centered` prop to `center`**

The Phase 2 `SectionHeading` used a `centered` boolean prop. The new implementation uses `center`. Find every usage and rename:

```bash
# Find all call sites
grep -r "centered" src/app/ src/components/
```

For each file that uses `<SectionHeading ... centered ...>`, change `centered` to `center`. Common locations:
- `src/app/languages/page.tsx`
- `src/app/members/page.tsx`
- `src/app/timeline/page.tsx`
- Any other page using `<SectionHeading centered />`

Also remove the `className` prop from `SectionHeading` call sites if present — the new implementation does not accept it.

- [ ] **Step 3: Verify in browser**

Scroll past a section heading — it should reveal from bottom via clip-path. Check all pages that use `<SectionHeading>`.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/SectionHeading.tsx src/app/
git commit -m "feat: GSAP clip-path scroll reveal for SectionHeading, update centered→center prop"
```

---

## Task 19: GSAP Card Stagger (HighlightsGrid)

**Files:**
- Modify: `src/components/home/HighlightsGrid.tsx`

- [ ] **Step 1: Add stagger reveal**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// ... existing imports

gsap.registerPlugin(ScrollTrigger)

export default function HighlightsGrid({ ... }: Props) {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const grid = gridRef.current
    if (!grid) return

    const cards = grid.querySelectorAll('[data-card]')

    gsap.set(cards, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: grid,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  // Add data-card attribute to each bento cell in the JSX
  return (
    <div ref={gridRef} className="grid ...">
      <div data-card ...>...</div>
      {/* etc */}
    </div>
  )
}
```

Add `data-card` attribute to every bento cell in the grid JSX.

- [ ] **Step 2: Verify stagger in browser**

Scroll to the highlights grid — cards should stagger in with opacity + slide-up.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/HighlightsGrid.tsx
git commit -m "feat: GSAP stagger reveal for HighlightsGrid bento cards"
```

---

## Task 20: GSAP CountUp (StatsBar)

**Files:**
- Modify: `src/components/ui/CountUp.tsx`
- Modify: `src/components/home/StatsBar.tsx`

- [ ] **Step 1: Implement CountUp with GSAP**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  end: number
  suffix?: string
  duration?: number
}

export default function CountUp({ end, suffix = '', duration = 2 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    el.textContent = '0' + suffix

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true

        gsap.to({ val: 0 }, {
          val: end,
          duration,
          ease: 'power1.inOut',
          onUpdate() {
            el.textContent = Math.round((this as gsap.TweenVars).targets()[0].val) + suffix
          },
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [end, suffix, duration])

  return <span ref={ref}>0{suffix}</span>
}
```

- [ ] **Step 2: Update StatsBar.tsx — rename `target` to `end`, move `label` out of CountUp**

The Phase 2 `CountUp` had props `{ target, suffix, label }`. The new interface uses `{ end, suffix, duration }` — `target` is renamed to `end` and `label` is no longer a CountUp prop (it belongs in StatsBar's own JSX). Update `StatsBar.tsx`:

```tsx
// src/components/home/StatsBar.tsx
'use client'
import CountUp from '@/components/ui/CountUp'

const stats = [
  { end: 5, suffix: '', label: 'Languages' },
  { end: 8, suffix: '+', label: 'Members' },
  { end: 5, suffix: '', label: 'Articles' },
  { end: 6, suffix: '+', label: 'Events Held' },
]

export default function StatsBar() {
  return (
    <section className="py-16 border-y border-muted">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(stat => (
          <div key={stat.label} className="text-center">
            <div className="font-heading text-5xl md:text-6xl font-bold text-primary">
              <CountUp end={stat.end} suffix={stat.suffix} />
            </div>
            <p className="mt-2 font-body text-sm uppercase tracking-widest text-text-dark/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Verify CountUp fires once on scroll**

Navigate to homepage, scroll to stats bar — numbers should count up from 0.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/CountUp.tsx src/components/home/StatsBar.tsx
git commit -m "feat: GSAP CountUp animation triggered by ScrollTrigger"
```

---

## Task 21: GSAP LanguageSpotlight Carousel

**Files:**
- Modify: `src/components/home/LanguageSpotlight.tsx`

- [ ] **Step 1: Implement GSAP auto-rotating carousel**

The carousel cycles through all 5 languages with a horizontal slide. Key implementation:

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { Language } from '@/lib/types'

interface Props {
  languages: Language[]
}

export default function LanguageSpotlight({ languages }: Props) {
  const [current, setCurrent] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const target = index * -100
    gsap.to(track, {
      xPercent: target,
      duration: 0.6,
      ease: 'power2.inOut',
    })
    setCurrent(index)
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrent(prev => {
        const next = (prev + 1) % languages.length
        goTo(next)
        return next
      })
    }, 4000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [languages.length])

  return (
    <section className="overflow-hidden">
      <div
        ref={trackRef}
        className="flex"
        style={{ width: `${languages.length * 100}%` }}
      >
        {languages.map((lang) => (
          <div
            key={lang.id}
            className="flex-shrink-0"
            style={{ width: `${100 / languages.length}%` }}
          >
            {/* Language spotlight content: flag, name, tagline, about */}
            <div className="p-8 md:p-16">
              <div className="text-6xl mb-4">{lang.flag}</div>
              <p className="text-sm uppercase tracking-widest text-[#145a62] font-body mb-2">
                Language of the Month
              </p>
              <h2 className="font-heading text-4xl md:text-5xl font-semibold text-[#0f1f21] mb-2">
                {lang.name}
              </h2>
              <p className="text-[#0f1f21]/60 font-body text-lg mb-4">{lang.nativeScript}</p>
              <p className="font-body text-[#0f1f21]/80 max-w-xl">{lang.tagline}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Dot navigation */}
      <div className="flex gap-2 justify-center mt-6">
        {languages.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === current ? 'bg-[#145a62]' : 'bg-[#145a62]/30'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify carousel auto-advances every 4 seconds**

Watch the homepage spotlight section — language should change every 4s. Clicking dots should jump directly.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/LanguageSpotlight.tsx
git commit -m "feat: GSAP horizontal auto-rotating LanguageSpotlight carousel"
```

---

## Task 22: GSAP Timeline Animate-In

**Files:**
- Modify: `src/components/timeline/TimelineEntry.tsx`

- [ ] **Step 1: Add alternating left/right GSAP animate-in**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { TimelineEntry as TEntry } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  entry: TEntry
  index: number
}

export default function TimelineEntry({ entry, index }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isLeft = index % 2 === 0

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.set(el, {
      opacity: 0,
      x: isLeft ? -60 : 60,
    })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [isLeft])

  return (
    <div
      ref={ref}
      className={`flex ${isLeft ? 'flex-row' : 'flex-row-reverse'} items-start gap-8 mb-12`}
    >
      <div className="flex-1">
        <div className="bg-white border border-[#145a62]/20 rounded-xl p-6 shadow-sm">
          <span className="text-xs uppercase tracking-widest text-[#145a62] font-body">
            {entry.month} {entry.year}
          </span>
          <h3 className="font-heading text-xl font-semibold text-[#0f1f21] mt-1 mb-2">
            {entry.title}
          </h3>
          <p className="font-body text-[#0f1f21]/70 text-sm">{entry.description}</p>
        </div>
      </div>

      {/* Center dot */}
      <div className="relative flex flex-col items-center mt-2">
        <div className="w-4 h-4 rounded-full bg-[#145a62] ring-4 ring-[#145a62]/20 z-10" />
      </div>

      <div className="flex-1" />
    </div>
  )
}
```

- [ ] **Step 2: Verify alternating animation**

Visit `/timeline` — even entries should slide in from left, odd entries from right.

- [ ] **Step 3: Commit**

```bash
git add src/components/timeline/TimelineEntry.tsx
git commit -m "feat: GSAP alternating left/right animate-in for TimelineEntry"
```

---

## Task 23: GSAP ReadingProgress Scrub

**Files:**
- Modify: `src/components/articles/ReadingProgress.tsx`

- [ ] **Step 1: Implement ScrollTrigger scrub**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return

    gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })

    ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(bar, { scaleX: self.progress })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-[#145a62]/10">
      <div ref={barRef} className="h-full bg-[#145a62] origin-left" />
    </div>
  )
}
```

- [ ] **Step 2: Verify on an article page**

Visit `/articles/[slug]` — a teal bar at the top should fill as you scroll through the article.

- [ ] **Step 3: Commit**

```bash
git add src/components/articles/ReadingProgress.tsx
git commit -m "feat: GSAP ScrollTrigger scrub for article reading progress bar"
```

---

## Task 24: Framer Motion Page Transitions

**Files:**
- Modify: `src/components/layout/PageTransition.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Implement teal curtain wipe in PageTransition.tsx**

```tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'

const variants = {
  initial: { scaleY: 1 },
  animate: { scaleY: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
  exit:    { scaleY: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div key={pathname + '-content'}>
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          key={pathname + '-curtain'}
          className="fixed inset-0 z-[9999] bg-[#145a62] origin-top pointer-events-none"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          exit={{ scaleY: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
    </>
  )
}
```

- [ ] **Step 2: Wrap app in PageTransition in layout.tsx**

In `src/app/layout.tsx`, ensure `<PageTransition>` wraps `{children}` inside the body:

```tsx
<body>
  <SmoothScroll />
  <Navbar />
  <PageTransition>
    {children}
  </PageTransition>
  <Footer />
</body>
```

- [ ] **Step 3: Verify route transition**

Click a nav link — a teal curtain should wipe down, then retract to reveal the new page.

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/PageTransition.tsx src/app/layout.tsx
git commit -m "feat: Framer Motion teal curtain page transition on route change"
```

---

## Task 25: Framer Motion Hero Entrance

**Files:**
- Modify: `src/components/home/HeroSection.tsx`

- [ ] **Step 1: Add staggered fade-up on mount**

Wrap each hero text element in a `motion.div` with staggered delays:

```tsx
import { motion } from 'framer-motion'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

// Inside the hero JSX:
<motion.p
  variants={fadeUp}
  initial="initial"
  animate="animate"
  transition={{ duration: 0.6, delay: 0.1 }}
  className="text-sm uppercase tracking-widest text-[#145a62]"
>
  Foreign Language Club · MITAOE
</motion.p>

<motion.h1
  variants={fadeUp}
  initial="initial"
  animate="animate"
  transition={{ duration: 0.7, delay: 0.2 }}
  className="font-heading text-5xl md:text-7xl font-semibold text-[#0f1f21]"
>
  Life Long Language Learning
</motion.h1>

<motion.p
  variants={fadeUp}
  initial="initial"
  animate="animate"
  transition={{ duration: 0.6, delay: 0.35 }}
  className="font-body text-[#0f1f21]/70 text-lg max-w-lg"
>
  Discover languages, cultures, and connections at MIT Academy of Engineering, Alandi.
</motion.p>

<motion.div
  variants={fadeUp}
  initial="initial"
  animate="animate"
  transition={{ duration: 0.6, delay: 0.5 }}
  className="flex gap-4"
>
  {/* CTA buttons */}
</motion.div>
```

- [ ] **Step 2: Verify hero entrance on page load**

Reload the homepage — hero text should fade up in staggered sequence.

- [ ] **Step 3: Commit**

```bash
git add src/components/home/HeroSection.tsx
git commit -m "feat: Framer Motion staggered fade-up on hero section mount"
```

---

## Task 26: Framer Motion EventsTabs Crossfade

**Files:**
- Modify: `src/components/events/EventsTabs.tsx`

- [ ] **Step 1: Add AnimatePresence content crossfade**

```tsx
import { motion, AnimatePresence } from 'framer-motion'

// Wrap tab content:
<AnimatePresence mode="wait">
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
  >
    {activeTab === 'upcoming' ? (
      <div className="grid ...">
        {upcomingEvents.map(e => <EventCard key={e.id} event={e} />)}
      </div>
    ) : (
      <div className="grid ...">
        {pastEvents.map(e => <EventCard key={e.id} event={e} />)}
      </div>
    )}
  </motion.div>
</AnimatePresence>
```

- [ ] **Step 2: Verify tab crossfade**

Visit `/events` and switch between Upcoming and Past tabs — content should crossfade smoothly.

- [ ] **Step 3: Commit**

```bash
git add src/components/events/EventsTabs.tsx
git commit -m "feat: Framer Motion crossfade for EventsTabs content"
```

---

## Task 27: Framer Motion QuizWidget Answer States

**Files:**
- Modify: `src/components/languages/QuizWidget.tsx`

- [ ] **Step 1: Add scale + color feedback animations**

```tsx
import { motion, AnimatePresence } from 'framer-motion'

// For each answer option button, wrap in motion.button:
<motion.button
  key={option}
  onClick={() => handleAnswer(option)}
  disabled={selected !== null}
  whileTap={{ scale: 0.97 }}
  animate={
    selected === null
      ? {}
      : option === question.answer
      ? { scale: [1, 1.04, 1], backgroundColor: '#dcfce7' } // correct = green tint
      : option === selected
      ? { scale: [1, 0.97, 1], backgroundColor: '#fee2e2' } // wrong = red tint
      : {}
  }
  transition={{ duration: 0.3 }}
  className={`w-full text-left px-4 py-3 rounded-lg border font-body text-sm
    ${selected === null
      ? 'border-[#145a62]/30 hover:border-[#145a62] hover:bg-[#f0f7f8]'
      : option === question.answer
      ? 'border-green-400 bg-green-50 text-green-800'
      : option === selected
      ? 'border-red-400 bg-red-50 text-red-800'
      : 'border-[#145a62]/10 opacity-50'
    }`}
>
  {option}
</motion.button>
```

- [ ] **Step 2: Add result message with AnimatePresence**

After the answer buttons, show a result line:

```tsx
<AnimatePresence>
  {selected && (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className={`mt-3 text-sm font-body font-medium ${
        selected === question.answer ? 'text-green-700' : 'text-red-700'
      }`}
    >
      {selected === question.answer ? '✓ Correct!' : `✗ The answer is: ${question.answer}`}
    </motion.p>
  )}
</AnimatePresence>
```

- [ ] **Step 3: Verify quiz feedback**

Visit a language page and answer a quiz question — correct answer should pulse green, wrong answer should flash red.

- [ ] **Step 4: Commit**

```bash
git add src/components/languages/QuizWidget.tsx
git commit -m "feat: Framer Motion scale + color feedback for QuizWidget answers"
```

---

## Task 28: Framer Motion GalleryGrid Layout Animations

**Files:**
- Modify: `src/components/events/GalleryGrid.tsx`

- [ ] **Step 1: Add layout animations**

```tsx
import { motion, LayoutGroup } from 'framer-motion'

// Wrap the grid in LayoutGroup and each image in motion.div:
<LayoutGroup>
  <div className="columns-2 md:columns-3 gap-3">
    {images.map((img, i) => (
      <motion.div
        key={img.src}
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: i * 0.05 }}
        className="break-inside-avoid mb-3"
      >
        <img
          src={img.src}
          alt={img.caption}
          className="w-full rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => setLightboxIndex(i)}
        />
      </motion.div>
    ))}
  </div>
</LayoutGroup>
```

- [ ] **Step 2: Verify gallery animations**

Visit `/events/[id]/gallery` — images should fade in with a stagger and the grid should animate smoothly.

- [ ] **Step 3: Commit**

```bash
git add src/components/events/GalleryGrid.tsx
git commit -m "feat: Framer Motion layout animations for GalleryGrid"
```

---

## Task 29: Three.js ScriptParticles Hero

**Files:**
- Create: `src/components/home/ScriptParticles.tsx`
- Modify: `src/components/home/HeroSection.tsx`

- [ ] **Step 1: Create ScriptParticles.tsx**

```tsx
'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// Unicode glyphs from each club language
const GLYPHS = [
  // Japanese
  '語', '学', '習',
  // Spanish
  'á', 'é', 'ñ',
  // French
  'è', 'â', 'ç',
  // German
  'ü', 'ö', 'ä',
  // Italian
  'à', 'è', 'ì',
]

function makeGlyphTexture(glyph: string): THREE.CanvasTexture {
  const size = 128
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, size, size)
  ctx.fillStyle = '#145a62'
  ctx.font = `bold ${size * 0.6}px serif`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(glyph, size / 2, size / 2)
  return new THREE.CanvasTexture(canvas)
}

export default function ScriptParticles() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    // WebGL support check
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) return // fall through to CSS gradient fallback

    const W = mount.clientWidth
    const H = mount.clientHeight

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Create particles
    const COUNT = GLYPHS.length * 3
    const particles: { mesh: THREE.Mesh; vx: number; vy: number; vz: number; rotSpeed: number }[] = []

    GLYPHS.forEach((glyph, i) => {
      const texture = makeGlyphTexture(glyph)
      for (let k = 0; k < 3; k++) {
        const mat = new THREE.MeshBasicMaterial({
          map: texture,
          transparent: true,
          opacity: 0.15 + Math.random() * 0.1,
          depthWrite: false,
        })
        const geo = new THREE.PlaneGeometry(0.4, 0.4)
        const mesh = new THREE.Mesh(geo, mat)
        mesh.position.set(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
        )
        scene.add(mesh)
        particles.push({
          mesh,
          vx: (Math.random() - 0.5) * 0.002,
          vy: (Math.random() - 0.5) * 0.002,
          vz: 0,
          rotSpeed: (Math.random() - 0.5) * 0.005,
        })
      }
    })

    // Mouse parallax
    const mouse = { x: 0, y: 0 }
    const onMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouseMove)

    // Animation loop
    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)

      particles.forEach(p => {
        p.mesh.position.x += p.vx + mouse.x * 0.003
        p.mesh.position.y += p.vy + mouse.y * 0.003
        p.mesh.rotation.y += p.rotSpeed

        // Wrap around
        if (p.mesh.position.x > 5.5) p.mesh.position.x = -5.5
        if (p.mesh.position.x < -5.5) p.mesh.position.x = 5.5
        if (p.mesh.position.y > 4.5) p.mesh.position.y = -4.5
        if (p.mesh.position.y < -4.5) p.mesh.position.y = 4.5
      })

      renderer.render(scene, camera)
    }
    animate()

    // Resize
    const onResize = () => {
      const W2 = mount.clientWidth
      const H2 = mount.clientHeight
      camera.aspect = W2 / H2
      camera.updateProjectionMatrix()
      renderer.setSize(W2, H2)
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  )
}
```

- [ ] **Step 2: Dynamic import in HeroSection.tsx**

```tsx
import dynamic from 'next/dynamic'

const ScriptParticles = dynamic(() => import('./ScriptParticles'), { ssr: false })

// Inside HeroSection JSX, inside the relative container:
<div className="relative min-h-screen flex items-center">
  <ScriptParticles />
  {/* hero content on top */}
  <div className="relative z-10 ...">
    ...
  </div>
</div>
```

Also add a CSS fallback in globals.css for when WebGL is not supported — the hero bg gradient already handles this since the canvas is transparent.

- [ ] **Step 3: Verify Three.js particles**

Open the homepage — translucent language glyphs (語, ñ, ü, è, etc.) should drift slowly across the hero background. Moving the mouse should cause subtle parallax.

- [ ] **Step 4: Verify WebGL fallback**

In browser DevTools, disable WebGL (Rendering → Disabled WebGL) and reload — page should still render the hero correctly with just the gradient background.

- [ ] **Step 5: Commit**

```bash
git add src/components/home/ScriptParticles.tsx src/components/home/HeroSection.tsx
git commit -m "feat: Three.js script particle hero canvas with mouse parallax"
```

---

## Task 30: Framer Motion MemberCard Back-face Fade

**Files:**
- Modify: `src/components/members/MemberCard.tsx`

- [ ] **Step 1: Fade in back-face content after CSS flip completes**

The CSS flip is handled by Task 17. The back content needs to fade in after the flip — but `whileHover` on an inner element won't work because CSS `backface-visibility: hidden` elements don't receive pointer events when facing away. Instead, track hover state on the outer card and animate the back content based on that state:

```tsx
'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Member } from '@/lib/types'

interface Props {
  member: Member
}

export default function MemberCard({ member }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="member-card relative h-80"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="member-card-inner relative w-full h-full">
        {/* Front */}
        <div className="member-card-front absolute inset-0 rounded-2xl overflow-hidden bg-white border border-[#145a62]/10 shadow-sm flex flex-col items-center justify-center p-6">
          <img
            src={member.photo}
            alt={member.name}
            className="w-24 h-24 rounded-full object-cover mb-3"
          />
          <h3 className="font-heading text-xl font-semibold text-[#0f1f21]">{member.name}</h3>
          <p className="font-body text-sm text-[#145a62] mt-1">{member.role}</p>
        </div>

        {/* Back */}
        <div className="member-card-back absolute inset-0 rounded-2xl overflow-hidden bg-[#145a62] text-white p-6">
          {/* Fade in after flip — use hovered state with delay to let CSS flip complete (0.6s) */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ delay: hovered ? 0.3 : 0, duration: 0.25 }}
            className="h-full flex flex-col justify-between"
          >
            {member.gifPhoto && (
              <img src={member.gifPhoto} alt={member.name} className="w-16 h-16 rounded-full object-cover mb-3" />
            )}
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 mb-1">Languages</p>
              <p className="text-sm font-body">{member.languages.join(', ')}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60 mb-1">Fun Fact</p>
              <p className="text-sm font-body">{member.funFact}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify the back-face fade timing**

Hover a member card — CSS flip completes in 0.6s, then the back content fades in at 0.3s delay (total ~0.9s from hover start). Mouse-out should immediately hide back content (no delay on exit).

- [ ] **Step 3: Commit**

```bash
git add src/components/members/MemberCard.tsx
git commit -m "feat: Framer Motion fade-in for MemberCard back-face after CSS flip"
```

---

## Task 31: README.md — Content Editor Guide

**Files:**
- Create: `README.md`

- [ ] **Step 1: Write README.md**

```markdown
# FLC Website — Content Editor Guide

Foreign Language Club · MIT Academy of Engineering, Alandi · *Life Long Language Learning*

All content lives in the `data/` folder as JSON files. No database, no code changes needed for content updates — just edit the JSON file and push.

---

## Add a New Language

Edit `data/languages.json`. Copy an existing entry and update all fields:

```json
{
  "id": "portuguese",
  "name": "Portuguese",
  "slug": "portuguese",
  "nativeScript": "Português",
  "flag": "🇧🇷",
  "tagline": "The language of saudade and sunshine.",
  "about": "A paragraph describing the language...",
  "facts": ["Brazil has the most Portuguese speakers", "..."],
  "studyMaterial": [
    { "title": "Duolingo Portuguese", "type": "App", "link": "https://duolingo.com", "description": "Free beginner course" }
  ],
  "scholarships": [
    { "title": "Camões Scholarship", "description": "...", "link": "https://camoes.mne.pt", "deadline": "2026-06-01" }
  ],
  "quizzes": [
    { "question": "What is 'hello' in Portuguese?", "options": ["Olá", "Ciao", "Hola", "Hallo"], "answer": "Olá" }
  ]
}
```

The language page at `/languages/portuguese` is automatically generated.

---

## Add a New Member

Edit `data/members.json`. Add an entry:

```json
{
  "id": "member-9",
  "name": "Priya Sharma",
  "photo": "/images/members/priya.jpg",
  "gifPhoto": "/images/members/priya-gif.gif",
  "role": "Language Lead",
  "languages": ["french"],
  "bio": "Priya has been studying French for 3 years...",
  "funFact": "Can count to 100 in French without stopping.",
  "joinedYear": 2025
}
```

Place the member photo at `public/images/members/priya.jpg`.

> **President rule:** The member with `"role": "President"` is automatically shown as the featured member in the homepage Highlights Grid. Only one member should have this role.

---

## Publish an Article

1. Add the article to `data/articles.json`:

```json
{
  "id": "article-6",
  "slug": "learning-italian-in-30-days",
  "title": "Learning Italian in 30 Days",
  "excerpt": "A personal journey through pasta and pronouns.",
  "content": "## Week 1\n\nI started with Duolingo...",
  "author": "member-3",
  "date": "2026-04-01",
  "language": "Italian",
  "coverImage": "/images/articles/italian-30.jpg",
  "tags": ["Italian", "Tips", "Beginners"]
}
```

2. Place the cover image at `public/images/articles/italian-30.jpg`.
3. The `content` field is a **Markdown string**. Use standard Markdown: `##` headings, `**bold**`, `*italic*`, `- lists`, etc.
4. The `author` field is a member `id` — the author's name and photo are resolved automatically.

---

## Add an Event + Gallery

### Step 1 — Add the event to `data/events.json`:

```json
{
  "id": "event-7",
  "title": "Japanese Movie Night",
  "date": "2026-05-15",
  "time": "18:00",
  "location": "Seminar Hall A",
  "description": "Watch a Studio Ghibli film with subtitles and discussion.",
  "type": "Cultural",
  "coverImage": "/images/events/movie-night.jpg",
  "gallery": []
}
```

Events with a `date` in the future appear in the **Upcoming** tab. Past events appear in **Past**.

### Step 2 — After the event, add a gallery entry to `data/gallery.json`:

```json
{
  "id": "gallery-3",
  "title": "Japanese Movie Night — Photos",
  "date": "2026-05-15",
  "event": "event-7",
  "images": [
    { "src": "/images/events/movie-night-1.jpg", "caption": "Setting up the projector" },
    { "src": "/images/events/movie-night-2.jpg", "caption": "Opening scene of My Neighbor Totoro" }
  ]
}
```

Also update the event in `events.json` to add the gallery image references if needed.

The gallery page `/events/event-7/gallery` is generated automatically.

---

## Post an Announcement

Edit `data/announcements.json`:

```json
{
  "id": "ann-4",
  "text": "Registrations open for the French Language Workshop!",
  "link": "/events",
  "linkLabel": "View Events",
  "active": true
}
```

- `"active": true` — shown in the homepage ticker.
- `"active": false` — hidden (archived but not deleted).

Set old announcements to `false` to remove them from the ticker.

---

## Image Guidelines

| Location | Recommended Size | Format |
|---|---|---|
| `public/images/members/` | 400×400 px | JPG or WebP |
| `public/images/events/` | 1200×675 px | JPG or WebP |
| `public/images/articles/` | 1200×630 px | JPG or WebP |

All image paths in JSON must start with `/images/...` (relative to `public/`).

---

## Development

```bash
npm install      # install dependencies
npm run dev      # start dev server at localhost:3000
npm run build    # production build
npm run test     # run data helper unit tests
```

Built with Next.js 16 · Tailwind CSS v4 · TypeScript
```

- [ ] **Step 2: Verify README renders correctly**

Open `README.md` in GitHub or a Markdown preview — all sections should be readable and code blocks highlighted.

- [ ] **Step 3: Commit**

```bash
git add README.md
git commit -m "docs: add content editor README (languages, members, articles, events, announcements)"
```

---

## Task 32: Final Pass + Production Build

- [ ] **Step 1: Run production build**

```bash
npm run build
```

Expected: clean build with no TypeScript errors, no missing dependencies. Note any warnings.

- [ ] **Step 2: Fix any build errors**

Common issues:
- Missing `'use client'` on components that use hooks inside server component trees
- `gsap` or `three` imports in server components (add `'use client'` or dynamic import)
- Unused imports triggering TypeScript strict mode

- [ ] **Step 3: Run data tests**

```bash
npm test
```

All vitest tests from Phase 1 should still pass.

- [ ] **Step 4: Check all routes load**

With `npm run dev`, visit each route:
- `/` — Hero particles visible, ticker scrolling, highlights stagger in, stats count up
- `/languages` — Language cards with hover scale
- `/languages/spanish` — Facts carousel, quiz with animation, study materials
- `/members` — Flip cards work, filter works
- `/articles` — Search + filter work, cards have image zoom
- `/articles/[slug]` — Reading progress bar scrubs, markdown renders
- `/timeline` — Entries animate in alternating left/right
- `/events` — Tabs crossfade
- `/events/[id]/gallery` — Images animate in, lightbox opens

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "feat: Phase 3 complete — all animations, Three.js hero, CSS micro-interactions, README"
```

---

## Animation Implementation Checklist

| Animation | Library | Component | Status |
|---|---|---|---|
| Smooth scroll | Lenis | SmoothScroll | Task 16 |
| Nav underline | CSS | Navbar | Task 17 |
| Button fill | CSS | Button | Task 17 |
| Language card scale | CSS | LanguageCard | Task 17 |
| Article image zoom | CSS | ArticleCard | Task 17 |
| Ticker pause on hover | CSS | AnnouncementTicker | Task 17 |
| Member card 3D flip | CSS | MemberCard | Task 17 |
| Section heading reveal | GSAP | SectionHeading | Task 18 |
| Highlights stagger | GSAP | HighlightsGrid | Task 19 |
| Stats CountUp | GSAP | CountUp / StatsBar | Task 20 |
| Language spotlight carousel | GSAP | LanguageSpotlight | Task 21 |
| Timeline animate-in | GSAP | TimelineEntry | Task 22 |
| Reading progress scrub | GSAP | ReadingProgress | Task 23 |
| Page transition curtain | Framer | PageTransition | Task 24 |
| Hero fade-up | Framer | HeroSection | Task 25 |
| Events tabs crossfade | Framer | EventsTabs | Task 26 |
| Quiz answer states | Framer | QuizWidget | Task 27 |
| Gallery layout animations | Framer | GalleryGrid | Task 28 |
| Script particles | Three.js | ScriptParticles | Task 29 |
| Member card back-face fade | Framer | MemberCard | Task 30 |
