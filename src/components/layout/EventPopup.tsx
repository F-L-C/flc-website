'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function EventPopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 8000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="fixed bottom-5 right-5 z-[9000] w-[320px] bg-[#0f1f21] border border-primary/40 shadow-2xl overflow-hidden"
        >
          {/* Teal top accent */}
          <div className="h-[3px] bg-primary" />

          <div className="p-5">
            {/* Header row */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <span className="font-body text-[9px] uppercase tracking-[3px] text-primary font-semibold block mb-1">
                  Upcoming Event
                </span>
                <h3 className="font-heading text-[20px] font-bold text-white leading-tight">
                  🇩🇪 German Made Easy
                </h3>
                <p className="font-body text-xs text-white/50 mt-0.5">Free Demo Class · German A1</p>
              </div>
              <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss notification"
                className="flex-shrink-0 w-7 h-7 flex items-center justify-center text-white/40 hover:text-white border border-white/10 hover:border-primary/50 transition-colors mt-0.5"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
            </div>

            {/* Date badge */}
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary/20 border border-primary/40 px-3 py-1.5 flex-1">
                <p className="font-heading text-[15px] font-bold text-white">01 April 2026</p>
                <p className="font-body text-[10px] text-white/50">5:00 PM – 7:00 PM · MITAOE, Alandi</p>
              </div>
            </div>

            {/* Instructor */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-8 bg-primary flex-shrink-0" />
              <div>
                <p className="font-body text-[10px] text-white/40 uppercase tracking-wider">Instructor</p>
                <p className="font-body text-sm text-white font-semibold">Rakesh Verma</p>
                <p className="font-body text-[10px] text-white/40">Certified C1 German Instructor</p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="https://chat.whatsapp.com/LOWDHzUFJPp74wnafknc7r?mode=gi_t"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-primary text-white text-center font-body text-sm font-semibold py-2.5 hover:bg-accent transition-colors"
            >
              Join WhatsApp Group →
            </a>

            <p className="font-body text-[10px] text-white/30 text-center mt-2">
              Full course &amp; fee details revealed during the demo
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
