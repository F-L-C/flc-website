# Language Family Tree + Easter Eggs Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a visual language family tree to the `/languages` page and two hidden keyboard easter eggs (arrow-key confetti + typing "parth" to pop a sticker).

**Architecture:** The tree is a pure SVG + Framer Motion client component with hardcoded node positions; no new libraries. The easter eggs are a single client component in the root layout with one shared keydown listener, driven by pure logic functions extracted for testability.

**Tech Stack:** Next.js 16 (App Router), React 19, Framer Motion (already installed), Tailwind CSS v4, Vitest

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `src/lib/easter-eggs.ts` | Pure key-matching functions (testable) |
| Create | `src/lib/easter-eggs.test.ts` | Vitest unit tests for above |
| Create | `src/components/languages/LanguageFamilyTree.tsx` | SVG tree + Framer Motion entrance |
| Create | `src/components/layout/EasterEggs.tsx` | Konami confetti + Parth sticker |
| Modify | `src/app/globals.css` | Add `@keyframes` + `.flc-pill` + `.flc-sticker-in` CSS |
| Modify | `src/app/languages/page.tsx` | Add `<LanguageFamilyTree />` above cards grid |
| Modify | `src/app/layout.tsx` | Add `<EasterEggs />` |
| Move   | `parth-sticker.png` → `public/easter-eggs/parth-sticker.png` | Static asset |

---

## Task 1: Move asset and add CSS keyframes

**Files:**
- Move: `parth-sticker.png` → `public/easter-eggs/parth-sticker.png`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create the easter-eggs asset folder and move the image**

```bash
mkdir -p public/easter-eggs
mv parth-sticker.png public/easter-eggs/parth-sticker.png
```

Verify: `ls public/easter-eggs/` should show `parth-sticker.png`.

- [ ] **Step 2: Add animation keyframes and CSS classes to globals.css**

Append at the end of `src/app/globals.css`:

```css
/* ── Easter egg: floating language pills ── */
@keyframes flc-float-up {
  0%   { transform: translateY(0) rotate(var(--pill-tilt)) scale(0.6); opacity: 0; }
  8%   { opacity: 1; transform: translateY(-40px) rotate(var(--pill-tilt)) scale(1.05); }
  85%  { opacity: 1; }
  100% { transform: translateY(var(--pill-travel)) rotate(var(--pill-end-tilt)) scale(0.85); opacity: 0; }
}
.flc-pill {
  position: absolute;
  padding: 5px 13px;
  border-radius: 999px;
  font-family: var(--font-heading), serif;
  font-size: 13px;
  font-weight: 600;
  white-space: nowrap;
  pointer-events: none;
  animation: flc-float-up var(--pill-duration) ease-in-out forwards;
  box-shadow: 0 2px 14px rgba(20, 90, 98, 0.3);
}

/* ── Easter egg: parth sticker ── */
@keyframes flc-sticker-in {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes flc-sticker-out {
  from { opacity: 1; transform: scale(1); }
  to   { opacity: 0; transform: scale(0.9); }
}
```

- [ ] **Step 3: Commit**

```bash
git add public/easter-eggs/parth-sticker.png src/app/globals.css
git commit -m "feat: add easter egg assets and CSS keyframes"
```

---

## Task 2: Extract and test key-matching logic

**Files:**
- Create: `src/lib/easter-eggs.ts`
- Create: `src/lib/easter-eggs.test.ts`

- [ ] **Step 1: Write the failing tests first**

Create `src/lib/easter-eggs.test.ts`:

```ts
import { describe, it, expect } from 'vitest'
import { matchesKonami, matchesParth, KONAMI_SEQUENCE } from './easter-eggs'

describe('KONAMI_SEQUENCE', () => {
  it('has 8 elements', () => {
    expect(KONAMI_SEQUENCE).toHaveLength(8)
  })
})

describe('matchesKonami', () => {
  it('returns true when buffer tail matches the full sequence', () => {
    expect(matchesKonami([...KONAMI_SEQUENCE])).toBe(true)
  })

  it('returns true when buffer has extra keys before the sequence', () => {
    expect(matchesKonami(['ArrowDown', 'ArrowDown', ...KONAMI_SEQUENCE])).toBe(true)
  })

  it('returns false when buffer is shorter than sequence', () => {
    expect(matchesKonami(KONAMI_SEQUENCE.slice(0, 7))).toBe(false)
  })

  it('returns false when last key is wrong', () => {
    const wrong = [...KONAMI_SEQUENCE.slice(0, 7), 'ArrowUp']
    expect(matchesKonami(wrong)).toBe(false)
  })

  it('returns false for empty buffer', () => {
    expect(matchesKonami([])).toBe(false)
  })
})

describe('matchesParth', () => {
  it('returns true for exact match', () => {
    expect(matchesParth('parth')).toBe(true)
  })

  it('returns true when text ends with parth', () => {
    expect(matchesParth('helloparth')).toBe(true)
  })

  it('is case-insensitive', () => {
    expect(matchesParth('PARTH')).toBe(true)
    expect(matchesParth('Parth')).toBe(true)
    expect(matchesParth('PaRtH')).toBe(true)
  })

  it('returns false when parth is not at the end', () => {
    expect(matchesParth('parthello')).toBe(false)
  })

  it('returns false for unrelated text', () => {
    expect(matchesParth('hello')).toBe(false)
  })

  it('returns false for empty string', () => {
    expect(matchesParth('')).toBe(false)
  })
})
```

- [ ] **Step 2: Run tests to confirm they fail**

```bash
npx vitest run src/lib/easter-eggs.test.ts
```

Expected: FAIL — `Cannot find module './easter-eggs'`

- [ ] **Step 3: Implement the module**

Create `src/lib/easter-eggs.ts`:

```ts
export const KONAMI_SEQUENCE = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
] as const

export function matchesKonami(buffer: string[]): boolean {
  if (buffer.length < KONAMI_SEQUENCE.length) return false
  const tail = buffer.slice(-KONAMI_SEQUENCE.length)
  return tail.every((key, i) => key === KONAMI_SEQUENCE[i])
}

export function matchesParth(buffer: string): boolean {
  return buffer.toLowerCase().endsWith('parth')
}
```

- [ ] **Step 4: Run tests to confirm they pass**

```bash
npx vitest run src/lib/easter-eggs.test.ts
```

Expected: all 11 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/easter-eggs.ts src/lib/easter-eggs.test.ts
git commit -m "feat: add easter egg key-matching logic with tests"
```

---

## Task 3: Build EasterEggs component

**Files:**
- Create: `src/components/layout/EasterEggs.tsx`

- [ ] **Step 1: Create the component**

Create `src/components/layout/EasterEggs.tsx`:

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { matchesKonami, matchesParth } from '@/lib/easter-eggs'

interface Pill {
  id: number
  text: string
  bg: string
  color: string
  x: number
  tilt: number
  endTilt: number
  duration: number
  delay: number
  travel: number
}

const PILL_LANGS = [
  { text: 'Español',  bg: '#145a62', color: '#ffffff' },
  { text: 'Français', bg: '#1d7a87', color: '#ffffff' },
  { text: '日本語',   bg: '#0f1f21', color: '#f0f7f8' },
  { text: 'Deutsch',  bg: '#145a62', color: '#ffffff' },
  { text: 'Italiano', bg: '#1d7a87', color: '#ffffff' },
]

export default function EasterEggs() {
  const [pills, setPills] = useState<Pill[]>([])
  const [showSticker, setShowSticker] = useState(false)
  const arrowBufRef = useRef<string[]>([])
  const textBufRef = useRef<string>('')
  const konamiCoolingRef = useRef(false)
  const stickerCoolingRef = useRef(false)
  const pillCounterRef = useRef(0)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key.startsWith('Arrow')) {
        arrowBufRef.current = [...arrowBufRef.current, e.key].slice(-8)
        if (!konamiCoolingRef.current && matchesKonami(arrowBufRef.current)) {
          konamiCoolingRef.current = true
          arrowBufRef.current = []
          spawnPills()
          setTimeout(() => { konamiCoolingRef.current = false }, 5700)
        }
        return
      }
      if (e.key.length === 1 && /[a-zA-Z]/.test(e.key)) {
        textBufRef.current = (textBufRef.current + e.key).slice(-10)
        if (!stickerCoolingRef.current && matchesParth(textBufRef.current)) {
          stickerCoolingRef.current = true
          textBufRef.current = ''
          setShowSticker(true)
          setTimeout(() => {
            setShowSticker(false)
            setTimeout(() => { stickerCoolingRef.current = false }, 400)
          }, 3000)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function spawnPills() {
    const vw = window.innerWidth
    const vh = window.innerHeight
    const newPills: Pill[] = Array.from({ length: 60 }, (_, i) => {
      const lang = PILL_LANGS[i % PILL_LANGS.length]
      return {
        id: pillCounterRef.current++,
        ...lang,
        x: Math.random() * Math.max(vw - 120, 0),
        tilt: Math.random() * 24 - 12,
        endTilt: Math.random() * 24 - 12,
        duration: 3.2 + Math.random() * 1.8,
        delay: i * 0.045,
        travel: vh + 80 + Math.random() * 60,
      }
    })
    setPills(newPills)
    setTimeout(() => setPills([]), 5700)
  }

  return (
    <>
      {pills.length > 0 && (
        <div
          aria-hidden="true"
          style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}
        >
          {pills.map(pill => (
            <div
              key={pill.id}
              className="flc-pill"
              style={{
                background: pill.bg,
                color: pill.color,
                left: pill.x,
                bottom: 10,
                '--pill-tilt': `${pill.tilt}deg`,
                '--pill-end-tilt': `${pill.endTilt}deg`,
                '--pill-duration': `${pill.duration}s`,
                '--pill-travel': `-${pill.travel}px`,
                animationDelay: `${pill.delay}s`,
              } as React.CSSProperties}
            >
              {pill.text}
            </div>
          ))}
        </div>
      )}

      {showSticker && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 9998,
            pointerEvents: 'none',
            animation: 'flc-sticker-in 0.3s ease-out forwards',
          }}
        >
          <Image
            src="/easter-eggs/parth-sticker.png"
            alt=""
            width={180}
            height={180}
            style={{ objectFit: 'contain' }}
          />
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/layout/EasterEggs.tsx
git commit -m "feat: add EasterEggs component (Konami confetti + Parth sticker)"
```

---

## Task 4: Integrate EasterEggs into layout

**Files:**
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Add EasterEggs to layout.tsx**

In `src/app/layout.tsx`, add the import and component alongside `CursorTrail`:

```tsx
import EasterEggs from '@/components/layout/EasterEggs'
```

Then inside `<body>`, after `<CursorTrail />`:

```tsx
<SmoothScroll />
<CursorTrail />
<EasterEggs />          {/* ← add this line */}
<Navbar />
```

- [ ] **Step 2: Verify the dev server starts without errors**

```bash
npm run dev
```

Open `http://localhost:3000`. Press ↑↑↓↓←→←→ — language pills should fly up the screen. Type `parth` — sticker should appear bottom-right for 3 seconds.

- [ ] **Step 3: Commit**

```bash
git add src/app/layout.tsx
git commit -m "feat: register EasterEggs component in root layout"
```

---

## Task 5: Build LanguageFamilyTree component

**Files:**
- Create: `src/components/languages/LanguageFamilyTree.tsx`

- [ ] **Step 1: Create the component**

Create `src/components/languages/LanguageFamilyTree.tsx`:

```tsx
'use client'

import { useRouter } from 'next/navigation'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

// ── Node data ──────────────────────────────────────────────────────────────
type NodeShape = { cx: number; cy: number } & (
  | { shape: 'circle'; r: number }
  | { shape: 'ellipse'; rx: number; ry: number }
)

type NodeKind = 'root' | 'family' | 'context-family' | 'branch' | 'context-branch' | 'flc' | 'context'

interface TreeNodeDef extends NodeShape {
  id: string
  kind: NodeKind
  label: string
  line2?: string
  emoji?: string
  symbol?: string
  slug?: string
}

const NODES: TreeNodeDef[] = [
  { id: 'root',         kind: 'root',           label: 'World',        line2: 'Languages', cx: 440, cy: 24,  shape: 'circle',  r: 26 },

  { id: 'ie',           kind: 'family',         label: 'Indo-European',                    cx: 240, cy: 108, shape: 'ellipse', rx: 50, ry: 18 },
  { id: 'japonic',      kind: 'family',         label: 'Japonic',                          cx: 610, cy: 108, shape: 'ellipse', rx: 34, ry: 16 },
  { id: 'koreanic',     kind: 'context-family', label: 'Koreanic',                         cx: 760, cy: 108, shape: 'ellipse', rx: 34, ry: 16 },
  { id: 'austronesian', kind: 'context-family', label: 'Austronesian',                     cx: 920, cy: 108, shape: 'ellipse', rx: 42, ry: 16 },

  { id: 'romance',  kind: 'branch',         label: 'Romance',  cx: 100, cy: 186, shape: 'ellipse', rx: 30, ry: 14 },
  { id: 'germanic', kind: 'branch',         label: 'Germanic', cx: 260, cy: 186, shape: 'ellipse', rx: 32, ry: 14 },
  { id: 'slavic',   kind: 'context-branch', label: 'Slavic',   cx: 400, cy: 186, shape: 'ellipse', rx: 28, ry: 14 },

  { id: 'spanish',    kind: 'flc',     label: 'Spanish',    emoji: '🇪🇸', slug: 'spanish',    cx: 30,  cy: 264, shape: 'circle', r: 20 },
  { id: 'french',     kind: 'flc',     label: 'French',     emoji: '🇫🇷', slug: 'french',     cx: 78,  cy: 264, shape: 'circle', r: 20 },
  { id: 'italian',    kind: 'flc',     label: 'Italian',    emoji: '🇮🇹', slug: 'italian',    cx: 126, cy: 264, shape: 'circle', r: 20 },
  { id: 'german',     kind: 'flc',     label: 'German',     emoji: '🇩🇪', slug: 'german',     cx: 258, cy: 264, shape: 'circle', r: 20 },
  { id: 'japanese',   kind: 'flc',     label: 'Japanese',   emoji: '🇯🇵', slug: 'japanese',   cx: 594, cy: 264, shape: 'circle', r: 20 },

  { id: 'portuguese', kind: 'context', label: 'Portuguese', emoji: '🇵🇹', cx: 172, cy: 264, shape: 'circle', r: 16 },
  { id: 'romanian',   kind: 'context', label: 'Romanian',   emoji: '🇷🇴', cx: 218, cy: 264, shape: 'circle', r: 16 },
  { id: 'dutch',      kind: 'context', label: 'Dutch',      emoji: '🇳🇱', cx: 306, cy: 264, shape: 'circle', r: 16 },
  { id: 'english',    kind: 'context', label: 'English',    emoji: '🇬🇧', cx: 350, cy: 264, shape: 'circle', r: 16 },
  { id: 'swedish',    kind: 'context', label: 'Swedish',    emoji: '🇸🇪', cx: 394, cy: 264, shape: 'circle', r: 16 },
  { id: 'russian',    kind: 'context', label: 'Russian',    emoji: '🇷🇺', cx: 438, cy: 264, shape: 'circle', r: 16 },
  { id: 'polish',     kind: 'context', label: 'Polish',     emoji: '🇵🇱', cx: 482, cy: 264, shape: 'circle', r: 16 },
  { id: 'czech',      kind: 'context', label: 'Czech',      emoji: '🇨🇿', cx: 526, cy: 264, shape: 'circle', r: 16 },
  { id: 'ryukyuan',   kind: 'context', label: 'Ryukyuan',   symbol: '琉球', cx: 638, cy: 264, shape: 'circle', r: 16 },
  { id: 'korean',     kind: 'context', label: 'Korean',     emoji: '🇰🇷', cx: 760, cy: 264, shape: 'circle', r: 16 },
  { id: 'malay',      kind: 'context', label: 'Malay',      emoji: '🇲🇾', cx: 858, cy: 264, shape: 'circle', r: 16 },
  { id: 'indonesian', kind: 'context', label: 'Indonesian', emoji: '🇮🇩', cx: 912, cy: 264, shape: 'circle', r: 16 },
  { id: 'filipino',   kind: 'context', label: 'Filipino',   emoji: '🇵🇭', cx: 964, cy: 264, shape: 'circle', r: 16 },
]

const EDGES: { from: string; to: string; dashed: boolean }[] = [
  { from: 'root', to: 'ie',           dashed: false },
  { from: 'root', to: 'japonic',      dashed: false },
  { from: 'root', to: 'koreanic',     dashed: true  },
  { from: 'root', to: 'austronesian', dashed: true  },

  { from: 'ie', to: 'romance',  dashed: false },
  { from: 'ie', to: 'germanic', dashed: false },
  { from: 'ie', to: 'slavic',   dashed: true  },

  { from: 'romance', to: 'spanish',    dashed: false },
  { from: 'romance', to: 'french',     dashed: false },
  { from: 'romance', to: 'italian',    dashed: false },
  { from: 'romance', to: 'portuguese', dashed: true  },
  { from: 'romance', to: 'romanian',   dashed: true  },

  { from: 'germanic', to: 'german',  dashed: false },
  { from: 'germanic', to: 'dutch',   dashed: true  },
  { from: 'germanic', to: 'english', dashed: true  },
  { from: 'germanic', to: 'swedish', dashed: true  },

  { from: 'slavic', to: 'russian', dashed: true },
  { from: 'slavic', to: 'polish',  dashed: true },
  { from: 'slavic', to: 'czech',   dashed: true },

  { from: 'japonic', to: 'japanese',  dashed: false },
  { from: 'japonic', to: 'ryukyuan',  dashed: true  },

  { from: 'koreanic',     to: 'korean',     dashed: true },
  { from: 'austronesian', to: 'malay',      dashed: true },
  { from: 'austronesian', to: 'indonesian', dashed: true },
  { from: 'austronesian', to: 'filipino',   dashed: true },
]

// ── Helpers ─────────────────────────────────────────────────────────────────
const nodeById = new Map(NODES.map(n => [n.id, n]))

function nodeRadius(n: TreeNodeDef): number {
  return n.shape === 'circle' ? n.r : n.ry
}

function edgePath(fromId: string, toId: string): string {
  const a = nodeById.get(fromId)!
  const b = nodeById.get(toId)!
  const x1 = a.cx, y1 = a.cy + nodeRadius(a)
  const x2 = b.cx, y2 = b.cy - nodeRadius(b)
  const mid = (y1 + y2) / 2
  return `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`
}

// ── Framer Motion variants ───────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden:  { opacity: 0, scale: 0.7 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: 'easeOut' as const } },
}

// ── Node renderer ────────────────────────────────────────────────────────────
// onNavigate is passed down from LanguageFamilyTree so router.push lives in
// the parent client component — no extra hook call per node.
function TreeNodeEl({
  node,
  onNavigate,
}: {
  node: TreeNodeDef
  onNavigate: (slug: string) => void
}) {
  const isFlc     = node.kind === 'flc'
  const isContext = node.kind === 'context' || node.kind === 'context-family' || node.kind === 'context-branch'
  const isBranch  = node.kind === 'branch'  || node.kind === 'context-branch'
  const isFamily  = node.kind === 'family'  || node.kind === 'context-family'
  const isRoot    = node.kind === 'root'

  const shapeEl = node.shape === 'circle'
    ? <circle cx={node.cx} cy={node.cy} r={node.r}
        fill={isFlc || isRoot ? '#145a62' : '#0f2a30'}
        stroke={isContext ? '#445' : '#1d7a87'}
        strokeWidth={isFlc || isRoot ? 2 : 1.5}
        strokeDasharray={isContext ? '3 2' : undefined}
      />
    : <ellipse cx={node.cx} cy={node.cy} rx={node.rx} ry={node.ry}
        fill='#0f2a30'
        stroke={isContext ? '#445' : '#1d7a87'}
        strokeWidth={isContext ? 1.2 : 1.5}
        strokeDasharray={isContext ? '4 3' : undefined}
      />

  // One clear branch per node kind — no duplicate text elements
  let content: React.ReactNode
  if (isRoot) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy - 4} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={0.9}>{node.label}</text>
        {node.line2 && <text x={node.cx} y={node.cy + 7} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={0.9}>{node.line2}</text>}
      </>
    )
  } else if (isFamily) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy + 4} textAnchor="middle" fontSize={8} fill="#f0f7f8" opacity={isContext ? 0.5 : 0.85}>{node.label}</text>
        {node.id === 'japonic' && <text x={node.cx} y={node.cy + 14} textAnchor="middle" fontSize={7} fill="#f0f7f8" opacity={0.3} fontStyle="italic">isolate</text>}
      </>
    )
  } else if (isBranch) {
    content = (
      <>
        {shapeEl}
        <text x={node.cx} y={node.cy + 4} textAnchor="middle" fontSize={8} fill={isContext ? '#f0f7f8' : '#1d7a87'} opacity={isContext ? 0.4 : 1}>{node.label}</text>
      </>
    )
  } else {
    // flc or context leaf
    const r = nodeRadius(node)
    const emojiSize = r > 18 ? 14 : 12
    content = (
      <>
        {shapeEl}
        {node.emoji  && <text x={node.cx} y={node.cy - 2} textAnchor="middle" fontSize={emojiSize} opacity={isContext ? 0.5 : 1}>{node.emoji}</text>}
        {node.symbol && <text x={node.cx} y={node.cy - 2} textAnchor="middle" fontSize={10} fill="#f0f7f8" opacity={0.4}>{node.symbol}</text>}
        <text x={node.cx} y={node.cy + r - 3} textAnchor="middle" fontSize={6.5} fill="#f0f7f8" opacity={isContext ? 0.4 : 0.9}>{node.label}</text>
      </>
    )
  }

  // FLC nodes are clickable — use onClick + keyboard handler (no <Link> inside SVG)
  if (isFlc && node.slug) {
    return (
      <motion.g
        variants={itemVariants}
        style={{ cursor: 'pointer' }}
        whileHover={{ filter: 'drop-shadow(0 0 8px #1d7a87)' }}
        onClick={() => onNavigate(node.slug!)}
        onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && onNavigate(node.slug!)}
        tabIndex={0}
        role="link"
        aria-label={`Explore ${node.label}`}
      >
        {content}
      </motion.g>
    )
  }

  return (
    <motion.g variants={itemVariants} opacity={isContext ? 0.45 : 1}>
      {content}
    </motion.g>
  )
}

// ── Component ────────────────────────────────────────────────────────────────
export default function LanguageFamilyTree() {
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ background: '#0f1f21' }} className="py-16 px-4">
      <div className="text-center mb-8">
        <p className="font-body text-xs uppercase tracking-widest text-white/40 mb-1">Language Origins</p>
        <h2 className="font-heading text-3xl font-semibold" style={{ color: '#f0f7f8' }}>
          Family Tree
        </h2>
      </div>

      <div ref={ref} className="overflow-x-auto">
        <svg
          width={1020}
          height={360}
          viewBox="0 0 1020 360"
          style={{ display: 'block', margin: '0 auto', minWidth: 1020 }}
          fontFamily="Georgia, serif"
        >
          <motion.g
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={containerVariants}
          >
            {/* Edges rendered beneath nodes */}
            {EDGES.map(edge => (
              <motion.path
                key={`${edge.from}-${edge.to}`}
                d={edgePath(edge.from, edge.to)}
                stroke={edge.dashed ? '#555' : '#1d7a87'}
                strokeWidth={edge.dashed ? 1 : 1.5}
                strokeDasharray={edge.dashed ? '4 3' : undefined}
                fill="none"
                opacity={edge.dashed ? 0.35 : 0.5}
                variants={itemVariants}
              />
            ))}

            {/* Nodes */}
            {NODES.map(node => (
              <TreeNodeEl
                key={node.id}
                node={node}
                onNavigate={slug => router.push(`/languages/${slug}`)}
              />
            ))}

            {/* Legend */}
            <motion.g variants={itemVariants}>
              <circle cx={300} cy={330} r={7} fill="#145a62" stroke="#1d7a87" strokeWidth={1.5}/>
              <text x={313} y={334} fontSize={8} fill="#f0f7f8" opacity={0.65}>FLC taught — click to explore</text>
              <circle cx={530} cy={330} r={7} fill="#0f2a30" stroke="#445" strokeWidth={1.2} strokeDasharray="3 2"/>
              <text x={543} y={334} fontSize={8} fill="#f0f7f8" opacity={0.4}>Related language — context only</text>
            </motion.g>
          </motion.g>
        </svg>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Run the TypeScript compiler to check for errors**

```bash
npm run build 2>&1 | head -40
```

Fix any type errors before continuing. Common issues:
- `Link` wrapping SVG `motion.g`: if Next.js complains, wrap the `<Link>` in a `<g>` instead and use `onClick` + `useRouter` for navigation.
- `framer-motion` SVG types: if `motion.g` or `motion.path` types fail, import `{ motion }` from `'framer-motion'` and ensure version supports SVG (it does from v6+).

- [ ] **Step 3: Commit**

```bash
git add src/components/languages/LanguageFamilyTree.tsx
git commit -m "feat: add LanguageFamilyTree SVG component with Framer Motion entrance"
```

---

## Task 6: Integrate tree into languages page

**Files:**
- Modify: `src/app/languages/page.tsx`

- [ ] **Step 1: Add LanguageFamilyTree above the cards grid**

Replace the contents of `src/app/languages/page.tsx` with:

```tsx
import type { Metadata } from 'next'
import { getLanguages } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'
import LanguageFamilyTree from '@/components/languages/LanguageFamilyTree'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()

  return (
    <div>
      <LanguageFamilyTree />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeading
          title="Our Languages"
          subtitle="Explore Spanish, French, Japanese, German, and Italian — with study materials, scholarships, and interactive quizzes."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {languages.map(language => (
            <LanguageCard key={language.id} language={language} />
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Run the dev server and verify visually**

```bash
npm run dev
```

Open `http://localhost:3000/languages`. Verify:
- Dark family tree section appears above the language cards
- Scroll the page — tree animates in when it enters the viewport
- Hover over Spanish / French / Italian / German / Japanese nodes — they glow
- Click a teal language node — navigates to the correct `/languages/[slug]` page
- Grey context nodes are not clickable
- Tree section is horizontally scrollable on narrow viewports

- [ ] **Step 3: Run the full test suite**

```bash
npm test
```

Expected: all tests PASS (the tree adds no testable logic beyond what's already covered).

- [ ] **Step 4: Commit**

```bash
git add src/app/languages/page.tsx
git commit -m "feat: add language family tree section to /languages page"
```

---

## Done ✓

All features are live:
- `/languages` — Language Family Tree at the top, stagger-animates in on scroll, FLC nodes link to language pages
- Any page — ↑↑↓↓←→←→ triggers 60 language pill confetti flying full screen height
- Any page — type `parth` triggers the sticker in the bottom-right corner for 3 seconds
