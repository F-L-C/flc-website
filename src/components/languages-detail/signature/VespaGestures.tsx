'use client'

import { useState } from 'react'

const BASIL  = '#005A1F'
const CHIANTI = '#8B2A1F'

const GESTURES = [
  { name: 'Che vuoi?',     meaning: 'What do you want?', english: 'The pinched-fingers gesture, iconic. Shoulders usually go up with it.' },
  { name: 'Perfetto',      meaning: 'Perfect.',          english: 'Thumb and index finger meet in an O at the lip — the universal Italian seal of approval.' },
  { name: 'Non me ne frega', meaning: 'I don’t care.',   english: 'Backhand brushing under the chin, out towards the listener.' },
  { name: 'Furbo',         meaning: 'Clever, sly.',      english: 'Index finger taps the side of the eye, pulling the lower lid down a touch.' },
  { name: 'Mamma mia',     meaning: 'Oh my god.',        english: 'Both hands up, palms open at face height. Said while sighing.' },
]

export default function VespaGestures() {
  const [active, setActive] = useState(0)
  const g = GESTURES[active]

  return (
    <section
      className="w-full py-24 relative overflow-hidden"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* The Vespa — flies across the section every 14s */}
      <VespaSvg />

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
          style={{ color: BASIL }}
        >
          Section Signature · Il Gesto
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
          A short grammar of {' '}
          <span className="italic font-normal" style={{ color: BASIL }}>
            the hands.
          </span>
        </h2>
        <p
          className="font-body mt-4 max-w-xl text-base"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Italian is spoken as much with the hands as with the voice. Five of the most recognisable gestures, with glossary.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Gesture SVG panel */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div
              className="relative w-full"
              style={{
                aspectRatio: '1 / 1',
                maxWidth: '340px',
                background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
                border: `1px solid color-mix(in oklab, var(--t-fg) 15%, transparent)`,
                borderRadius: '2px',
              }}
            >
              <HandSvg index={active} />
              {/* Chianti ribbon index */}
              <div
                className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-1"
                style={{ background: CHIANTI, color: '#F4F3EF' }}
              >
                {String(active + 1).padStart(2, '0')} / {String(GESTURES.length).padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* Caption + list */}
          <div className="lg:col-span-7">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-3"
              style={{ color: BASIL }}
            >
              Meaning
            </p>
            <p
              className="font-heading italic font-normal leading-[1.05]"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)',
                letterSpacing: '-0.015em',
                paddingBottom: '0.1em',
              }}
            >
              {g.name}
              <span className="font-body not-italic text-base ml-3 opacity-70" style={{ color: 'var(--t-muted-fg)' }}>
                — {g.meaning}
              </span>
            </p>
            <p
              className="font-body leading-relaxed max-w-md mt-4"
              style={{
                fontSize: 'clamp(0.95rem, 1.1vw, 1.1rem)',
                color: 'var(--t-muted-fg)',
              }}
            >
              {g.english}
            </p>

            {/* Picker */}
            <div className="mt-8 flex flex-wrap gap-2">
              {GESTURES.map((og, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className="font-mono text-[10px] uppercase tracking-[0.25em] px-3 py-2 rounded-sm transition-colors"
                  style={{
                    background: active === i ? BASIL : 'transparent',
                    color: active === i ? '#F4F3EF' : 'var(--t-fg)',
                    border: `1px solid ${active === i ? BASIL : 'color-mix(in oklab, var(--t-fg) 20%, transparent)'}`,
                  }}
                >
                  {og.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HandSvg({ index }: { index: number }) {
  const common = {
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 2,
  }
  const colour = 'var(--t-fg)'

  const draw = () => {
    switch (index) {
      case 0: // Che vuoi? — pinched fingertips facing up
        return (
          <g style={{ color: colour }} {...common}>
            {/* Wrist + palm */}
            <path d="M100 230 L 100 160 Q 100 140, 115 135" />
            {/* Fingers meeting at a point */}
            <path d="M115 135 L 110 70" />
            <path d="M115 135 L 125 60" />
            <path d="M115 135 L 140 70" />
            <path d="M115 135 L 100 85" />
            <path d="M115 135 L 95 95" />
            {/* Pinched tip */}
            <circle cx="118" cy="54" r="6" />
          </g>
        )
      case 1: // Perfetto — thumb + index O
        return (
          <g style={{ color: colour }} {...common}>
            <path d="M70 230 L 95 160" />
            {/* O shape */}
            <circle cx="110" cy="110" r="22" />
            {/* Other fingers up */}
            <path d="M118 90 L 130 50" />
            <path d="M132 95 L 150 60" />
            <path d="M145 105 L 165 80" />
            <path d="M152 118 L 175 110" />
          </g>
        )
      case 2: // Non me ne frega — backhand under chin
        return (
          <g style={{ color: colour }} {...common}>
            {/* Chin arc */}
            <path d="M40 90 Q 100 60, 160 90" opacity="0.4" />
            {/* Flat hand sweeping outward */}
            <path d="M60 180 L 180 150" />
            <path d="M60 180 L 180 190" />
            <path d="M60 180 L 50 220" />
            <path d="M180 150 L 185 160" />
            <path d="M180 155 L 195 160" />
            <path d="M180 165 L 198 170" />
            <path d="M180 175 L 198 180" />
          </g>
        )
      case 3: // Furbo — index finger at eye
        return (
          <g style={{ color: colour }} {...common}>
            {/* Eye */}
            <ellipse cx="140" cy="100" rx="26" ry="12" opacity="0.4" />
            <circle cx="140" cy="100" r="5" opacity="0.4" />
            {/* Pointing hand */}
            <path d="M60 220 L 90 160" />
            <path d="M90 160 Q 95 145, 110 140" />
            <path d="M110 140 L 128 115" />
            <circle cx="128" cy="112" r="4" />
            {/* Folded fingers */}
            <path d="M100 150 Q 108 135, 120 140" />
            <path d="M95 155 Q 103 145, 115 150" />
          </g>
        )
      case 4: // Mamma mia — both hands up, palms open
        return (
          <g style={{ color: colour }} {...common}>
            {[ -40, 40 ].map((dx, i) => (
              <g key={i} transform={`translate(${dx}, 0)`}>
                <path d="M100 230 L 100 170" />
                <path d="M100 170 Q 100 148, 115 148" />
                <path d="M115 148 L 110 90" />
                <path d="M115 148 L 128 100" />
                <path d="M115 148 L 100 100" />
                <path d="M115 148 L 90 108" />
                <path d="M115 148 L 85 125" />
              </g>
            ))}
          </g>
        )
      default:
        return null
    }
  }

  return (
    <svg
      viewBox="0 0 240 260"
      className="w-full h-full"
      aria-hidden="true"
    >
      {draw()}
    </svg>
  )
}

function VespaSvg() {
  return (
    <>
      <div
        aria-hidden="true"
        className="vespa-fly absolute pointer-events-none"
        style={{
          bottom: '8%',
          left: '-180px',
          color: BASIL,
          width: 150,
          height: 'auto',
        }}
      >
        <svg viewBox="0 0 220 110" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Rear wheel */}
          <circle cx="45" cy="88" r="18" />
          <circle cx="45" cy="88" r="7" />
          {/* Front wheel */}
          <circle cx="178" cy="88" r="18" />
          <circle cx="178" cy="88" r="7" />
          {/* Body: curved seat + leg shield */}
          <path d="M28 72 Q 20 50, 50 45 L 130 45 Q 150 45, 162 70" />
          {/* Fender */}
          <path d="M160 70 Q 170 72, 178 70" />
          {/* Handlebar + rider post */}
          <path d="M158 48 L 170 25 L 180 25" />
          <circle cx="183" cy="24" r="4" fill="currentColor" />
          {/* Headlight */}
          <circle cx="190" cy="40" r="9" />
          {/* Side-skirt */}
          <path d="M72 72 L 95 72" opacity="0.5" />
          {/* Chianti stripe accent */}
          <path d="M58 60 L 128 60" stroke={CHIANTI} strokeWidth="2.5" opacity="0.9" />
        </svg>
      </div>
      <style>{`
        @keyframes vespa-fly {
          0%   { left: -180px;   transform: translateY(0) rotate(-1.5deg); }
          4%   { transform: translateY(-2px) rotate(1deg); }
          8%   { transform: translateY(0) rotate(-1.5deg); }
          40%  { left: calc(100vw + 180px); }
          100% { left: calc(100vw + 180px); }
        }
        .vespa-fly { animation: vespa-fly 14s cubic-bezier(0.42, 0, 0.58, 1) infinite; }
      `}</style>
    </>
  )
}
