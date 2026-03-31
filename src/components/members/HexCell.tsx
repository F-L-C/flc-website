// src/components/members/HexCell.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Member } from '@/lib/types'

export interface HexCellProps {
  member: Member
  index: number
  isHovered: boolean       // this hex is being hovered
  isNeighbour: boolean     // neighbor of the hovered hex
  isDimmed: boolean        // year-filter non-match
  isOtherActive: boolean   // another hex has been clicked (panel is open)
  hexSize: number
  onActivate: (index: number) => void
  onHover: (index: number | null) => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

export default function HexCell({
  member, hexSize, isDimmed, isOtherActive,
  onActivate, onHover, index, isHovered, isNeighbour,
}: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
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

  const cellOpacity = isDimmed ? 0.25 : isOtherActive ? 0.3 : 1

  let hexFilter: string
  if (isOtherActive) {
    hexFilter = 'none'
  } else if (isNeighbour) {
    hexFilter = 'blur(1.5px) drop-shadow(0 0 3px rgba(29, 122, 135, 0.2))'
  } else if (isHovered) {
    hexFilter = 'drop-shadow(0 0 10px rgba(29, 122, 135, 0.95))'
  } else {
    hexFilter = 'drop-shadow(0 0 5px rgba(29, 122, 135, 0.32))'
  }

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

      {/* Overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `rgba(15,31,33,${overlayOpacity})`,
        transition: 'background 0.3s ease',
        zIndex: 2,
      }} />

      {/* Hover reveal: name + language */}
      <motion.div
        initial={false}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 5 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          gap: 5, pointerEvents: 'none', zIndex: 6,
        }}
      >
        <span className="font-heading text-white font-semibold" style={{
          fontSize: hexSize * 0.11,
          textAlign: 'center',
          lineHeight: 1.2,
          padding: '0 10%',
        }}>
          {member.name.split(' ')[0]}
        </span>
        {member.languages[0] && (
          <span className="font-body" style={{
            fontSize: Math.max(8, hexSize * 0.063),
            color: 'rgba(168,213,220,0.9)',
            fontWeight: 700,
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
          }}>
            {member.languages[0]}
          </span>
        )}
      </motion.div>
    </motion.div>
  )
}
