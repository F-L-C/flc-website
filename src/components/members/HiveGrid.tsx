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
 *  - hexesPerRow  — picked so hex size lands closest to 200px
 *  - baseSize     — hex width in px (fills the container exactly)
 *  - rows         — array of index arrays, one per row
 *
 * Geometry: containerWidth = N × hexSize + (N−1) × (hexSize×0.5)
 *                          = hexSize × (1.5N − 0.5)
 * → hexSize = containerWidth / (1.5N − 0.5)
 *
 * maxPerRow = ⌈count/2⌉ keeps at least 2 rows (honeycomb needs ≥2).
 */
function computeHexLayout(containerWidth: number, count: number) {
  if (containerWidth <= 0 || count <= 0) return null

  const maxPerRow = Math.ceil(count / 2)   // e.g. 4 for 8 hexes
  const TARGET = 200                        // ideal hex size in px

  let bestN = Math.max(2, Math.min(3, maxPerRow))
  let bestScore = Infinity

  for (let n = 2; n <= maxPerRow; n++) {
    const size = containerWidth / (1.5 * n - 0.5)
    if (size < 80) continue                // below readable minimum
    const score = Math.abs(size - TARGET)
    if (score < bestScore) { bestScore = score; bestN = n }
  }

  const baseSize = Math.round(containerWidth / (1.5 * bestN - 0.5))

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

  const base       = layout?.baseSize ?? 200
  const hexGap     = Math.round(base * 0.5)
  const baseH      = Math.round(base * 0.866)
  const rowOverlap = Math.round(baseH * 0.5)
  const evenOffset = Math.round(base * 0.75)

  return (
    <>
      {/* Measurement wrapper — full width, no overflow clipping */}
      <div ref={containerRef} style={{ width: '100%' }}>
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
                    isDimmed={activeYear !== null ? (members[idx]?.joinedYear !== activeYear) : false}
                    isOtherActive={activeId !== null && activeId !== idx}
                    hexSize={hexSize(idx)}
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
