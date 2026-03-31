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
