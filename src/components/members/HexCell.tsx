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
  isExpanded: boolean     // driven by hover in parent
  showDetails: boolean    // driven by click in parent
  isNeighbour: boolean
  isDimmed: boolean
  hexSize: number
  onActivate: (index: number | null) => void   // click handler
  onHover: (index: number | null) => void       // hover handler
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'

const LABEL_SLOTS = [
  { left: '17.5%', top: '71%', rotate: '60deg' },
  { left: '17.5%', top: '29%', rotate: '-60deg' },
  { left: '50%',   top: '8%',  rotate: '0deg'   },
] as const

export default function HexCell({ member, hexSize, isDimmed, onActivate, onHover, index, isExpanded, isNeighbour, showDetails }: HexCellProps) {
  const w = hexSize
  const h = Math.round(hexSize * 0.866)
  const slots = getSideLabelSlots(member.languages)
  const [photoIndex, setPhotoIndex] = useState(0)
  const cycleRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (isExpanded) {
      cycleRef.current = setInterval(() => setPhotoIndex(i => (i + 1) % 2), 900)
    } else {
      if (cycleRef.current) clearInterval(cycleRef.current)
      setPhotoIndex(0)
    }
    return () => { if (cycleRef.current) clearInterval(cycleRef.current) }
  }, [isExpanded])

  const overlayOpacity = isNeighbour ? 0.6 : isExpanded ? 0.15 : 0.35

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
        zIndex: isExpanded ? 20 : 1,
      }}
      onClick={() => onActivate(index)}
      onPointerEnter={() => onHover(index)}
      onPointerLeave={() => onHover(null)}
    >
      {/* onPointer* instead of onMouse* for touch support. */}
      {/* Photos */}
      <Image src={member.photo} alt={member.name} fill className="object-cover" sizes={`${hexSize}px`}
        style={{ opacity: photoIndex === 0 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />
      <Image src={member.gifPhoto} alt={member.name} fill className="object-cover" sizes={`${hexSize}px`}
        style={{ opacity: photoIndex === 1 ? 1 : 0, transition: 'opacity 0.4s ease', zIndex: 1 }} />

      {/* Overlay */}
      <div style={{ position: 'absolute', inset: 0, background: `rgba(15,31,33,${overlayOpacity})`, transition: 'background 0.3s ease', zIndex: 2 }} />

      {/* Side labels — hidden when expanded */}
      {!isExpanded && slots.map((lang, i) => lang && (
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

      {/* Idle: first name — shown until details are clicked */}
      {!showDetails && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', zIndex: 6 }}>
          <span className="font-heading text-white font-semibold" style={{ fontSize: hexSize * 0.115, textAlign: 'center', lineHeight: 1.2, padding: '0 12%' }}>
            {member.name.split(' ')[0]}
          </span>
        </div>
      )}

      {/* Expanded: full detail — shown when details clicked and hex is hovered */}
      {showDetails && isExpanded && (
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
            &quot;{member.funFact}&quot;
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}
