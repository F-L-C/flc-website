// src/components/members/MemberFocusPanel.tsx
'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Member } from '@/lib/types'

interface Props {
  member: Member
  onClose: () => void
}

const HEX_CLIP = 'polygon(75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%, 25% 0%)'
const HEX_W = 260
const HEX_H = Math.round(HEX_W * 0.866)

export default function MemberFocusPanel({ member, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      style={{
        position: 'fixed', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(8, 18, 20, 0.9)',
        zIndex: 200,
        backdropFilter: 'blur(6px)',
        WebkitBackdropFilter: 'blur(6px)',
        cursor: 'pointer',
      }}
      onClick={onClose}
    >
      {/* Teal radial spread */}
      <motion.div
        initial={{ scale: 0, opacity: 0.7 }}
        animate={{ scale: 10, opacity: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute',
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(20,90,98,0.95) 0%, rgba(29,122,135,0.5) 45%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content panel */}
      <motion.div
        initial={{ scale: 0.55, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.55, opacity: 0, y: 24 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26, delay: 0.08 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 18,
          padding: '44px 52px',
          cursor: 'default',
          maxWidth: 440,
          width: '100%',
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Large hex photo */}
        <div style={{
          width: HEX_W,
          height: HEX_H,
          clipPath: HEX_CLIP,
          position: 'relative',
          overflow: 'hidden',
          flexShrink: 0,
          filter: 'drop-shadow(0 0 24px rgba(20, 90, 98, 0.7))',
        }}>
          <Image src={member.photo} alt={member.name} fill className="object-cover" sizes={`${HEX_W}px`} />
        </div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22, duration: 0.3 }}
          style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 7, alignItems: 'center' }}
        >
          <h2 className="font-heading text-white" style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1, margin: 0 }}>
            {member.name}
          </h2>
          <p className="font-body" style={{ fontSize: 13, color: '#1d7a87', letterSpacing: '0.6px', textTransform: 'uppercase', margin: 0 }}>
            {member.role}
          </p>
          <p className="font-body" style={{ fontSize: 13, color: 'rgba(168,213,220,0.85)', margin: 0 }}>
            {member.languages.join(' · ')}
          </p>
          {member.bio && (
            <p className="font-body" style={{
              fontSize: 13, color: 'rgba(240,247,248,0.65)', lineHeight: 1.6,
              margin: '6px 0 0', maxWidth: 320,
            }}>
              {member.bio}
            </p>
          )}
          <p className="font-body" style={{
            fontSize: 12, color: 'rgba(240,247,248,0.5)',
            fontStyle: 'italic', lineHeight: 1.45, margin: '4px 0 0', maxWidth: 300,
          }}>
            &quot;{member.funFact}&quot;
          </p>
        </motion.div>

        <p className="font-body" style={{
          fontSize: 10, color: 'rgba(240,247,248,0.25)',
          letterSpacing: '1.2px', textTransform: 'uppercase', margin: '4px 0 0',
        }}>
          Esc or click to close
        </p>
      </motion.div>
    </motion.div>
  )
}
