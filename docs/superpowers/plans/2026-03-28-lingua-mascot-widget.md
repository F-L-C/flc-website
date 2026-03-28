# Lingua Mascot Widget Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add Lingua the Deer — a floating mascot widget fixed to the bottom-right corner of every desktop page — that auto-expands with a greeting on the first home-page visit of each day and shrinks to a clickable circle otherwise.

**Architecture:** Pure logic (tip data, localStorage helpers, date utils) extracted to `src/lib/mascot.ts` for full testability. A single `'use client'` component in `src/components/mascot/LinguaMascot.tsx` consumes that logic and renders with Framer Motion animations. Mounted once in `layout.tsx` so it persists across client-side navigations.

**Tech Stack:** Next.js 16.2.1, React 19, Framer Motion (installed), Tailwind CSS v4, `next/image`, `next/navigation`, vitest

---

## File Map

| File | Action | Responsibility |
|---|---|---|
| `public/lingua.png` | **Move** from project root | Static asset served by Next.js |
| `src/lib/mascot.ts` | **Create** | Pure logic: tip data, date utils, localStorage helpers |
| `src/lib/mascot.test.ts` | **Create** | Unit tests for all mascot logic |
| `src/components/mascot/LinguaMascot.tsx` | **Create** | Full widget component |
| `src/app/layout.tsx` | **Edit** | Mount `<LinguaMascot />` in the shell |

---

## Task 1: Move the asset and create the logic module

**Files:**
- Move: `lingua.png` → `public/lingua.png`
- Create: `src/lib/mascot.ts`

- [ ] **Step 1: Move `lingua.png` to `public/`**

```bash
mv "D:/Project/flc-website/lingua.png" "D:/Project/flc-website/public/lingua.png"
```

Verify:
```bash
ls D:/Project/flc-website/public/lingua.png
```
Expected: file listed.

- [ ] **Step 2: Create `src/lib/mascot.ts`**

```ts
// src/lib/mascot.ts

export interface Tip {
  text: string
  cta: string | null
  href: string | null
}

export const TIPS: Tip[] = [
  {
    text: "Hey there! I'm Lingua, your FLC guide. Let me show you around! 👋",
    cta: null,
    href: null,
  },
  {
    text: "We have exciting workshops coming up this semester 🎉",
    cta: "View Events →",
    href: "/events",
  },
  {
    text: "Did you know Japanese has 3 separate writing systems? 🇯🇵",
    cta: "Explore Japanese →",
    href: "/languages/japanese",
  },
  {
    text: "Explore our interactive world language map 🗺️",
    cta: "See the Map →",
    href: "/languages",
  },
  {
    text: "Spanish is spoken in over 20 countries — the 2nd most spoken language on Earth 🌎",
    cta: "Learn Spanish →",
    href: "/languages/spanish",
  },
  {
    text: "Free language classes every week — sign up now! 📚",
    cta: "View Classes →",
    href: "/classes",
  },
]

export const STORAGE_KEY_LAST_SEEN = 'lingua_last_seen'
export const STORAGE_KEY_TIP_INDEX = 'lingua_tip_index'

/** Returns today's date as YYYY-MM-DD in local time. */
export function getTodayISO(): string {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/**
 * Returns true if the widget should auto-expand (first visit today).
 * lastSeen: value from localStorage, or null if never set.
 */
export function shouldAutoExpand(lastSeen: string | null, today: string): boolean {
  return lastSeen !== today
}

/**
 * Parses the stored tip index from localStorage.
 * Returns 0 if stored value is absent or invalid.
 */
export function getInitialTipIndex(stored: string | null): number {
  if (stored === null) return 0
  const n = parseInt(stored, 10)
  if (isNaN(n) || n < 0 || n >= TIPS.length) return 0
  return n
}

/**
 * Returns the next tip index, wrapping around after the last tip.
 */
export function advanceTipIndex(current: number): number {
  return (current + 1) % TIPS.length
}
```

- [ ] **Step 3: Commit**

```bash
cd "D:/Project/flc-website"
git add public/lingua.png src/lib/mascot.ts
git commit -m "feat: add lingua mascot asset and logic module"
```

---

## Task 2: Test the logic module

**Files:**
- Create: `src/lib/mascot.test.ts`

- [ ] **Step 1: Create `src/lib/mascot.test.ts`**

```ts
import { describe, it, expect } from 'vitest'
import {
  shouldAutoExpand,
  getInitialTipIndex,
  advanceTipIndex,
  getTodayISO,
  TIPS,
} from './mascot'

describe('getTodayISO', () => {
  it('returns a string matching YYYY-MM-DD', () => {
    expect(getTodayISO()).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('shouldAutoExpand', () => {
  it('returns true when lastSeen is null (first ever visit)', () => {
    expect(shouldAutoExpand(null, '2026-03-28')).toBe(true)
  })
  it('returns true when lastSeen is a different date', () => {
    expect(shouldAutoExpand('2026-03-27', '2026-03-28')).toBe(true)
  })
  it('returns false when lastSeen equals today', () => {
    expect(shouldAutoExpand('2026-03-28', '2026-03-28')).toBe(false)
  })
})

describe('getInitialTipIndex', () => {
  it('returns 0 when stored is null', () => {
    expect(getInitialTipIndex(null)).toBe(0)
  })
  it('returns the parsed number for a valid stored value', () => {
    expect(getInitialTipIndex('3')).toBe(3)
  })
  it('returns 0 for a stored value of "0"', () => {
    expect(getInitialTipIndex('0')).toBe(0)
  })
  it('returns 0 for a non-numeric string', () => {
    expect(getInitialTipIndex('abc')).toBe(0)
  })
  it('returns 0 for a negative number', () => {
    expect(getInitialTipIndex('-1')).toBe(0)
  })
  it('returns 0 for an out-of-range index', () => {
    expect(getInitialTipIndex(String(TIPS.length))).toBe(0)
  })
})

describe('advanceTipIndex', () => {
  it('increments from 0 to 1', () => {
    expect(advanceTipIndex(0)).toBe(1)
  })
  it('increments from 4 to 5', () => {
    expect(advanceTipIndex(4)).toBe(5)
  })
  it('wraps from last index back to 0', () => {
    expect(advanceTipIndex(TIPS.length - 1)).toBe(0)
  })
})
```

- [ ] **Step 2: Run tests to verify they pass**

```bash
cd "D:/Project/flc-website"
npx vitest run src/lib/mascot.test.ts
```

Expected output: all tests pass, 0 failures.

- [ ] **Step 3: Commit**

```bash
git add src/lib/mascot.test.ts
git commit -m "test: add unit tests for mascot logic"
```

---

## Task 3: Build the LinguaMascot component

**Files:**
- Create: `src/components/mascot/LinguaMascot.tsx`

- [ ] **Step 1: Create `src/components/mascot/LinguaMascot.tsx`**

```tsx
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  TIPS,
  STORAGE_KEY_LAST_SEEN,
  STORAGE_KEY_TIP_INDEX,
  getTodayISO,
  shouldAutoExpand,
  getInitialTipIndex,
  advanceTipIndex,
} from '@/lib/mascot'

export default function LinguaMascot() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [displayIndex, setDisplayIndex] = useState(0)

  // SSR guard — never render on server
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-expand logic — only fires on home page, once per day
  useEffect(() => {
    if (!mounted) return
    if (pathname !== '/') return

    const today = getTodayISO()
    const lastSeen = localStorage.getItem(STORAGE_KEY_LAST_SEEN)

    if (!shouldAutoExpand(lastSeen, today)) return

    const storedIndex = localStorage.getItem(STORAGE_KEY_TIP_INDEX)
    const tipIndex = getInitialTipIndex(storedIndex)

    const timer = setTimeout(() => {
      setDisplayIndex(tipIndex)
      setIsExpanded(true)
      // Save after showing
      localStorage.setItem(STORAGE_KEY_LAST_SEEN, today)
      localStorage.setItem(STORAGE_KEY_TIP_INDEX, String(advanceTipIndex(tipIndex)))
    }, 4000)

    return () => clearTimeout(timer)
  }, [mounted, pathname])

  // On non-home pages, make sure we're not expanded (safety)
  useEffect(() => {
    if (pathname !== '/') setIsExpanded(false)
  }, [pathname])

  const handleOpen = () => {
    if (!isExpanded) {
      const storedIndex = localStorage.getItem(STORAGE_KEY_TIP_INDEX)
      setDisplayIndex(getInitialTipIndex(storedIndex))
    }
    setIsExpanded(true)
  }

  const handleClose = () => setIsExpanded(false)

  const handlePrev = () =>
    setDisplayIndex(i => (i - 1 + TIPS.length) % TIPS.length)

  const handleNext = () =>
    setDisplayIndex(i => (i + 1) % TIPS.length)

  const tip = TIPS[displayIndex]

  if (!mounted) return null

  return (
    // Desktop only
    <div
      className="hidden md:block"
      style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50 }}
      aria-label="Lingua mascot guide"
    >
      <AnimatePresence mode="wait">
        {isExpanded ? (
          // ── Expanded state ──────────────────────────────────────────
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}
          >
            {/* Speech bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 20 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
              style={{
                background: 'white',
                borderRadius: '14px 14px 2px 14px',
                padding: '12px 14px',
                width: 210,
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
                border: '1px solid #ddeef0',
                transformOrigin: 'bottom right',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="font-body" style={{ fontSize: 11, fontWeight: 700, color: '#145a62' }}>
                  Lingua 🦌
                </span>
                <button
                  onClick={handleClose}
                  aria-label="Close mascot"
                  style={{
                    width: 16, height: 16, borderRadius: '50%', background: '#f0f4f5',
                    border: 'none', cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: 8, color: '#888', flexShrink: 0,
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Tip text */}
              <p className="font-body" style={{ fontSize: 12, color: '#2a4a50', lineHeight: 1.45, marginBottom: 8 }}>
                {tip.text}
              </p>

              {/* CTA */}
              {tip.cta && tip.href && (
                <Link
                  href={tip.href}
                  className="font-body"
                  style={{
                    display: 'inline-block', background: '#145a62', color: 'white',
                    fontSize: 10, fontWeight: 600, padding: '4px 12px',
                    borderRadius: 20, textDecoration: 'none', marginBottom: 8,
                  }}
                >
                  {tip.cta}
                </Link>
              )}

              {/* Dots + arrows */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {TIPS.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 5, height: 5, borderRadius: '50%',
                        background: i === displayIndex ? '#145a62' : '#c0d8da',
                        transition: 'background 0.2s',
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous tip"
                    style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: '1px solid #d0e8ea', background: '#f8fcfc',
                      fontSize: 10, color: '#145a62', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    ‹
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next tip"
                    style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: '1px solid #d0e8ea', background: '#f8fcfc',
                      fontSize: 10, color: '#145a62', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    ›
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Mascot image — no circle frame */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.7 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260, delay: 0.15 }}
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))' }}
            >
              <Image
                src="/lingua.png"
                alt="Lingua the deer mascot"
                width={88}
                height={88}
                style={{ objectFit: 'contain', display: 'block' }}
                priority
              />
            </motion.div>
          </motion.div>
        ) : (
          // ── Minimised state — circle ─────────────────────────────────
          <motion.button
            key="minimised"
            onClick={handleOpen}
            aria-label="Open Lingua guide"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 300 }}
            style={{
              width: 58, height: 58, borderRadius: '50%',
              background: 'white', border: '2px solid #23a0b5',
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              cursor: 'pointer', position: 'relative',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              padding: 0, overflow: 'hidden',
            }}
          >
            <Image
              src="/lingua.png"
              alt="Lingua the deer mascot"
              width={40}
              height={40}
              style={{ objectFit: 'contain' }}
            />
            {/* Pulsing dot */}
            <span
              style={{
                position: 'absolute', top: 2, right: 2,
                width: 12, height: 12, borderRadius: '50%',
                background: '#23a0b5', border: '2px solid white',
              }}
              className="animate-pulse"
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
cd "D:/Project/flc-website"
npm run build 2>&1 | grep -E "error|Error|✓ Compiled" | head -10
```

Expected: `✓ Compiled successfully` — zero TypeScript errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/mascot/LinguaMascot.tsx
git commit -m "feat: add LinguaMascot component"
```

---

## Task 4: Mount the mascot in layout

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Add import and mount point to `src/app/layout.tsx`**

Add the import after the existing imports:
```tsx
import LinguaMascot from '@/components/mascot/LinguaMascot'
```

Add `<LinguaMascot />` directly before `</body>`, after `<Footer />`:
```tsx
      <Footer />
      <LinguaMascot />
    </body>
```

The full updated `RootLayout` body block:
```tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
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
        <LinguaMascot />
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Run build to confirm zero errors**

```bash
cd "D:/Project/flc-website"
npm run build 2>&1 | tail -8
```

Expected: clean build, `/languages` and `/` in the page list, no TypeScript errors.

- [ ] **Step 3: Smoke-test in dev server**

```bash
npm run dev
```

Open `http://localhost:3000` and verify:
- After 4 seconds, the speech bubble and mascot image slide up in the bottom-right corner
- Tip 1 shows "Hey there! I'm Lingua…"
- ✕ button shrinks it to the teal circle
- Circle has a pulsing dot
- Clicking the circle re-expands the bubble
- ‹ › arrows cycle through all 6 tips
- Navigate to `/languages` — circle is still visible, bubble does not auto-expand
- Refresh the home page — because `lingua_last_seen` is now set to today, the widget does **not** auto-expand again; it starts as a circle

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: mount LinguaMascot in root layout"
```
