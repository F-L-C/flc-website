'use client'

import { useEffect, useRef, useState } from 'react'

const ACCENT = '#C05A1C'   // terracotta
const GOLD   = '#D4A017'   // sunset gold

const FACTS = [
  { label: 'Compás 12',       body: 'Flamenco runs on a 12-beat rhythm, divided into irregular accents that give soleá its drag.' },
  { label: 'Duende',          body: 'The near-untranslatable word for the inner surge that makes a flamenco performance real.' },
  { label: 'Baile · Cante · Toque', body: 'The three pillars: the dance, the song, and the guitar — each with its own master lineage.' },
  { label: 'Palos',           body: 'There are over fifty palos (styles) — soleá, bulerías, siguiriya, alegrías, each with its own emotional cast.' },
  { label: 'UNESCO 2010',     body: 'Flamenco entered the UNESCO Intangible Heritage list in 2010 — formal recognition of what Andalusia always knew.' },
  { label: 'Jerez · Sevilla · Cádiz', body: 'The three Andalusian cities that most jealously guard their own flamenco traditions.' },
]

export default function FlamencoFan() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)

  // Unfurl on mount
  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 450)
    return () => clearTimeout(t)
  }, [])

  return (
    <section
      className="w-full py-24 overflow-hidden"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
          style={{ color: ACCENT }}
        >
          Section Signature · El Abanico
        </p>
        <h2
          className="font-heading font-bold leading-[1.02]"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3.4rem)',
            letterSpacing: '-0.025em',
            paddingBottom: '0.1em',
            maxWidth: '22ch',
          }}
        >
          Six facts, {' '}
          <span className="italic font-normal" style={{ color: ACCENT }}>
            fan unfurled.
          </span>
        </h2>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Fan */}
          <div className="lg:col-span-7 flex items-end justify-center">
            <div
              className="relative"
              style={{
                width: 'min(640px, 95%)',
                aspectRatio: '2 / 1',
                perspective: '1200px',
              }}
            >
              {FACTS.map((f, i) => {
                // Fan opens from 0° (closed stack) to a spread of -75° … +75°.
                const spread = -75 + (150 * i) / (FACTS.length - 1)
                const target = open ? spread : 0
                const isActive = active === i
                return (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className="absolute left-1/2 bottom-0 origin-bottom transition-transform duration-700 ease-out"
                    style={{
                      width: 60,
                      height: '95%',
                      marginLeft: -30,
                      transformOrigin: '50% 100%',
                      transform: `rotate(${target}deg) translateY(${open ? 0 : 20}px)`,
                      transitionDelay: open ? `${i * 90}ms` : '0ms',
                      zIndex: isActive ? 20 : 10,
                    }}
                    aria-label={`Flamenco fact ${i + 1}: ${f.label}`}
                  >
                    {/* Blade */}
                    <div
                      className="w-full h-full rounded-t-full transition-all duration-500"
                      style={{
                        background: isActive
                          ? `linear-gradient(180deg, ${GOLD} 0%, ${ACCENT} 100%)`
                          : `linear-gradient(180deg, color-mix(in oklab, ${ACCENT} 85%, var(--t-bg)) 0%, color-mix(in oklab, ${ACCENT} 55%, var(--t-bg)) 100%)`,
                        border: `1px solid ${isActive ? GOLD : 'color-mix(in oklab, var(--t-fg) 20%, transparent)'}`,
                        boxShadow: isActive
                          ? `0 20px 32px color-mix(in oklab, ${ACCENT} 40%, transparent)`
                          : '0 10px 18px rgba(0,0,0,0.2)',
                        transform: isActive ? 'translateY(-10px) scale(1.03)' : 'none',
                      }}
                    >
                      {/* Blade number */}
                      <span
                        className="absolute left-1/2 top-6 -translate-x-1/2 font-heading font-bold"
                        style={{
                          fontSize: '18px',
                          color: isActive ? '#2E2A28' : '#F4F3EF',
                        }}
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {/* Hairline details */}
                      {[1, 2, 3].map(k => (
                        <div
                          key={k}
                          className="absolute left-1/2 -translate-x-1/2 w-5 h-px"
                          style={{
                            top: `${30 + k * 18}%`,
                            background: 'rgba(255,255,255,0.3)',
                          }}
                        />
                      ))}
                    </div>
                  </button>
                )
              })}
              {/* Hinge pin */}
              <div
                className="absolute left-1/2 bottom-0 w-5 h-5 rounded-full -translate-x-1/2 translate-y-1/2 z-30"
                style={{
                  background: GOLD,
                  boxShadow: '0 0 0 3px color-mix(in oklab, var(--t-bg) 80%, transparent)',
                }}
              />
            </div>
          </div>

          {/* Fact panel */}
          <div className="lg:col-span-5">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-3"
              style={{ color: ACCENT }}
            >
              Blade {String(active + 1).padStart(2, '0')} / {String(FACTS.length).padStart(2, '0')}
            </p>
            <h3
              className="font-heading italic font-normal leading-[1.1] mb-5"
              style={{
                fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)',
                letterSpacing: '-0.015em',
                paddingBottom: '0.08em',
              }}
            >
              {FACTS[active].label}
            </h3>
            <p
              className="font-body leading-relaxed"
              style={{
                fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)',
                color: 'var(--t-muted-fg)',
              }}
            >
              {FACTS[active].body}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
