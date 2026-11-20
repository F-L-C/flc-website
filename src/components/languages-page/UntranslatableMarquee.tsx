'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface Word {
  word: string
  lang: string
  translation: string
  pronounce: string   // phonetic approximation
}

const WORDS: Word[] = [
  { word: 'Schadenfreude',  lang: 'German',   translation: 'Joy at another’s misfortune.',                      pronounce: 'SHAH-den-froy-duh' },
  { word: 'Tsundoku',       lang: 'Japanese', translation: 'Buying books but never reading them.',              pronounce: 'tsoon-DOH-koo' },
  { word: 'Sobremesa',      lang: 'Spanish',  translation: 'The lingering talk at the table after a meal.',    pronounce: 'so-breh-MEH-sah' },
  { word: 'Dépaysement',    lang: 'French',   translation: 'The disorientation of being far from home.',       pronounce: 'day-pay-eez-MAHN' },
  { word: 'Dolce far niente',lang:'Italian',  translation: 'The sweetness of doing nothing.',                  pronounce: 'DOL-cheh far nee-EN-teh' },
  { word: 'Komorebi',       lang: 'Japanese', translation: 'Sunlight filtering through leaves.',               pronounce: 'ko-MO-reh-bee' },
  { word: 'Hygge',          lang: 'Danish',   translation: 'Cozy contentment in simple pleasures.',            pronounce: 'HOO-guh' },
  { word: 'Saudade',        lang: 'Portuguese', translation: 'A deep longing for something lost.',             pronounce: 'sow-DAH-je' },
  { word: 'Fernweh',        lang: 'German',   translation: 'An ache for distant places you’ve never seen.',    pronounce: 'FERN-vey' },
  { word: 'Flâneur',        lang: 'French',   translation: 'One who wanders a city aimlessly, observing.',     pronounce: 'flah-NUHR' },
]

export default function UntranslatableMarquee({ words }: { words?: Word[] } = {}) {
  const items = words && words.length ? words : WORDS
  const [paused, setPaused] = useState(false)
  const [active, setActive] = useState<Word | null>(null)
  const [cardPos, setCardPos] = useState<{ x: number; y: number } | null>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const tipRef = useRef<HTMLDivElement>(null)

  // GSAP-driven infinite scroll — kept paused via the pausedRef so hover
  // can freeze it mid-tween without CSS keyframe quirks.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    gsap.set(track, { x: 0 })
    const tween = gsap.to(track, {
      x: () => -(track.scrollWidth / 2),
      duration: 55,
      ease: 'none',
      repeat: -1,
    })
    return () => { tween.kill() }
  }, [])

  // Pause / resume on hover.
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const tweens = gsap.getTweensOf(track)
    tweens.forEach(t => { paused ? t.pause() : t.resume() })
  }, [paused])

  // Spring-animate the tooltip in on first enter.
  useEffect(() => {
    const tip = tipRef.current
    if (!tip || !active) return
    gsap.fromTo(tip, { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.6)' })
  }, [active])

  function onEnter(w: Word, e: React.MouseEvent) {
    setPaused(true)
    setActive(w)
    setCardPos({ x: e.clientX, y: e.clientY })
  }
  function onMove(e: React.MouseEvent) {
    if (!active) return
    setCardPos({ x: e.clientX, y: e.clientY })
  }
  function onLeave() {
    setPaused(false)
    setActive(null)
    setCardPos(null)
  }
  function speak(w: Word, e: React.MouseEvent) {
    e.stopPropagation()
    // Use the Web Speech API if available — browsers map language codes to
    // their best available voice. Silent fallback = visual pulse only.
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(w.word)
      const code: Record<string, string> = {
        German: 'de-DE', Japanese: 'ja-JP', Spanish: 'es-ES',
        French: 'fr-FR', Italian: 'it-IT', Danish: 'da-DK', Portuguese: 'pt-PT',
      }
      u.lang = code[w.lang] || 'en-US'
      u.rate = 0.85
      window.speechSynthesis.cancel()
      window.speechSynthesis.speak(u)
    }
  }

  // Render the list twice back-to-back so the translate animation can loop
  // seamlessly from -50% back to 0 without a visible jump.
  const doubled = [...items, ...items]

  return (
    <section
      className="h-screen w-full flex flex-col pt-28 overflow-hidden relative"
      style={{ background: 'var(--t-bg)' }}
    >
      {/* Heading + globe row — centered on the SAME horizontal axis (items-center). */}
      <div className="flex flex-row justify-between items-center w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 shrink-0 gap-8">
        <div className="flex flex-col max-w-2xl">
          <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-4" style={{ color: 'var(--color-primary)' }}>
            Global Sandbox
          </p>
          <h2 className="font-heading font-bold leading-[1.05]" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}>
            Words that{' '}
            <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>don’t translate.</span>
          </h2>
          <p className="font-body text-sm mt-4" style={{ color: 'var(--t-muted-fg)' }}>
            Hover any word to pause the scroll and pull up its meaning. Tap the play icon to hear it.
          </p>
        </div>
        {/* Globe — top edge matches the kicker's top edge via items-start */}
        <div className="w-64 h-64 md:w-80 md:h-80 flex-shrink-0 relative pointer-events-none">
          <SpinningGlobe />
        </div>
      </div>

      {/* Marquee — fills space between header and footer, centered vertically */}
      <div
        className="flex-1 flex items-center relative overflow-hidden py-12"
        onMouseLeave={onLeave}
        onMouseMove={onMove}
      >
        <div
          ref={trackRef}
          className="flex items-center gap-14 whitespace-nowrap will-change-transform"
        >
          {doubled.map((w, i) => (
            <WordChip
              key={i}
              word={w}
              onEnter={e => onEnter(w, e)}
              onPlay={e => speak(w, e)}
            />
          ))}
        </div>
      </div>

      {/* Floating glassmorphic card — spring-animated via GSAP on each new word */}
      {active && cardPos && (
        <div
          ref={tipRef}
          role="status"
          aria-live="polite"
          className="fixed z-50 pointer-events-none"
          style={{
            left: cardPos.x + 20,
            top: cardPos.y + 20,
            maxWidth: '320px',
            transformOrigin: 'top left',
          }}
        >
          <div
            style={{
              padding: '14px 16px',
              borderRadius: '12px',
              background: 'color-mix(in oklab, var(--t-bg) 82%, transparent)',
              border: '1px solid var(--t-border)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-body text-[10px] uppercase tracking-[0.3em]" style={{ color: 'var(--color-primary)' }}>
                {active.lang}
              </p>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ color: 'var(--color-primary)' }}>
                <path d="M3 2 L10 6 L3 10 Z" />
              </svg>
            </div>
            <p className="font-heading italic mt-1" style={{ fontSize: '1.3rem', color: 'var(--t-fg)' }}>
              {active.word}
            </p>
            <p className="font-body text-sm mt-2" style={{ color: 'var(--t-fg)', opacity: 0.85 }}>
              {active.translation}
            </p>
            <p className="font-body text-xs mt-2" style={{ color: 'var(--t-muted-fg)' }}>
              /{active.pronounce}/
            </p>
          </div>
        </div>
      )}

    </section>
  )
}

function SpinningGlobe() {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const start = performance.now()
    let raf = 0
    const tick = () => { raf = requestAnimationFrame(tick); setT((performance.now() - start) / 1000) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  const rot = t * 8 // deg/sec
  const R = 150, CX = 170, CY = 170
  return (
    <svg viewBox="0 0 340 340" className="w-full h-full" fill="none" stroke="currentColor" strokeWidth="0.8" style={{ color: 'var(--t-fg)', opacity: 0.55 }}>
      <g transform={`rotate(${rot * 0.2} ${CX} ${CY})`}>
        <circle cx={CX} cy={CY} r={R} />
      </g>
      <g transform={`rotate(${rot * 0.4} ${CX} ${CY})`}>
        <ellipse cx={CX} cy={CY} rx={R * 0.82} ry={R} />
        <ellipse cx={CX} cy={CY} rx={R * 0.56} ry={R} />
        <ellipse cx={CX} cy={CY} rx={R * 0.26} ry={R} />
      </g>
      <g transform={`rotate(${-rot * 0.3} ${CX} ${CY})`}>
        <ellipse cx={CX} cy={CY - R * 0.5} rx={R * 0.86} ry={R * 0.1} />
        <ellipse cx={CX} cy={CY} rx={R} ry={R * 0.14} />
        <ellipse cx={CX} cy={CY + R * 0.5} rx={R * 0.86} ry={R * 0.1} />
      </g>
    </svg>
  )
}

function WordChip({ word, onEnter, onPlay }: {
  word: Word
  onEnter: (e: React.MouseEvent) => void
  onPlay: (e: React.MouseEvent) => void
}) {
  return (
    <div
      className="inline-flex items-center gap-5 cursor-pointer"
      onMouseEnter={onEnter}
    >
      <button
        onClick={onPlay}
        className="shrink-0 w-10 h-10 rounded-full inline-flex items-center justify-center transition-transform hover:scale-110 cursor-pointer pointer-events-auto"
        style={{ background: 'color-mix(in oklab, var(--color-primary) 24%, transparent)', border: '1px solid var(--t-border)' }}
        aria-label={`Pronounce ${word.word}`}
      >
        <svg width="13" height="13" viewBox="0 0 12 12" fill="currentColor" style={{ color: 'var(--color-primary)' }}>
          <path d="M3 2 L10 6 L3 10 Z" />
        </svg>
      </button>
      <span
        className="font-heading italic text-[#122629] dark:text-[#F4F3EF] transition-colors duration-300"
        style={{
          fontSize: '8vw',
          letterSpacing: '-0.025em',
          lineHeight: 1.25,       // was 1 — gave descenders no room
          paddingBottom: '0.12em', // extra safety: descender guard
        }}
      >
        {word.word}
      </span>
    </div>
  )
}
