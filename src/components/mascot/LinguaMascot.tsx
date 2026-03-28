'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import {
  TIPS,
  STORAGE_KEY_LAST_SEEN,
  STORAGE_KEY_TIP_INDEX,
  getTodayISO,
  shouldAutoExpand,
  getInitialTipIndex,
  advanceTipIndex,
} from '@/lib/mascot'

export default function LinguaMascot() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [displayIndex, setDisplayIndex] = useState(0)

  // SSR guard — never render on server
  useEffect(() => {
    setMounted(true)
  }, [])

  // Auto-expand logic — only fires on home page, once per day
  useEffect(() => {
    if (!mounted) return
    if (pathname !== '/') return

    const today = getTodayISO()
    const lastSeen = localStorage.getItem(STORAGE_KEY_LAST_SEEN)

    if (!shouldAutoExpand(lastSeen, today)) return

    const storedIndex = localStorage.getItem(STORAGE_KEY_TIP_INDEX)
    const tipIndex = getInitialTipIndex(storedIndex)

    const timer = setTimeout(() => {
      setDisplayIndex(tipIndex)
      setIsExpanded(true)
      // Save after showing
      localStorage.setItem(STORAGE_KEY_LAST_SEEN, today)
      localStorage.setItem(STORAGE_KEY_TIP_INDEX, String(advanceTipIndex(tipIndex)))
    }, 4000)

    return () => clearTimeout(timer)
  }, [mounted, pathname])

  // On non-home pages, collapse the widget
  useEffect(() => {
    if (pathname !== '/') setIsExpanded(false)
  }, [pathname])

  const handleOpen = () => {
    if (!isExpanded) {
      const storedIndex = localStorage.getItem(STORAGE_KEY_TIP_INDEX)
      setDisplayIndex(getInitialTipIndex(storedIndex))
    }
    setIsExpanded(true)
  }

  const handleClose = () => setIsExpanded(false)

  const handlePrev = () =>
    setDisplayIndex(i => (i - 1 + TIPS.length) % TIPS.length)

  const handleNext = () =>
    setDisplayIndex(i => (i + 1) % TIPS.length)

  const tip = TIPS[displayIndex]

  if (!mounted) return null

  return (
    // Desktop only
    <div
      className="hidden md:flex"
      style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 50 }}
      aria-label="Lingua mascot guide"
    >
      <AnimatePresence mode="wait">
        {isExpanded ? (
          // ── Expanded state ──────────────────────────────────────────
          <motion.div
            key="expanded"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}
          >
            {/* Speech bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.6, y: 20 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260 }}
              style={{
                background: 'white',
                borderRadius: '14px 14px 2px 14px',
                padding: '12px 14px',
                width: 200,
                boxShadow: '0 6px 24px rgba(0,0,0,0.18)',
                border: '1px solid #ddeef0',
                transformOrigin: 'bottom right',
              }}
            >
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span className="font-body" style={{ fontSize: 11, fontWeight: 700, color: '#145a62' }}>
                  Lingua 🦌
                </span>
                <button
                  onClick={handleClose}
                  aria-label="Close mascot"
                  style={{
                    width: 16, height: 16, borderRadius: '50%', background: '#f0f4f5',
                    border: 'none', cursor: 'pointer', display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    fontSize: 8, color: '#888', flexShrink: 0,
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Tip text */}
              <p className="font-body" style={{ fontSize: 12, color: '#2a4a50', lineHeight: 1.45, marginBottom: 8 }}>
                {tip.text}
              </p>

              {/* CTA */}
              {tip.cta && tip.href && (
                <Link
                  href={tip.href}
                  className="font-body"
                  style={{
                    display: 'inline-block', background: '#145a62', color: 'white',
                    fontSize: 10, fontWeight: 600, padding: '4px 12px',
                    borderRadius: 20, textDecoration: 'none', marginBottom: 8,
                  }}
                >
                  {tip.cta}
                </Link>
              )}

              {/* Dots + arrows */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4 }}>
                <div style={{ display: 'flex', gap: 4 }}>
                  {TIPS.map((_, i) => (
                    <div
                      key={i}
                      style={{
                        width: 5, height: 5, borderRadius: '50%',
                        background: i === displayIndex ? '#145a62' : '#c0d8da',
                        transition: 'background 0.2s',
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous tip"
                    style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: '1px solid #d0e8ea', background: '#f8fcfc',
                      fontSize: 10, color: '#145a62', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    ‹
                  </button>
                  <button
                    onClick={handleNext}
                    aria-label="Next tip"
                    style={{
                      width: 20, height: 20, borderRadius: '50%',
                      border: '1px solid #d0e8ea', background: '#f8fcfc',
                      fontSize: 10, color: '#145a62', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    ›
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Mascot image — no circle frame */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.7 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.7 }}
              transition={{ type: 'spring', damping: 20, stiffness: 260, delay: 0.15 }}
              style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.25))' }}
            >
              <Image
                src="/lingua.png"
                alt="Lingua the deer mascot"
                width={240}
                height={240}
                style={{ objectFit: 'contain', display: 'block' }}
                priority
              />
            </motion.div>
          </motion.div>
        ) : (
          // ── Minimised state — circle ─────────────────────────────────
          <motion.div
            key="minimised"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', damping: 15, stiffness: 300 }}
            style={{ position: 'relative', display: 'inline-flex' }}
          >
            {/* Spinning gradient ring — uiverse style, site colours */}
            <span
              className="lingua-spinner"
              style={{
                position: 'absolute', inset: -4, borderRadius: '50%',
                backgroundImage: 'linear-gradient(#145a62 35%, #23a0b5)',
                filter: 'blur(1px)',
                boxShadow: '0px -5px 20px 0px #145a62, 0px 5px 20px 0px #23a0b5',
                pointerEvents: 'none', zIndex: 0,
              }}
            />
            {/* Inner dark blur — creates hollow ring illusion */}
            <span
              style={{
                position: 'absolute', inset: -4, borderRadius: '50%',
                background: '#2d6b73', filter: 'blur(8px)',
                pointerEvents: 'none', zIndex: 0,
              }}
            />
            <button
              onClick={handleOpen}
              aria-label="Open Lingua guide"
              style={{
                width: 58, height: 58, borderRadius: '50%',
                background: 'white', border: 'none',
                cursor: 'pointer', position: 'relative', zIndex: 1,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: 0,
              }}
            >
              <Image
                src="/lingua.png"
                alt="Lingua the deer mascot"
                width={45}
                height={45}
                style={{ objectFit: 'contain' }}
              />
            </button>
            
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
