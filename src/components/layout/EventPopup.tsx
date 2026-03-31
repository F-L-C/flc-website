'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

type State = 'hidden' | 'open' | 'minimized'

export default function EventPopup() {
  const [state, setState] = useState<State>('hidden')
  const [imageExpanded, setImageExpanded] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setState('open'), 8000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      {/* ── Full popup ── */}
      <AnimatePresence>
        {state === 'open' && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className="fixed bottom-5 left-5 z-[9000] w-[310px] bg-[#0f1f21] border border-primary/40 shadow-2xl overflow-hidden"
          >
            {/* ── Poster image — click to expand ── */}
            <motion.div
              className="relative w-full cursor-pointer overflow-hidden"
              animate={{ height: imageExpanded ? 413 : 170 }}
              transition={{ type: 'spring', stiffness: 220, damping: 30 }}
              onClick={() => setImageExpanded(v => !v)}
              title={imageExpanded ? 'Click to collapse' : 'Click to see full poster'}
            >
              <Image
                src="/Apr1-German.jpeg"
                alt="German Made Easy — Free Demo Class"
                fill
                className="object-cover object-top"
                sizes="310px"
              />

              {/* Gradient fade — hidden when expanded so full image shows */}
              <AnimatePresence>
                {!imageExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0f1f21] to-transparent pointer-events-none"
                  />
                )}
              </AnimatePresence>

              {/* "Click to expand" hint — shown when collapsed */}
              <AnimatePresence>
                {!imageExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#0f1f21]/70 backdrop-blur-sm border border-white/20 px-2 py-1 pointer-events-none"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <polyline points="6 9 12 3 18 9" />
                      <polyline points="6 15 12 21 18 15" />
                    </svg>
                    <span className="font-body text-[9px] text-white/60 uppercase tracking-wider">View full poster</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* "Collapse" hint — shown when expanded */}
              <AnimatePresence>
                {imageExpanded && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#0f1f21]/70 backdrop-blur-sm border border-primary/40 px-2 py-1 pointer-events-none"
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <polyline points="18 15 12 9 6 15" />
                    </svg>
                    <span className="font-body text-[9px] text-primary uppercase tracking-wider">Collapse</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Minimize button — top-right corner */}
              <button
                onClick={e => { e.stopPropagation(); setState('minimized'); setImageExpanded(false) }}
                aria-label="Minimize notification"
                className="absolute top-2 right-2 w-7 h-7 bg-[#0f1f21]/70 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:border-primary/60 transition-colors"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </motion.div>

            {/* ── Card body — hidden when image is expanded ── */}
            <AnimatePresence initial={false}>
              {!imageExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="h-[2px] bg-primary" />
                  <div className="p-4">
                    <span className="font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold block mb-1">
                      Upcoming Event
                    </span>
                    <h3 className="font-heading text-[22px] font-bold text-white leading-tight mb-3">
                      🇩🇪 German Made Easy
                    </h3>

                    <div className="bg-primary/15 border border-primary/30 px-3 py-2 mb-3">
                      <p className="font-heading text-[15px] font-bold text-white">01 April 2026</p>
                      <p className="font-body text-[10px] text-white/50">5:00 PM – 7:00 PM · MITAOE, Alandi</p>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-[3px] h-8 bg-primary flex-shrink-0" />
                      <div>
                        <p className="font-body text-[10px] text-white/40 uppercase tracking-wider">Instructor</p>
                        <p className="font-body text-sm text-white font-semibold leading-none mt-0.5">Rakesh Verma</p>
                        <p className="font-body text-[10px] text-white/40">Certified C1 German Instructor</p>
                      </div>
                    </div>

                    <a
                      href="https://chat.whatsapp.com/LOWDHzUFJPp74wnafknc7r?mode=gi_t"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full bg-primary text-white text-center font-body text-sm font-semibold py-2.5 hover:bg-accent transition-colors"
                    >
                      Join WhatsApp Group →
                    </a>

                    <p className="font-body text-[10px] text-white/30 text-center mt-2">
                      Full course &amp; fee details revealed at the demo
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Minimized tab button ── */}
      <AnimatePresence>
        {state === 'minimized' && (
          <motion.button
            initial={{ x: -80, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={() => setState('open')}
            aria-label="Open German Demo Class notification"
            className="fixed bottom-5 left-0 z-[9000] flex items-center gap-2.5 bg-[#0f1f21] border border-primary/50 border-l-0 pr-4 py-0 shadow-xl hover:border-primary transition-colors"
          >
            <div className="w-10 h-10 bg-primary flex items-center justify-center text-lg flex-shrink-0">
              🇩🇪
            </div>
            <div className="text-left">
              <p className="font-heading text-[13px] font-bold text-white leading-none">German Demo</p>
              <p className="font-body text-[9px] text-white/40 mt-0.5">01 Apr · Tap to open</p>
            </div>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary ml-1">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
