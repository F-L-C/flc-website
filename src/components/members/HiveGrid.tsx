// src/components/members/HiveGrid.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Member } from '@/lib/types'
import { ADJACENCY } from '@/lib/members'
import HexCell from './HexCell'
import MemberFocusPanel from './MemberFocusPanel'

interface HiveGridProps {
  members: Member[]
  activeYear: number | null
}

type Breakpoint = 'desktop' | 'tablet' | 'mobile'

/** Pixel sizes per breakpoint per cell state */
const SIZES: Record<Breakpoint, { base: number; active: number; neighbour: number; other: number }> = {
  desktop: { base: 200, active: 300, neighbour: 160, other: 180 },
  tablet:  { base: 145, active: 218, neighbour: 116, other: 130 },
  mobile:  { base: 115, active: 172, neighbour:  92, other: 103 },
}

/** Row arrangement: desktop/tablet = 3-3-2, mobile = 2-2-2-2 */
const DESKTOP_ROWS: number[][] = [[0, 1, 2], [3, 4, 5], [6, 7]]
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
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [activeId, setActiveId] = useState<number | null>(null)
  const bp = useBreakpoint()
  const sizes = SIZES[bp]
  const rows = bp === 'mobile' ? MOBILE_ROWS : DESKTOP_ROWS

  const handleHover = useCallback((idx: number | null) => {
    setHoveredId(idx)
  }, [])

  const handleActivate = useCallback((idx: number) => {
    setActiveId(prev => (prev === idx ? null : idx))
  }, [])

  // Esc to close focus panel
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveId(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const neighbours = hoveredId !== null ? new Set(ADJACENCY[hoveredId] ?? []) : new Set<number>()

  function hexSize(idx: number) {
    if (hoveredId === null) return sizes.base
    if (idx === hoveredId) return sizes.active
    if (neighbours.has(idx)) return sizes.neighbour
    return sizes.other
  }

  // Proper flat-top hex tessellation geometry
  const hexGap = Math.round(sizes.base * 0.5)
  const baseH = Math.round(sizes.base * 0.866)
  const rowOverlap = Math.round(baseH * 0.5)
  const evenOffset = Math.round(sizes.base * 0.75)

  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          width: '100%',
          maxWidth: bp === 'mobile' ? 340 : bp === 'tablet' ? 650 : 900,
          margin: '0 auto',
          overflow: 'hidden',
          justifyContent: 'center',
          padding: bp === 'mobile' ? '24px 0' : '40px 0',
        }}
      >
        {rows.map((row, rowIdx) => (
          <div
            key={rowIdx}
            style={{
              display: 'flex',
              gap: hexGap,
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
                isHovered={hoveredId === idx}
                isNeighbour={neighbours.has(idx)}
                isDimmed={activeYear !== null ? members[idx]?.joinedYear !== activeYear : false}
                isOtherActive={activeId !== null && activeId !== idx}
                hexSize={hexSize(idx)}
                onActivate={handleActivate}
                onHover={handleHover}
              />
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {activeId !== null && members[activeId] && (
          <MemberFocusPanel
            key={activeId}
            member={members[activeId]}
            onClose={() => setActiveId(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
