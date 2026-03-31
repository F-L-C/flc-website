# Honeycomb Member Page Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the square-card member grid with an interactive honeycomb layout where hexes expand in place with a pressure effect, photo cycling on hover, and language labels along hex side faces.

**Architecture:** Three new components — `src/lib/members.ts` (pure utilities), `HexCell.tsx` (single hex: photo, labels, animations), `HiveGrid.tsx` (layout + state) — replace the deleted `MemberCard.tsx`. `MembersFilter.tsx` is updated to drive a batch-year filter and render `HiveGrid`.

**Tech Stack:** React 19, Next.js 16.2.1, Framer Motion (already installed), Tailwind CSS v4, TypeScript, Vitest.

---

## File Map

| Action | File | Responsibility |
|--------|------|----------------|
| Create | `src/lib/members.ts` | Pure utilities: adjacency map, year filter, side-label slot assignment |
| Create | `src/lib/members.test.ts` | Unit tests for the above utilities |
| Create | `src/components/members/HexCell.tsx` | Single hexagon: clip-path shape, photo, name, side labels, hover cycling, expand animation |
| Create | `src/components/members/HiveGrid.tsx` | Honeycomb layout (3–3–2 / 2–2–2–2), active-state management, responsive breakpoint hook |
| Modify | `src/components/members/MembersFilter.tsx` | Replace language pills with batch-year pills; render `HiveGrid` |
| Modify | `src/app/members/page.tsx` | Remove `getLanguages()`, update subtitle |
| Modify | `src/app/globals.css` | Remove `.member-card-*` CSS classes |
| Delete | `src/components/members/MemberCard.tsx` | Replaced by `HexCell` + `HiveGrid` |

---

## Task 1 — Pure utilities + tests

**Files:**
- Create: `src/lib/members.ts`
- Create: `src/lib/members.test.ts`

- [ ] **Step 1: Create `src/lib/members.ts`**

```ts
// src/lib/members.ts
import type { Member } from './types'

/** Adjacency map for the 3-3-2 honeycomb grid (8 members, indices 0–7).
 *  Row 1: 0,1,2  |  Row 2 (offset): 3,4,5  |  Row 3: 6,7
 */
export const ADJACENCY: Record<number, number[]> = {
  0: [1, 3, 4],
  1: [0, 2, 3, 4, 5],
  2: [1, 4, 5],
  3: [0, 1, 4, 6, 7],
  4: [0, 1, 2, 3, 5, 6, 7],
  5: [1, 2, 4, 7],
  6: [3, 4, 7],
  7: [3, 4, 5, 6],
}

/** Returns sorted unique joinedYear values from a member list. */
export function getUniqueYears(members: Member[]): number[] {
  return [...new Set(members.map(m => m.joinedYear))].sort((a, b) => a - b)
}

/**
 * Returns the text for each side-label slot in order:
 *   [0] lower-left (\), [1] upper-left (/), [2] top (—)
 * Slots with no language are null.
 */
export function getSideLabelSlots(languages: string[]): [string | null, string | null, string | null] {
  return [languages[0] ?? null, languages[1] ?? null, languages[2] ?? null]
}
```

- [ ] **Step 2: Write `src/lib/members.test.ts`**

```ts
// src/lib/members.test.ts
import { describe, it, expect } from 'vitest'
import { getUniqueYears, getSideLabelSlots, ADJACENCY } from './members'
import type { Member } from './types'

const stub = (year: number): Member => ({
  id: `m-${year}`,
  name: 'Test',
  photo: '/img.png',
  gifPhoto: '/img.gif',
  role: 'General Member',
  languages: [],
  bio: '',
  funFact: '',
  joinedYear: year,
})

describe('getUniqueYears', () => {
  it('returns sorted unique years', () => {
    const members = [stub(2022), stub(2021), stub(2022), stub(2024)]
    expect(getUniqueYears(members)).toEqual([2021, 2022, 2024])
  })
  it('returns empty array for empty input', () => {
    expect(getUniqueYears([])).toEqual([])
  })
})

describe('getSideLabelSlots', () => {
  it('fills slots left-to-right, nulls for missing', () => {
    expect(getSideLabelSlots(['french'])).toEqual(['french', null, null])
    expect(getSideLabelSlots(['french', 'italian'])).toEqual(['french', 'italian', null])
    expect(getSideLabelSlots(['a', 'b', 'c'])).toEqual(['a', 'b', 'c'])
  })
  it('handles empty array', () => {
    expect(getSideLabelSlots([])).toEqual([null, null, null])
  })
})

describe('ADJACENCY', () => {
  it('all 8 nodes are present', () => {
    expect(Object.keys(ADJACENCY)).toHaveLength(8)
  })
  it('adjacency is symmetric', () => {
    for (const [idxStr, neighbours] of Object.entries(ADJACENCY)) {
      const idx = Number(idxStr)
      for (const n of neighbours) {
        expect(ADJACENCY[n]).toContain(idx)
      }
    }
  })
})
```

- [ ] **Step 3: Run tests — expect PASS**

```bash
npx vitest run src/lib/members.test.ts
```

Expected: 3 describe blocks, all pass.

- [ ] **Step 4: Commit**

```bash
git add src/lib/members.ts src/lib/members.test.ts
git commit -m "feat: add honeycomb member utilities (adjacency, year filter, side labels)"
```

---

## Task 2 — HexCell: base shape + photo

**Files:**
- Create: `src/components/members/HexCell.tsx`

- [ ] **Step 1: Create `HexCell.tsx` with static hex + photo**

```tsx
// src/components/members/HexCell.tsx
'use client'

import Image from 'next/image'
import type { Member } from '@/lib/types'

export interface HexCellProps {
  member: Member
  index: number
  isActive: boolean
  isNeighbour: boolean
  isDimmed: boolean          // batch-year filter mismatch
  hexSize: number            // px — driven by parent based on breakpoint & state
  onActivate: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

export default function HexCell({ member, hexSize, isDimmed, onActivate, index, isActive }: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)

  return (
    <div
      style={{
        width: w,
        height: h,
        clipPath: HEX_CLIP,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        opacity: isDimmed ? 0.3 : 1,
        transition: 'opacity 0.4s ease',
      }}
      onClick={() => onActivate(isActive ? null : index)}
    >
      {/* Photo */}
      <Image
        src={member.photo}
        alt={member.name}
        fill
        className="object-cover"
        sizes={`${hexSize}px`}
      />
      {/* Dark overlay so name is readable */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,31,33,0.35)' }} />
      {/* Name */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none',
      }}>
        <span className="font-heading text-white font-semibold" style={{ fontSize: hexSize * 0.115, textAlign: 'center', lineHeight: 1.2, padding: '0 12%' }}>
          {member.name.split(' ')[0]}
        </span>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/HexCell.tsx
git commit -m "feat: HexCell base hex shape with photo and name"
```

---

## Task 3 — HexCell: language side labels

**Files:**
- Modify: `src/components/members/HexCell.tsx`

- [ ] **Step 1: Add side labels to HexCell**

Add the import and `SideLabel` component. Replace the file content:

```tsx
// src/components/members/HexCell.tsx
'use client'

import Image from 'next/image'
import type { Member } from '@/lib/types'
import { getSideLabelSlots } from '@/lib/members'

export interface HexCellProps {
  member: Member
  index: number
  isActive: boolean
  isNeighbour: boolean
  isDimmed: boolean
  hexSize: number
  onActivate: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

/**
 * Side label positions (as % of hex dimensions) and rotations.
 * Computed from the hex geometry:
 *   lower-left side midpoint inward ~10px → (17.5%, 71%)  rotate(60deg)
 *   upper-left side midpoint inward ~10px → (17.5%, 29%)  rotate(-60deg)
 *   top side midpoint inward ~10px        → (50%, 8%)     rotate(0deg)
 */
const LABEL_SLOTS = [
  { left: '17.5%', top: '71%', rotate: '60deg' },   // lower-left  (\)
  { left: '17.5%', top: '29%', rotate: '-60deg' },   // upper-left  (/)
  { left: '50%',   top: '8%',  rotate: '0deg'   },   // top          (—)
] as const

export default function HexCell({ member, hexSize, isDimmed, onActivate, index, isActive }: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
  const slots = getSideLabelSlots(member.languages)

  return (
    <div
      style={{
        width: w,
        height: h,
        clipPath: HEX_CLIP,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        opacity: isDimmed ? 0.3 : 1,
        transition: 'opacity 0.4s ease',
      }}
      onClick={() => onActivate(isActive ? null : index)}
    >
      {/* Photo */}
      <Image
        src={member.photo}
        alt={member.name}
        fill
        className="object-cover"
        sizes={`${hexSize}px`}
      />
      {/* Dark overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(15,31,33,0.35)' }} />

      {/* Language side labels */}
      {!isActive && slots.map((lang, i) => lang && (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: LABEL_SLOTS[i].left,
            top: LABEL_SLOTS[i].top,
            transform: `translate(-50%, -50%) rotate(${LABEL_SLOTS[i].rotate})`,
            fontSize: Math.max(6, hexSize * 0.082),
            fontWeight: 800,
            letterSpacing: '0.6px',
            textTransform: 'uppercase',
            color: 'rgba(168,213,220,0.9)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 5,
            lineHeight: 1,
          }}
        >
          {lang}
        </span>
      ))}

      {/* Name */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none', zIndex: 2,
      }}>
        <span className="font-heading text-white font-semibold" style={{ fontSize: hexSize * 0.115, textAlign: 'center', lineHeight: 1.2, padding: '0 12%' }}>
          {member.name.split(' ')[0]}
        </span>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/HexCell.tsx
git commit -m "feat: add language side labels to HexCell"
```

---

## Task 4 — HexCell: hover photo cycling + neighbour dim

**Files:**
- Modify: `src/components/members/HexCell.tsx`

- [ ] **Step 1: Add hover state and photo cycle to HexCell**

Replace file with the full version including hover:

```tsx
// src/components/members/HexCell.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import type { Member } from '@/lib/types'
import { getSideLabelSlots } from '@/lib/members'

export interface HexCellProps {
  member: Member
  index: number
  isActive: boolean
  isNeighbour: boolean
  isDimmed: boolean
  hexSize: number
  onActivate: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

const LABEL_SLOTS = [
  { left: '17.5%', top: '71%', rotate: '60deg' },
  { left: '17.5%', top: '29%', rotate: '-60deg' },
  { left: '50%',   top: '8%',  rotate: '0deg'   },
] as const

export default function HexCell({ member, hexSize, isDimmed, onActivate, index, isActive, isNeighbour }: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
  const slots = getSideLabelSlots(member.languages)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Photo cycling on hover (stop cycling when expanded)
  useEffect(() => {
    if (isHovered && !isActive) {
      cycleRef.current = setInterval(() => {
        setPhotoIndex(i => (i + 1) % 2)
      }, 900)
    } else {
      if (cycleRef.current) clearInterval(cycleRef.current)
      setPhotoIndex(0)
    }
    return () => { if (cycleRef.current) clearInterval(cycleRef.current) }
  }, [isHovered, isActive])

  // Dim neighbours slightly on hover (managed by parent for click, but hover dim is local)
  const overlayOpacity = isNeighbour ? 0.55 : isHovered && !isActive ? 0 : 0.35

  return (
    <div
      style={{
        width: w,
        height: h,
        clipPath: HEX_CLIP,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        opacity: isDimmed ? 0.3 : 1,
        transition: 'opacity 0.4s ease, width 0.55s cubic-bezier(0.34,1.4,0.64,1), height 0.55s cubic-bezier(0.34,1.4,0.64,1)',
      }}
      onClick={() => onActivate(isActive ? null : index)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Base photo */}
      <Image
        src={member.photo}
        alt={member.name}
        fill
        className="object-cover"
        sizes={`${hexSize * 2}px`}
        style={{ opacity: photoIndex === 0 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }}
      />
      {/* Second photo (gifPhoto) */}
      <Image
        src={member.gifPhoto}
        alt={member.name}
        fill
        className="object-cover"
        sizes={`${hexSize * 2}px`}
        style={{ opacity: photoIndex === 1 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }}
      />
      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: `rgba(15,31,33,${overlayOpacity})`, transition: 'background 0.3s ease', zIndex: 2 }} />

      {/* Language side labels — hidden when active */}
      {!isActive && slots.map((lang, i) => lang && (
        <span
          key={i}
          style={{
            position: 'absolute',
            left: LABEL_SLOTS[i].left,
            top: LABEL_SLOTS[i].top,
            transform: `translate(-50%, -50%) rotate(${LABEL_SLOTS[i].rotate})`,
            fontSize: Math.max(6, hexSize * 0.082),
            fontWeight: 800,
            letterSpacing: '0.6px',
            textTransform: 'uppercase' as const,
            color: 'rgba(168,213,220,0.9)',
            whiteSpace: 'nowrap' as const,
            pointerEvents: 'none' as const,
            zIndex: 5,
            lineHeight: 1,
          }}
        >
          {lang}
        </span>
      ))}

      {/* Name (idle) */}
      {!isActive && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 6 }}>
          <span className="font-heading text-white font-semibold" style={{ fontSize: hexSize * 0.115, textAlign: 'center', lineHeight: 1.2, padding: '0 12%' }}>
            {member.name.split(' ')[0]}
          </span>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/HexCell.tsx
git commit -m "feat: add photo cycling on hover to HexCell"
```

---

## Task 5 — HexCell: expand animation + expanded content

**Files:**
- Modify: `src/components/members/HexCell.tsx`

- [ ] **Step 1: Add expanded content overlay to HexCell**

Replace the entire file with the final version that adds the expanded detail panel inside the hex:

```tsx
// src/components/members/HexCell.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Member } from '@/lib/types'
import { getSideLabelSlots } from '@/lib/members'

export interface HexCellProps {
  member: Member
  index: number
  isActive: boolean
  isNeighbour: boolean
  isDimmed: boolean
  hexSize: number
  onActivate: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

const LABEL_SLOTS = [
  { left: '17.5%', top: '71%', rotate: '60deg' },
  { left: '17.5%', top: '29%', rotate: '-60deg' },
  { left: '50%',   top: '8%',  rotate: '0deg'   },
] as const

export default function HexCell({ member, hexSize, isDimmed, onActivate, index, isActive, isNeighbour }: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
  const slots = getSideLabelSlots(member.languages)
  const [photoIndex, setPhotoIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isHovered && !isActive) {
      cycleRef.current = setInterval(() => setPhotoIndex(i => (i + 1) % 2), 900)
    } else {
      if (cycleRef.current) clearInterval(cycleRef.current)
      setPhotoIndex(0)
    }
    return () => { if (cycleRef.current) clearInterval(cycleRef.current) }
  }, [isHovered, isActive])

  const overlayOpacity = isNeighbour ? 0.6 : isHovered && !isActive ? 0.15 : 0.35

  return (
    <motion.div
      animate={{ width: w, height: h }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      style={{
        clipPath: HEX_CLIP,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        opacity: isDimmed ? 0.3 : 1,
        transition: 'opacity 0.4s ease, filter 0.4s ease',
        filter: isNeighbour ? 'blur(1.5px)' : 'none',
        zIndex: isActive ? 20 : 1,
      }}
      onClick={() => onActivate(isActive ? null : index)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Photos */}
      <Image src={member.photo} alt={member.name} fill className="object-cover" sizes={`${hexSize * 2}px`}
        style={{ opacity: photoIndex === 0 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />
      <Image src={member.gifPhoto} alt={member.name} fill className="object-cover" sizes={`${hexSize * 2}px`}
        style={{ opacity: photoIndex === 1 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />

      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: `rgba(15,31,33,${overlayOpacity})`, transition: 'background 0.3s ease', zIndex: 2 }} />

      {/* Side labels — hidden when active */}
      {!isActive && slots.map((lang, i) => lang && (
        <span key={i} style={{
          position: 'absolute',
          left: LABEL_SLOTS[i].left, top: LABEL_SLOTS[i].top,
          transform: `translate(-50%, -50%) rotate(${LABEL_SLOTS[i].rotate})`,
          fontSize: Math.max(6, hexSize * 0.082),
          fontWeight: 800, letterSpacing: '0.6px', textTransform: 'uppercase',
          color: 'rgba(168,213,220,0.9)', whiteSpace: 'nowrap', pointerEvents: 'none', zIndex: 5, lineHeight: 1,
        }}>
          {lang}
        </span>
      ))}

      {/* Idle: first name only */}
      {!isActive && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 6 }}>
          <span className="font-heading text-white font-semibold" style={{ fontSize: hexSize * 0.115, textAlign: 'center', lineHeight: 1.2, padding: '0 12%' }}>
            {member.name.split(' ')[0]}
          </span>
        </div>
      )}

      {/* Expanded: full detail */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.25 }}
          style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '8% 10%', gap: 4, pointerEvents: 'none', zIndex: 6 }}
        >
          <div style={{ width: hexSize * 0.32, height: hexSize * 0.32, borderRadius: '50%', border: '2px solid rgba(240,247,248,0.9)', overflow: 'hidden', flexShrink: 0, position: 'relative' }}>
            <Image src={member.photo} alt={member.name} fill className="object-cover" sizes={`${hexSize * 0.32}px`} />
          </div>
          <span className="font-heading text-white font-bold" style={{ fontSize: hexSize * 0.093, textAlign: 'center', lineHeight: 1.2 }}>
            {member.name}
          </span>
          <span className="font-body" style={{ fontSize: hexSize * 0.064, color: '#1d7a87', textAlign: 'center' }}>
            {member.role}
          </span>
          <span className="font-body" style={{ fontSize: hexSize * 0.058, color: 'rgba(168,213,220,0.9)', textAlign: 'center', lineHeight: 1.3 }}>
            {member.languages.join(' · ')}
          </span>
          <span className="font-body" style={{ fontSize: hexSize * 0.055, color: 'rgba(240,247,248,0.75)', textAlign: 'center', lineHeight: 1.35, fontStyle: 'italic', marginTop: 2 }}>
            "{member.funFact}"
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/HexCell.tsx
git commit -m "feat: add expand animation and detail overlay to HexCell"
```

---

## Task 6 — HiveGrid: layout + state

**Files:**
- Create: `src/components/members/HiveGrid.tsx`

- [ ] **Step 1: Create `HiveGrid.tsx`**

```tsx
// src/components/members/HiveGrid.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Member } from '@/lib/types'
import { ADJACENCY } from '@/lib/members'
import HexCell from './HexCell'

interface HiveGridProps {
  members: Member[]
  activeYear: number | null
}

type Breakpoint = 'desktop' | 'tablet' | 'mobile'

/** Pixel sizes per breakpoint per cell state */
const SIZES: Record<Breakpoint, { base: number; active: number; neighbour: number; other: number }> = {
  desktop: { base: 88,  active: 176, neighbour: 62, other: 72 },
  tablet:  { base: 68,  active: 136, neighbour: 48, other: 56 },
  mobile:  { base: 80,  active: 160, neighbour: 56, other: 68 },
}

/** Row arrangement: desktop = 3-3-2, mobile = 2-2-2-2 */
const ROWS: Record<'desktop' | 'tablet', number[][]> = {
  desktop: [[0, 1, 2], [3, 4, 5], [6, 7]],
  tablet:  [[0, 1, 2], [3, 4, 5], [6, 7]],
}
const MOBILE_ROWS: number[][] = [[0, 1], [2, 3], [4, 5], [6, 7]]

function useBreakpoint(): Breakpoint {
  const [bp, setBp] = useState<Breakpoint>('desktop')
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setBp(w < 480 ? 'mobile' : w < 768 ? 'tablet' : 'desktop')
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return bp
}

export default function HiveGrid({ members, activeYear }: HiveGridProps) {
  const [activeId, setActiveId] = useState<number | null>(null)
  const bp = useBreakpoint()
  const sizes = SIZES[bp]
  const rows = bp === 'mobile' ? MOBILE_ROWS : ROWS.desktop

  const handleActivate = useCallback((idx: number | null) => setActiveId(idx), [])

  // Esc to collapse
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveId(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const neighbours = activeId !== null ? new Set(ADJACENCY[activeId] ?? []) : new Set<number>()

  function hexSize(idx: number) {
    if (activeId === null) return sizes.base
    if (idx === activeId) return sizes.active
    if (neighbours.has(idx)) return sizes.neighbour
    return sizes.other
  }

  // Row spacing: vertical overlap = hexHeight * 0.27 (for proper honeycomb tessellation)
  const baseH = Math.round(sizes.base * 0.866)
  const rowOverlap = Math.round(baseH * 0.27)
  // Even row offset: half hex width + half gap (gap = 6px)
  const evenOffset = Math.round(sizes.base * 0.5 + 3)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        width: '100%',
        maxWidth: bp === 'mobile' ? 280 : bp === 'tablet' ? 600 : 900,
        margin: '0 auto',
        ...(bp !== 'mobile' && { aspectRatio: '16/9' }),
        overflow: 'hidden',
        justifyContent: 'center',
        padding: bp === 'mobile' ? '24px 0' : 0,
      }}
    >
      {rows.map((row, rowIdx) => (
        <div
          key={rowIdx}
          style={{
            display: 'flex',
            gap: 6,
            alignItems: 'center',
            marginTop: rowIdx === 0 ? 0 : -rowOverlap,
            marginLeft: rowIdx % 2 === 1 ? evenOffset : 0,
          }}
        >
          {row.map(idx => (
            <HexCell
              key={idx}
              member={members[idx]}
              index={idx}
              isActive={activeId === idx}
              isNeighbour={neighbours.has(idx)}
              isDimmed={activeYear !== null ? members[idx].joinedYear !== activeYear : false}
              hexSize={hexSize(idx)}
              onActivate={handleActivate}
            />
          ))}
        </div>
      ))}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/HiveGrid.tsx
git commit -m "feat: HiveGrid with honeycomb layout, expand state, responsive breakpoints"
```

---

## Task 7 — MembersFilter: batch-year pills + wire up HiveGrid

**Files:**
- Modify: `src/components/members/MembersFilter.tsx`

- [ ] **Step 1: Rewrite `MembersFilter.tsx`**

```tsx
// src/components/members/MembersFilter.tsx
'use client'

import { useState } from 'react'
import type { Member } from '@/lib/types'
import { getUniqueYears } from '@/lib/members'
import HiveGrid from './HiveGrid'

interface Props {
  members: Member[]
}

export default function MembersFilter({ members }: Props) {
  const [activeYear, setActiveYear] = useState<number | null>(null)
  const years = getUniqueYears(members)

  return (
    <div>
      {/* Batch-year filter pills */}
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter by batch year">
        <button
          onClick={() => setActiveYear(null)}
          className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${
            !activeYear ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'
          }`}
        >
          All
        </button>
        {years.map(year => (
          <button
            key={year}
            onClick={() => setActiveYear(activeYear === year ? null : year)}
            aria-pressed={activeYear === year}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${
              activeYear === year ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'
            }`}
          >
            {year}
          </button>
        ))}
      </div>

      <HiveGrid members={members} activeYear={activeYear} />
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/members/MembersFilter.tsx
git commit -m "feat: replace language filter with batch-year filter, wire up HiveGrid"
```

---

## Task 8 — Update page.tsx + remove MemberCard + clean globals.css

**Files:**
- Modify: `src/app/members/page.tsx`
- Modify: `src/app/globals.css`
- Delete: `src/components/members/MemberCard.tsx`

- [ ] **Step 1: Update `src/app/members/page.tsx`**

```tsx
// src/app/members/page.tsx
import type { Metadata } from 'next'
import { getMembers } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import MembersFilter from '@/components/members/MembersFilter'
import MembersBanner from '@/components/members/MembersBanner'

export const metadata: Metadata = { title: 'Members — FLC MITAOE' }

export default function MembersPage() {
  const members = getMembers()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <MembersBanner />
      <SectionHeading title="Meet the Club" subtitle="Hover to explore. Click to learn more." />
      <MembersFilter members={members} />
    </div>
  )
}
```

- [ ] **Step 2: Delete `MemberCard.tsx`**

```bash
rm src/components/members/MemberCard.tsx
```

- [ ] **Step 3: Remove `.member-card-*` CSS from `globals.css`**

Open `src/app/globals.css` and delete the block containing `.member-card-inner`, `.member-card-front`, `.member-card-back` (the 3D flip card CSS). Keep everything else.

- [ ] **Step 4: Run lint to confirm no dangling imports**

```bash
npm run lint
```

Expected: no errors referencing `MemberCard`.

- [ ] **Step 5: Commit**

```bash
git add src/app/members/page.tsx src/app/globals.css
git rm src/components/members/MemberCard.tsx
git commit -m "feat: wire up honeycomb members page, remove MemberCard"
```

---

## Task 9 — Mobile touch + final verification

**Files:**
- Modify: `src/components/members/HexCell.tsx`

- [ ] **Step 1: Add touch support to HexCell**

On touch devices, `onMouseEnter`/`onMouseLeave` don't fire. We use `onPointerEnter`/`onPointerLeave` instead (works for both mouse and touch), and ensure tapping works via the existing `onClick`.

In `HexCell.tsx`, replace `onMouseEnter` / `onMouseLeave` with `onPointerEnter` / `onPointerLeave`:

```tsx
// In the motion.div, replace:
onMouseEnter={() => setIsHovered(true)}
onMouseLeave={() => setIsHovered(false)}

// With:
onPointerEnter={() => setIsHovered(true)}
onPointerLeave={() => setIsHovered(false)}
```

This is the only change needed — tap fires `onClick`, which already handles expand/collapse.

- [ ] **Step 2: Build to confirm no TypeScript errors**

```bash
npm run build
```

Expected: clean build, no type errors.

- [ ] **Step 3: Start dev server and verify in browser**

```bash
npm run dev
```

Open `http://localhost:3000/members`. Check:
- [ ] Hexes render in 3–3–2 honeycomb layout
- [ ] Batch year pills show correct years; filtering dims non-matching hexes
- [ ] Hovering a hex brightens it and cycles the photo after ~900ms
- [ ] Clicking expands the hex (larger), neighbours shrink+blur, detail content fades in
- [ ] Clicking the active hex again collapses it
- [ ] `Esc` key collapses the active hex
- [ ] Language labels appear on correct sides at the right angles
- [ ] Resize browser to tablet (< 768px) — hexes shrink, layout stays honeycomb
- [ ] Resize to mobile (< 480px) — grid switches to 2–2–2–2

- [ ] **Step 4: Commit**

```bash
git add src/components/members/HexCell.tsx
git commit -m "feat: use pointer events for touch support on honeycomb member hexes"
```

---

## Self-Review

**Spec coverage check:**
- ✅ Fixed-area hive, 3–3–2 layout → `HiveGrid`
- ✅ Batch-year filter pills (not language) → `MembersFilter`
- ✅ Non-matching hexes dim (don't disappear) → `isDimmed` prop
- ✅ Language side labels on lower-left (\), upper-left (/), top (—) → `LABEL_SLOTS` + `getSideLabelSlots`
- ✅ Labels hug the edge → 17.5%/71%, 17.5%/29%, 50%/8% positions
- ✅ Hover: photo cycles photo→gifPhoto every 900ms → `setInterval` in `HexCell`
- ✅ Click: active hex 2× size, neighbours shrink+blur → `SIZES`, `ADJACENCY` in `HiveGrid`
- ✅ Expanded hex shows name, role, languages, fun fact → expanded content block in `HexCell`
- ✅ Side labels hidden when expanded → `!isActive` guard
- ✅ Esc collapses → `keydown` listener in `HiveGrid`
- ✅ Desktop 3–3–2 at 88px, tablet 3–3–2 at 68px, mobile 2–2–2–2 at 80px → `SIZES` + `ROWS`
- ✅ Touch: tap expands/collapses → `onPointerEnter/Leave` replaces mouse events
- ✅ Color tokens from existing theme — no new CSS vars needed
- ✅ MemberCard deleted, `.member-card-*` CSS removed

**No placeholders found.**

**Type consistency:** `HexCellProps.onActivate` is `(index: number | null) => void` — matches the `handleActivate` callback in `HiveGrid` which calls `setActiveId(idx)` with the same signature. `isDimmed: boolean` is used consistently. `getSideLabelSlots` returns `[string|null, string|null, string|null]` — iterated correctly in HexCell via `slots.map`.
