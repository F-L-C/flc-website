// src/components/members/HiveGrid.tsx
'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Member } from '@/lib/types'
import { computeAdjacency } from '@/lib/members'
import HexCell from './HexCell'
import MemberFocusPanel from './MemberFocusPanel'

interface HiveGridProps {
  members: Member[]
  activeYear: number | null
}

/**
 * Given the measured container width and the number of hexes, computes:
 *  - baseSize  — hex width in px that fills the container with no overflow
 *  - rows      — index arrays, one per row
 *
 * The OFFSET rows (odd rowIdx) shift right by 0.75×base, making them the
 * widest rows.  Their total span is:
 *   offsetRowWidth = 0.75×base + N×base + (N−1)×0.5×base
 *                  = base × (1.5N + 0.25)
 *
 * Setting offsetRowWidth = containerWidth gives:
 *   base = containerWidth / (1.5N + 0.25)   ← correct formula
 *
 * Non-offset rows span base×(1.5N−0.5) = containerWidth−0.75×base.
 * Adding marginLeft = 0.375×base centres them between the offset rows.
 *
 * maxPerRow = ⌈count/2⌉ ensures at least 2 rows.
 */
function computeHexLayout(containerWidth: number, count: number) {
  if (containerWidth <= 0 || count <= 0) return null

  const maxPerRow = Math.ceil(count / 2)   // e.g. 4 for 8 hexes
  const TARGET = 200                        // ideal hex size in px

  let bestN = 3
  let bestScore = Infinity

  for (let n = 2; n <= maxPerRow; n++) {
    const size = containerWidth / (1.5 * n + 0.25)   // correct formula
    if (size < 80) continue
    const score = Math.abs(size - TARGET)
    if (score < bestScore) { bestScore = score; bestN = n }
  }

  const baseSize = Math.min(300, Math.round(containerWidth / (1.5 * bestN + 0.25)))

  const rows: number[][] = []
  for (let i = 0; i < count; i += bestN) {
    rows.push(
      Array.from({ length: Math.min(bestN, count - i) }, (_, j) => i + j)
    )
  }

  return { baseSize, rows }
}

export default function HiveGrid({ members, activeYear }: HiveGridProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerWidth, setContainerWidth] = useState(0)
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [activeId, setActiveId] = useState<number | null>(null)

  // Measure container and track resizes
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Immediate measurement so the first render isn't blank
    const initial = el.getBoundingClientRect().width
    if (initial > 0) setContainerWidth(Math.floor(initial))

    const ro = new ResizeObserver(entries => {
      setContainerWidth(Math.floor(entries[0].contentRect.width))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const layout = useMemo(
    () => computeHexLayout(containerWidth, members.length),
    [containerWidth, members.length],
  )

  const adjacency = useMemo(
    () => (layout ? computeAdjacency(layout.rows) : {}),
    [layout],
  )

  const handleHover    = useCallback((idx: number | null) => setHoveredId(idx), [])
  const handleActivate = useCallback((idx: number) => {
    setActiveId(prev => (prev === idx ? null : idx))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActiveId(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const neighbours = hoveredId !== null
    ? new Set(adjacency[hoveredId] ?? [])
    : new Set<number>()

  function hexSize(idx: number): number {
    const base = layout?.baseSize ?? 200
    if (hoveredId === null) return base
    if (idx === hoveredId)   return Math.round(base * 1.5)
    if (neighbours.has(idx)) return Math.round(base * 0.8)
    return Math.round(base * 0.9)
  }

  function computeXShift(idx: number): number {
    if (!layout || hoveredId !== idx) return 0
    for (let r = 0; r < layout.rows.length; r++) {
      const row = layout.rows[r]
      const j = row.indexOf(idx)
      if (j === -1) continue
      const rowOffset = r % 2 === 1 ? oddRowLeft : 0
      let rightEdge = rowOffset
      for (let k = 0; k <= j; k++) {
        if (k > 0) rightEdge += hexGap
        rightEdge += hexSize(row[k])
      }
      const overflow = Math.max(0, rightEdge - containerWidth)
      return -overflow
    }
    return 0
  }

  const base       = layout?.baseSize ?? 200
  const hexGap     = Math.round(base * 0.5)
  const baseH      = Math.round(base * 0.866)
  const rowOverlap = Math.round(baseH * 0.5)
  const oddRowLeft = Math.round(base * 0.75)   // tessellation offset for odd rows

  return (
    <>
      {/* overflowX:hidden prevents horizontal scroll from hover-expand */}
      <div ref={containerRef} style={{ width: '100%', overflowX: 'hidden' }}>
        {layout && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            padding: '40px 0',
          }}>
            {layout.rows.map((row, rowIdx) => (
              <div
                key={rowIdx}
                style={{
                  display: 'flex',
                  gap: hexGap,
                  alignItems: 'center',
                  marginTop: rowIdx === 0 ? 0 : -rowOverlap,
                  marginLeft: rowIdx % 2 === 1 ? oddRowLeft : 0,
                }}
              >
                {row.map(idx => (
                  <HexCell
                    key={idx}
                    member={members[idx]}
                    index={idx}
                    isHovered={hoveredId === idx}
                    isNeighbour={neighbours.has(idx)}
                    isDimmed={activeYear !== null ? (members[idx]?.joinedYear !== activeYear) : false}
                    isOtherActive={activeId !== null && activeId !== idx}
                    hexSize={hexSize(idx)}
                    xShift={computeXShift(idx)}
                    onActivate={handleActivate}
                    onHover={handleHover}
                  />
                ))}
              </div>
            ))}
          </div>
        )}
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
