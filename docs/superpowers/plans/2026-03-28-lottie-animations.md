# Lottie Animations & Time-Based Easter Eggs — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add four Lottie animations — a page transition overlay, a members page intro banner, a night ghost easter egg (12am–2am, home page), and a 5pm witch flyby — plus a `?flc_debug` URL param to test time-gated effects in development.

**Architecture:** `lottie-react` with direct JSON imports. All Lottie components are `'use client'`. Pure time-check helpers are extracted to `src/lib/time-animations.ts` for unit testability. Lottie JSON files live in `src/lib/lottie/`.

**Tech Stack:** lottie-react, Framer Motion (existing), Vitest, sessionStorage, CSS keyframes, Next.js 16 App Router

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `src/lib/lottie/translate.json` | create (move) | Lottie data for page transition |
| `src/lib/lottie/landing-banner.json` | create (move) | Lottie data for members banner |
| `src/lib/lottie/no-face-baby.json` | create (move) | Lottie data for night ghost |
| `src/lib/lottie/ghibli-witch.json` | create (move) | Lottie data for witch flyby |
| `src/lib/time-animations.ts` | create | Pure time-check helpers (testable) |
| `src/lib/time-animations.test.ts` | create | Unit tests for time helpers |
| `src/components/layout/PageTransition.tsx` | modify | Add Lottie inside curtain, extend to 1.75s |
| `src/components/members/MembersBanner.tsx` | create | Session-once intro banner |
| `src/app/members/page.tsx` | modify | Add `<MembersBanner />` before heading |
| `src/components/layout/NightGhost.tsx` | create | No Face Baby — 12am–2am cycle |
| `src/components/layout/WitchFly.tsx` | create | Ghibli witch — 5pm flyby |
| `src/app/layout.tsx` | modify | Add `<NightGhost />` and `<WitchFly />` |
| `src/app/globals.css` | modify | Add `@keyframes witch-fly` |

---

### Task 1: Install lottie-react and move Lottie JSON files

**Files:**
- Modify: `package.json` (via npm install)
- Create: `src/lib/lottie/translate.json`, `src/lib/lottie/landing-banner.json`, `src/lib/lottie/no-face-baby.json`, `src/lib/lottie/ghibli-witch.json`

**Context:** `resolveJsonModule: true` is already in `tsconfig.json` — no changes needed there.

- [ ] **Step 1: Install lottie-react**

```bash
cd D:/Project/flc-website
npm install lottie-react
```

Expected: `added N packages` including `lottie-web` as a peer dependency.

- [ ] **Step 2: Create src/lib/lottie/ and copy the four JSON files**

```bash
mkdir -p src/lib/lottie
cp "Translate.json" src/lib/lottie/translate.json
cp "Landing page element animation.json" src/lib/lottie/landing-banner.json
cp "No Face Baby (Spirited Away).json" src/lib/lottie/no-face-baby.json
cp "Gibli Tribute.json" src/lib/lottie/ghibli-witch.json
```

Do NOT delete the originals yet — verify the build first.

- [ ] **Step 3: Verify build with the new files**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 4: Delete original JSON files from project root**

```bash
rm "Translate.json" "Landing page element animation.json" "No Face Baby (Spirited Away).json" "Gibli Tribute.json"
```

- [ ] **Step 5: Verify build still passes**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 6: Commit**

```bash
git add src/lib/lottie/ package.json package-lock.json
git commit -m "chore: install lottie-react and move lottie JSON files to src/lib/lottie"
```

---

### Task 2: Extract time-check helpers with unit tests

**Files:**
- Create: `src/lib/time-animations.ts`
- Create: `src/lib/time-animations.test.ts`

- [ ] **Step 1: Write the failing tests**

Create `src/lib/time-animations.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { isNightHour, isVisiblePhase, isWitchHour } from './time-animations'

describe('isNightHour', () => {
  it('returns true at midnight (hour 0)', () => {
    const d = new Date(); d.setHours(0, 0, 0, 0)
    expect(isNightHour(d)).toBe(true)
  })
  it('returns true at 1am', () => {
    const d = new Date(); d.setHours(1, 0, 0, 0)
    expect(isNightHour(d)).toBe(true)
  })
  it('returns false at 2am', () => {
    const d = new Date(); d.setHours(2, 0, 0, 0)
    expect(isNightHour(d)).toBe(false)
  })
  it('returns false at noon', () => {
    const d = new Date(); d.setHours(12, 0, 0, 0)
    expect(isNightHour(d)).toBe(false)
  })
})

describe('isVisiblePhase', () => {
  it('returns true at 0ms (start of cycle)', () => {
    expect(isVisiblePhase(0)).toBe(true)
  })
  it('returns true at 119_999ms (1ms before 2-min mark)', () => {
    expect(isVisiblePhase(119_999)).toBe(true)
  })
  it('returns false at 120_000ms (exactly 2 minutes in)', () => {
    expect(isVisiblePhase(120_000)).toBe(false)
  })
  it('returns false at 299_999ms (end of hidden phase)', () => {
    expect(isVisiblePhase(299_999)).toBe(false)
  })
  it('returns true at 300_000ms (next cycle start)', () => {
    expect(isVisiblePhase(300_000)).toBe(true)
  })
  it('works with real-world large timestamps', () => {
    // 1_711_584_000_000 is a valid past Unix timestamp in ms
    expect(typeof isVisiblePhase(1_711_584_000_000)).toBe('boolean')
  })
})

describe('isWitchHour', () => {
  it('returns true at 5pm (hour 17)', () => {
    const d = new Date(); d.setHours(17, 0, 0, 0)
    expect(isWitchHour(d)).toBe(true)
  })
  it('returns false at 4pm (hour 16)', () => {
    const d = new Date(); d.setHours(16, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
  it('returns false at 6pm (hour 18)', () => {
    const d = new Date(); d.setHours(18, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
  it('returns false at midnight', () => {
    const d = new Date(); d.setHours(0, 0, 0, 0)
    expect(isWitchHour(d)).toBe(false)
  })
})
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npx vitest run src/lib/time-animations.test.ts
```

Expected: FAIL — `Cannot find module './time-animations'`

- [ ] **Step 3: Write the implementation**

Create `src/lib/time-animations.ts`:

```ts
/**
 * Pure time-check helpers for time-based animation components.
 * No DOM or browser dependencies — safe to unit test with Vitest.
 */

/** Returns true when the local hour is 0 or 1 — the 12am–2am ghost window. */
export function isNightHour(date: Date): boolean {
  const h = date.getHours()
  return h === 0 || h === 1
}

/**
 * Returns true when the wall-clock position within the 5-minute cycle
 * falls in the first 2-minute visible phase.
 *
 * Cycle: 0–119_999ms → visible (2 min), 120_000–299_999ms → hidden (3 min), then repeats.
 */
export function isVisiblePhase(nowMs: number): boolean {
  return nowMs % 300_000 < 120_000
}

/** Returns true when the local hour is 17 — the 5pm witch window. */
export function isWitchHour(date: Date): boolean {
  return date.getHours() === 17
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npx vitest run src/lib/time-animations.test.ts
```

Expected: 11 tests pass, 0 failures.

- [ ] **Step 5: Run full test suite to confirm no regressions**

```bash
npm test
```

Expected: all tests pass (including existing easter-eggs tests).

- [ ] **Step 6: Commit**

```bash
git add src/lib/time-animations.ts src/lib/time-animations.test.ts
git commit -m "feat: add isNightHour/isVisiblePhase/isWitchHour helpers for time-based animations"
```

---

### Task 3: Update PageTransition — Lottie inside curtain, extended timing

**Files:**
- Modify: `src/components/layout/PageTransition.tsx`

**Context:** Current curtain enter duration is `0.75s`. New duration is `1.75s` (+1s). The `Translate.json` Lottie (2s, 800×800) plays centered inside the curtain while it covers the screen.

- [ ] **Step 1: Replace the file with the updated version**

Write `src/components/layout/PageTransition.tsx`:

```tsx
'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { usePathname } from 'next/navigation'
import Lottie from 'lottie-react'
import translateAnimation from '@/lib/lottie/translate.json'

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
          className="fixed inset-0 z-[9999] bg-primary origin-top pointer-events-none flex items-center justify-center"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0, transition: { duration: 1.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ scaleY: 1, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
        >
          <Lottie
            animationData={translateAnimation}
            loop={false}
            style={{ width: 160, height: 160 }}
          />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
```

Changes from original:
- `duration: 0.75` → `duration: 1.75`
- Added `flex items-center justify-center` to curtain's className
- Added `<Lottie>` centered inside the curtain div

- [ ] **Step 2: Verify build passes**

```bash
npm run build
```

Expected: build completes with no TypeScript errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/PageTransition.tsx
git commit -m "feat: add lottie animation inside page transition curtain, extend curtain duration to 1.75s"
```

---

### Task 4: Create MembersBanner component

**Files:**
- Create: `src/components/members/MembersBanner.tsx`
- Modify: `src/app/members/page.tsx`

**Context:** The banner animation (`landing-banner.json`) is 4635×1710px, 6s at 30fps. It renders once per session as a wide banner above the member cards. After 6s it fades out (0.5s), then unmounts and sets a sessionStorage flag.

- [ ] **Step 1: Create MembersBanner**

Create `src/components/members/MembersBanner.tsx`:

```tsx
'use client'

import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import bannerAnimation from '@/lib/lottie/landing-banner.json'

export default function MembersBanner() {
  const [visible, setVisible] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem('flc_members_banner_seen')) return
    setVisible(true)
    // Start fade at 6s, remove at 6.5s
    const fadeTimer  = setTimeout(() => setFading(true), 6000)
    const closeTimer = setTimeout(() => {
      setVisible(false)
      sessionStorage.setItem('flc_members_banner_seen', '1')
    }, 6500)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(closeTimer)
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        aspectRatio: '4635 / 1710',
        maxHeight: '40vh',
        overflow: 'hidden',
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.5s ease',
        marginBottom: '1rem',
      }}
    >
      <Lottie
        animationData={bannerAnimation}
        loop={false}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  )
}
```

- [ ] **Step 2: Add MembersBanner to the members page**

Write `src/app/members/page.tsx`:

```tsx
import type { Metadata } from 'next'
import { getMembers, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import MembersFilter from '@/components/members/MembersFilter'
import MembersBanner from '@/components/members/MembersBanner'

export const metadata: Metadata = { title: 'Members — FLC MITAOE' }

export default function MembersPage() {
  const members = getMembers()
  const languages = getLanguages()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <MembersBanner />
      <SectionHeading title="Meet the Club" subtitle="Hover over a card to flip it." />
      <MembersFilter members={members} languages={languages} />
    </div>
  )
}
```

- [ ] **Step 3: Verify build passes**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 4: Manual verification**

```bash
npm run dev
```

1. Open `http://localhost:3000/members` — banner plays for 6s then fades out
2. Open DevTools → Application → Session Storage → `http://localhost:3000` — `flc_members_banner_seen` should be set to `'1'` after the banner disappears
3. Navigate away and back to `/members` — banner should NOT appear again
4. Close and reopen the tab (new session) — banner should appear again

- [ ] **Step 5: Commit**

```bash
git add src/components/members/MembersBanner.tsx src/app/members/page.tsx
git commit -m "feat: add members page intro banner (lottie, plays once per session)"
```

---

### Task 5: Create NightGhost component

**Files:**
- Create: `src/components/layout/NightGhost.tsx`
- Modify: `src/app/layout.tsx`

**Context:** No Face Baby (`no-face-baby.json`, 540×540, 5s loop) appears in the bottom-left of the home page only between 12am–2am. It cycles: visible 2 min → hidden 3 min → repeat. The cycle is derived from `Date.now() % 300_000` so it's deterministic across refreshes.

`?flc_debug` in the URL (dev only) bypasses the time check — ghost just follows the 2/3 min cycle without the midnight requirement.

- [ ] **Step 1: Create NightGhost**

Create `src/components/layout/NightGhost.tsx`:

```tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lottie from 'lottie-react'
import noFaceAnimation from '@/lib/lottie/no-face-baby.json'
import { isNightHour, isVisiblePhase } from '@/lib/time-animations'

export default function NightGhost() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)

    if (pathname !== '/') {
      setShow(false)
      return
    }

    const isDebug =
      process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).has('flc_debug')

    function tick() {
      const nightOk = isDebug || isNightHour(new Date())
      setShow(nightOk && isVisiblePhase(Date.now()))
    }

    tick()
    intervalRef.current = setInterval(tick, 15_000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [pathname])

  // Always render the div on the home page so the 3s CSS opacity transition works
  // smoothly in both directions. The div is invisible (opacity 0) when show is false.
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        width: 'clamp(80px, 10vw, 120px)',
        height: 'clamp(80px, 10vw, 120px)',
        opacity: show ? 0.75 : 0,
        transition: 'opacity 3s ease',
        pointerEvents: 'none',
        zIndex: 9997,
      }}
    >
      <Lottie animationData={noFaceAnimation} loop={true} />
    </div>
  )
}
```

- [ ] **Step 2: Add NightGhost to layout**

Write `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/layout/SmoothScroll'
import CursorTrail from '@/components/layout/CursorTrail'
import EasterEggs from '@/components/layout/EasterEggs'
import PageTransition from '@/components/layout/PageTransition'
import NightGhost from '@/components/layout/NightGhost'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Foreign Language Club — MITAOE',
  description: 'Life Long Language Learning — MIT Academy of Engineering, Alandi',
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <SmoothScroll />
        <CursorTrail />
        <EasterEggs />
        <NightGhost />
        <Navbar />
        <PageTransition>
          <main className="flex-1">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Verify build passes**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 4: Manual verification in dev mode**

```bash
npm run dev
```

Visit `http://localhost:3000/?flc_debug`. On the home page:
- Within 15 seconds the ghost should either appear (if `Date.now() % 300_000 < 120_000`) or stay hidden
- To force it visible immediately: open the browser console and check `Date.now() % 300000` — if it's ≥ 120000 you're in the hidden phase; wait a few minutes or test at the next cycle boundary
- Navigate to `/languages` — ghost should disappear (fade to opacity 0)
- Navigate back to `/` — ghost should resume its phase

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/NightGhost.tsx src/app/layout.tsx
git commit -m "feat: add night ghost easter egg (No Face Baby, 12am-2am, 2min on / 3min off cycle)"
```

---

### Task 6: Create WitchFly component and add CSS keyframe

**Files:**
- Create: `src/components/layout/WitchFly.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

**Context:** Ghibli witch (`ghibli-witch.json`, 500×500, 2.37s) flies bottom-right → top-left over 2s at 5pm, once per session. `?flc_debug` bypasses both the time check and the sessionStorage seen-flag (so she re-triggers on every page load during testing).

- [ ] **Step 1: Add witch-fly keyframe to globals.css**

Append to the end of `src/app/globals.css` (after the `flc-sticker-out` block):

```css

/* ── Easter egg: ghibli witch flyby ── */
@keyframes witch-fly {
  from { transform: translate(0, 0); }
  to   { transform: translate(-95vw, -95vh); }
}
```

- [ ] **Step 2: Create WitchFly component**

Create `src/components/layout/WitchFly.tsx`:

```tsx
'use client'

import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import witchAnimation from '@/lib/lottie/ghibli-witch.json'
import { isWitchHour } from '@/lib/time-animations'

export default function WitchFly() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const isDebug =
      process.env.NODE_ENV === 'development' &&
      new URLSearchParams(window.location.search).has('flc_debug')

    const timeOk  = isDebug || isWitchHour(new Date())
    const notSeen = isDebug || !sessionStorage.getItem('flc_witch_seen')

    if (!timeOk || !notSeen) return

    setActive(true)
    const t = setTimeout(() => {
      setActive(false)
      if (!isDebug) sessionStorage.setItem('flc_witch_seen', '1')
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        bottom: 0,
        right: 0,
        width: 'clamp(90px, 12vw, 140px)',
        height: 'clamp(90px, 12vw, 140px)',
        animation: 'witch-fly 2s ease-in forwards',
        pointerEvents: 'none',
        zIndex: 9998,
      }}
    >
      <Lottie animationData={witchAnimation} loop={false} />
    </div>
  )
}
```

- [ ] **Step 3: Add WitchFly to layout**

Read `src/app/layout.tsx` (it already has NightGhost from Task 5). Add the WitchFly import and component:

Add import after the NightGhost import:
```tsx
import WitchFly from '@/components/layout/WitchFly'
```

Add `<WitchFly />` after `<NightGhost />` in the body:
```tsx
<NightGhost />
<WitchFly />
```

The full updated body section:
```tsx
<body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
  <SmoothScroll />
  <CursorTrail />
  <EasterEggs />
  <NightGhost />
  <WitchFly />
  <Navbar />
  <PageTransition>
    <main className="flex-1">{children}</main>
  </PageTransition>
  <Footer />
</body>
```

- [ ] **Step 4: Verify build passes**

```bash
npm run build
```

Expected: build completes with no errors.

- [ ] **Step 5: Run full test suite**

```bash
npm test
```

Expected: all tests pass (time-animations tests from Task 2 + existing easter-eggs tests).

- [ ] **Step 6: Manual verification in dev mode**

```bash
npm run dev
```

Visit `http://localhost:3000/?flc_debug`. The witch should fly from bottom-right to top-left over 2 seconds immediately on every hard refresh (sessionStorage flag is not set in debug mode).

On mobile (resize browser to 375px wide):
- `clamp(90px, 12vw, 140px)` at 375px → `12vw = 45px`, clamped to `90px` — witch is 90×90px. ✓

Verify diagonal: the witch should start at the bottom-right corner and fly toward the top-left corner, exiting the viewport.

- [ ] **Step 7: Commit**

```bash
git add src/components/layout/WitchFly.tsx src/app/globals.css src/app/layout.tsx
git commit -m "feat: add ghibli witch flyby easter egg (5pm only, once per session, ?flc_debug to test)"
```
