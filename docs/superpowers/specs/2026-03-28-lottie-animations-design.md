# Lottie Animations & Time-Based Easter Eggs — Design Spec

**Goal:** Add four Lottie-powered animations: a page transition overlay, a members page intro banner, a night-time ghost easter egg, and a 5pm witch flyby easter egg.

**Architecture:** `lottie-react` with direct JSON imports. Four new/modified components, all `'use client'`. Lottie JSON files moved from project root to `src/lib/lottie/`.

**Tech Stack:** lottie-react, Framer Motion (existing), sessionStorage, CSS keyframes, usePathname, Next.js 16 App Router

---

## Dev Debug Mode

Adding `?flc_debug` to any URL enables debug mode for time-based easter eggs. **Development only** — the override is a no-op in production (`process.env.NODE_ENV !== 'development'`).

**What it overrides:**
- `NightGhost`: skips the `hours === 0 || hours === 1` check → ghost always renders and cycles on home page
- `WitchFly`: skips both the `hours === 17` check and the `sessionStorage` seen-flag check → witch flies on every page load

**Implementation:** Each component reads `useSearchParams()` and checks for the `flc_debug` key. The check is wrapped in a dev-only guard:
```tsx
const isDebug = process.env.NODE_ENV === 'development' && searchParams.has('flc_debug')
```

`useSearchParams()` requires the component to be wrapped in a `<Suspense>` boundary. Both `NightGhost` and `WitchFly` will export an inner component that uses `useSearchParams`, wrapped in `<Suspense fallback={null}>` in the default export.

---

## Lottie Files

Move all four files from the project root to `src/lib/lottie/` with kebab-case names:

| Original | Destination |
|---|---|
| `Translate.json` | `src/lib/lottie/translate.json` |
| `Landing page element animation.json` | `src/lib/lottie/landing-banner.json` |
| `No Face Baby (Spirited Away).json` | `src/lib/lottie/no-face-baby.json` |
| `Gibli Tribute.json` | `src/lib/lottie/ghibli-witch.json` |

---

## Feature 1: Page Transition with Lottie

**File:** `src/components/layout/PageTransition.tsx` (modify)

### Timing Change
- Current curtain enter: `duration: 0.75, delay: 0.15`
- New curtain enter: `duration: 1.75, delay: 0.15` (1 second longer)
- Curtain exit stays at `duration: 0.4`

### Lottie Overlay
- A `<Lottie>` player renders inside the curtain div while it is entering (covering the screen)
- Source: `src/lib/lottie/translate.json` (800×800px, 2s, 60fps)
- Rendered size: `160px × 160px`, centered absolutely within the curtain
- `loop={false}`, `autoplay={true}`
- The Lottie element is only present on the entering curtain — not on exit
- Hidden via `opacity: 0` at the same time the curtain begins lifting (after 1.75s + 0.15s delay)

### Implementation Detail
The curtain `motion.div` uses `position: fixed; inset: 0`. The Lottie sits inside it:
```tsx
<motion.div
  key={pathname + '-curtain'}
  className="fixed inset-0 z-[9999] bg-primary origin-top pointer-events-none flex items-center justify-center"
  initial={{ scaleY: 1 }}
  animate={{ scaleY: 0, transition: { duration: 1.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] } }}
  exit={{ scaleY: 1, transition: { duration: 0.4, ease: [0.76, 0, 0.24, 1] } }}
>
  <Lottie animationData={translateAnimation} loop={false} style={{ width: 160, height: 160 }} />
</motion.div>
```

---

## Feature 2: Members Page Intro Banner

**File:** `src/components/members/MembersBanner.tsx` (create)
**File:** `src/app/members/page.tsx` (modify — add `<MembersBanner />` before `<SectionHeading>`)

### Behavior
- On mount: check `sessionStorage.getItem('flc_members_banner_seen')`
- If `'1'`: render nothing
- If not set: render the Lottie banner, play once (6s), then fade out over 0.5s, unmount, set flag

### Layout
- `width: 100%`, `max-height: 40vh`, overflow hidden
- Lottie fills width, aspect ratio maintained (4635×1710 ≈ 2.71:1)
- Sits above `<SectionHeading>` — member cards are visible below it the whole time
- After unmount, the heading snaps up naturally

### Implementation Detail
```tsx
'use client'
import Lottie from 'lottie-react'
import bannerAnimation from '@/lib/lottie/landing-banner.json'
import { useState, useEffect } from 'react'

export default function MembersBanner() {
  const [visible, setVisible] = useState(false)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (!sessionStorage.getItem('flc_members_banner_seen')) {
      setVisible(true)
      const t = setTimeout(() => {
        setFading(true)
        setTimeout(() => {
          setVisible(false)
          sessionStorage.setItem('flc_members_banner_seen', '1')
        }, 500)
      }, 6000)
      return () => clearTimeout(t)
    }
  }, [])

  if (!visible) return null

  return (
    <div style={{ width: '100%', maxHeight: '40vh', overflow: 'hidden', opacity: fading ? 0 : 1, transition: 'opacity 0.5s ease' }}>
      <Lottie animationData={bannerAnimation} loop={false} style={{ width: '100%', height: 'auto' }} />
    </div>
  )
}
```

---

## Feature 3: Night Ghost (No Face Baby Easter Egg)

**File:** `src/components/layout/NightGhost.tsx` (create)
**File:** `src/app/layout.tsx` (modify — add `<NightGhost />`)

### Conditions
- `usePathname() === '/'` (home page only)
- `new Date().getHours()` is `0` or `1` (midnight to 2am exclusive)

### Cycling Logic
Deterministic wall-clock cycle — no random start, survives refresh:
```
cycle length = 5 minutes = 300,000ms
position = Date.now() % 300_000
visible = position < 120_000  (first 2 min of every 5-min block)
hidden  = position ≥ 120_000  (last 3 min of every 5-min block)
```
A `setInterval` every 15 seconds re-evaluates both the phase and the time-of-night check. When the hour passes 2am, the ghost will fade out on the next 15s tick.

### Appearance
- `position: fixed`, `bottom: 16px`, `left: 16px`
- Size: `120px × 120px` (desktop), `80px × 80px` (mobile, `< 640px` via inline responsive style or CSS)
- Max opacity: `0.75`
- Fade in: CSS `transition: opacity 3s ease` when becoming visible
- Fade out: same transition when becoming hidden
- `pointer-events: none`, `z-index: 9997`
- Lottie `loop={true}`, `autoplay={true}` while rendered

### Implementation Detail
```tsx
'use client'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lottie from 'lottie-react'
import noFaceAnimation from '@/lib/lottie/no-face-baby.json'

function isNightHour() {
  const h = new Date().getHours()
  return h === 0 || h === 1
}

function isVisiblePhase() {
  return Date.now() % 300_000 < 120_000
}

export default function NightGhost() {
  const pathname = usePathname()
  const [show, setShow] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (pathname !== '/') return

    function tick() {
      setShow(isNightHour() && isVisiblePhase())
    }
    tick()
    intervalRef.current = setInterval(tick, 15_000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [pathname])

  if (pathname !== '/') return null

  return (
    <div
      style={{
        position: 'fixed', bottom: 16, left: 16,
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

Note: The div is always in the DOM (opacity 0 when hidden) to allow the CSS transition to animate smoothly. Using `clamp(80px, 10vw, 120px)` handles mobile/desktop sizing without a media query.

---

## Feature 4: Ghibli Witch Flyby

**File:** `src/components/layout/WitchFly.tsx` (create)
**File:** `src/app/layout.tsx` (modify — add `<WitchFly />`)
**File:** `src/app/globals.css` (modify — add `@keyframes witch-fly`)

### Conditions
- `new Date().getHours() === 17` (5pm hour, 17:00–17:59)
- `sessionStorage.getItem('flc_witch_seen')` is not set

### Flight Animation
CSS keyframe on a fixed-positioned element:
```css
@keyframes witch-fly {
  from { transform: translate(0, 0); }
  to   { transform: translate(-95vw, -95vh); }
}
```
- Element starts at `bottom: 0`, `right: 0` (bottom-right corner)
- Animation: `witch-fly 2s ease-in forwards`
- After 2s, component unmounts via `setTimeout` and sets sessionStorage flag

### Sizing (responsive)
- `width: clamp(90px, 12vw, 140px)`
- `height: clamp(90px, 12vw, 140px)`
- `position: fixed`, `bottom: 0`, `right: 0`
- `pointer-events: none`, `z-index: 9998`

### Implementation Detail
```tsx
'use client'
import { useState, useEffect } from 'react'
import Lottie from 'lottie-react'
import witchAnimation from '@/lib/lottie/ghibli-witch.json'

export default function WitchFly() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const h = new Date().getHours()
    if (h !== 17) return
    if (sessionStorage.getItem('flc_witch_seen')) return
    setActive(true)
    const t = setTimeout(() => {
      setActive(false)
      sessionStorage.setItem('flc_witch_seen', '1')
    }, 2000)
    return () => clearTimeout(t)
  }, [])

  if (!active) return null

  return (
    <div
      style={{
        position: 'fixed', bottom: 0, right: 0,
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

---

## Modified Files Summary

| File | Change |
|---|---|
| `src/components/layout/PageTransition.tsx` | Add Lottie inside curtain; extend enter duration to 1.75s |
| `src/components/members/MembersBanner.tsx` | New — session-once banner |
| `src/app/members/page.tsx` | Add `<MembersBanner />` before `<SectionHeading>` |
| `src/components/layout/NightGhost.tsx` | New — time-based cycling ghost |
| `src/components/layout/WitchFly.tsx` | New — 5pm witch flyby |
| `src/app/layout.tsx` | Add `<NightGhost />` and `<WitchFly />` |
| `src/app/globals.css` | Add `@keyframes witch-fly` |
| `src/lib/lottie/*.json` | Moved from project root |

---

## What Is NOT in Scope
- No changes to existing easter eggs (Konami, meeting trigger)
- No changes to Navbar, Footer, or any other layout component
- No server-side rendering of any Lottie content
- No analytics or tracking of easter egg triggers
