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
  isHovered: boolean       // this hex is being hovered
  isNeighbour: boolean     // neighbor of the hovered hex
  isDimmed: boolean        // year-filter non-match
  isOtherActive: boolean   // another hex has been clicked (panel is open)
  hexSize: number
  xShift: number           // translateX to prevent right-edge clip on expand
  onActivate: (index: number) => void
  onHover: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

/** Side-label slots: lower-left (60°), upper-left (-60°), top (0°) */
const LABEL_SLOTS = [
  { left: '17.5%', top: '71%', rotate: '60deg'  },
  { left: '17.5%', top: '29%', rotate: '-60deg' },
  { left: '50%',   top: '8%',  rotate: '0deg'   },
] as const

/**
 * SVG polygon that traces the same hex boundary as HEX_CLIP.
 * Normalised to a 100 × 86.6 viewBox so it scales with the div.
 * strokeWidth="4" with non-scaling-stroke → 4 screen-px wide stroke,
 * half of which is visible (inner half); the rest is clipped by the parent.
 */
function HexBorder({ hovered }: { hovered: boolean }) {
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 10, pointerEvents: 'none' }}
      viewBox="0 0 100 86.6"
      preserveAspectRatio="none"
    >
      <polygon
        points="75,0 100,43.3 75,86.6 25,86.6 0,43.3 25,0"
        fill="none"
        stroke={hovered ? 'rgba(29, 122, 135, 0.95)' : 'rgba(29, 122, 135, 0.45)'}
        strokeWidth="4"
        vectorEffect="non-scaling-stroke"
        style={{ transition: 'stroke 0.3s ease' }}
      />
    </svg>
  )
}

export default function HexCell({
  member, hexSize, xShift, isDimmed, isOtherActive,
  onActivate, onHover, index, isHovered, isNeighbour,
}: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
  const slots = getSideLabelSlots(member.languages)
  const [photoIndex, setPhotoIndex] = useState(0)
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isHovered) {
      cycleRef.current = setInterval(() => setPhotoIndex(i => (i + 1) % 2), 900)
    } else {
      if (cycleRef.current) clearInterval(cycleRef.current)
      setPhotoIndex(0)
    }
    return () => { if (cycleRef.current) clearInterval(cycleRef.current) }
  }, [isHovered])

  const overlayOpacity = isHovered ? 0.08 : isNeighbour ? 0.5 : 0.3
  const cellOpacity    = isDimmed ? 0.25 : isOtherActive ? 0.3 : 1

  let hexFilter: string
  if (isOtherActive) {
    hexFilter = 'none'
  } else if (isNeighbour) {
    hexFilter = 'blur(1.5px)'
  } else if (isHovered) {
    hexFilter = 'drop-shadow(0 0 12px rgba(29, 122, 135, 0.7))'
  } else {
    hexFilter = 'none'
  }

  return (
    <motion.div
      animate={{ width: w, height: h, x: isHovered ? xShift : 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 22 }}
      style={{
        clipPath: HEX_CLIP,
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        flexShrink: 0,
        opacity: cellOpacity,
        transition: 'opacity 0.4s ease, filter 0.4s ease',
        filter: hexFilter,
        zIndex: isHovered ? 20 : 1,
      }}
      onClick={() => onActivate(index)}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
    >
      {/* onPointer* for touch support */}

      {/* Photos */}
      <Image src={member.photo} alt={member.name} fill className="object-cover" sizes={`${hexSize}px`}
        style={{ opacity: photoIndex === 0 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />
      <Image src={member.gifPhoto} alt={member.name} fill className="object-cover" sizes={`${hexSize}px`}
        style={{ opacity: photoIndex === 1 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(15,31,33,${overlayOpacity})`,
        transition: 'background 0.3s ease',
        zIndex: 2,
      }} />

      {/* Side language labels — edge-aligned, fade in on hover */}
      {slots.map((lang, i) => lang && (
        <span key={i} style={{
          position: 'absolute',
          left: LABEL_SLOTS[i].left,
          top: LABEL_SLOTS[i].top,
          transform: `translate(-50%, -50%) rotate(${LABEL_SLOTS[i].rotate})`,
          fontSize: Math.max(5, hexSize * 0.062),
          fontWeight: 800,
          letterSpacing: '0.6px',
          textTransform: 'uppercase',
          color: 'rgba(168,213,220,0.9)',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
          zIndex: 5,
          lineHeight: 1,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.2s ease',
        }}>
          {lang}
        </span>
      ))}

      {/* Hover reveal: member first name, shifted toward bottom */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 5 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          paddingBottom: '10%',
          pointerEvents: 'none', zIndex: 6,
        }}
      >
        <span className="font-heading font-semibold" style={{
          fontSize: hexSize * 0.115,
          textAlign: 'center',
          lineHeight: 1.2,
          padding: '0 12%',
          background: 'linear-gradient(90deg, #a8d5dc, #1d7a87, #5ec4d0, #a8d5dc)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          animation: 'aurora-shift 3s linear infinite',
        }}>
          {member.name.split(' ')[0]}
        </span>
      </motion.div>

      {/* Teal hex border — always present, brightens on hover */}
      <HexBorder hovered={isHovered} />
    </motion.div>
  )
}
