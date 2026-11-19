'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { matchesKonami, matchesMeeting } from '@/lib/easter-eggs'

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
  const [stickerLeaving, setStickerLeaving] = useState(false)
  const arrowBufRef = useRef<string[]>([])
  const textBufRef = useRef<string>('')
  const konamiCoolingRef = useRef(false)
  const stickerCoolingRef = useRef(false)
  const pillCounterRef = useRef(0)
  const konamiTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const stickerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pillsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (typeof e.key !== 'string') return
      if (e.key.startsWith('Arrow')) {
        arrowBufRef.current = [...arrowBufRef.current, e.key].slice(-8)
        if (!konamiCoolingRef.current && matchesKonami(arrowBufRef.current)) {
          konamiCoolingRef.current = true
          arrowBufRef.current = []
          spawnPills()
          if (konamiTimerRef.current) clearTimeout(konamiTimerRef.current)
          konamiTimerRef.current = setTimeout(() => { konamiCoolingRef.current = false }, 5700)
        }
        return
      }
      if (e.key.length === 1 && /[a-zA-Z0-9]/.test(e.key)) {
        textBufRef.current = (textBufRef.current + e.key).slice(-10)
        if (!stickerCoolingRef.current && matchesMeeting(textBufRef.current)) {
          stickerCoolingRef.current = true
          textBufRef.current = ''
          setShowSticker(true)
          if (stickerTimerRef.current) clearTimeout(stickerTimerRef.current)
          stickerTimerRef.current = setTimeout(() => {
            setStickerLeaving(true)
            setTimeout(() => {
              setShowSticker(false)
              setStickerLeaving(false)
              setTimeout(() => { stickerCoolingRef.current = false }, 0)
            }, 400)
          }, 3000)
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      if (konamiTimerRef.current) clearTimeout(konamiTimerRef.current)
      if (stickerTimerRef.current) clearTimeout(stickerTimerRef.current)
      if (pillsTimerRef.current) clearTimeout(pillsTimerRef.current)
    }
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
        travel: vh + 80 + Math.random() * 61,
      }
    })
    setPills(newPills)
    if (pillsTimerRef.current) clearTimeout(pillsTimerRef.current)
    pillsTimerRef.current = setTimeout(() => setPills([]), 5700)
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

      {(showSticker || stickerLeaving) && (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 9998,
            pointerEvents: 'none',
            animation: stickerLeaving
              ? 'flc-sticker-out 0.4s ease-in forwards'
              : 'flc-sticker-in 0.3s ease-out forwards',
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
