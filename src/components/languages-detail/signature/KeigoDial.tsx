'use client'

import { useState } from 'react'

type Register = 0 | 1 | 2
const LABELS = ['Casual', 'Polite', 'Humble']
const ACCENT = '#BC002D'

const EXAMPLES = [
  {
    en: 'I’ll call you tomorrow.',
    casual: '明日電話するよ。',
    polite: '明日電話します。',
    humble: '明日お電話させていただきます。',
    casualR: 'ashita denwa suru yo',
    politeR: 'ashita denwa shimasu',
    humbleR: 'ashita o-denwa sasete itadakimasu',
  },
  {
    en: 'Thank you for coming.',
    casual: '来てくれてありがとう。',
    polite: '来てくれてありがとうございます。',
    humble: 'お越しいただきまして誠にありがとうございます。',
    casualR: 'kite kurete arigatō',
    politeR: 'kite kurete arigatō gozaimasu',
    humbleR: 'o-koshi itadakimashite makoto ni arigatō gozaimasu',
  },
  {
    en: 'I’m sorry.',
    casual: 'ごめん。',
    polite: 'すみません。',
    humble: '誠に申し訳ございません。',
    casualR: 'gomen',
    politeR: 'sumimasen',
    humbleR: 'makoto ni mōshiwake gozaimasen',
  },
]

export default function KeigoDial() {
  const [register, setRegister] = useState<Register>(1)
  const [exampleIdx, setExampleIdx] = useState(0)
  const ex = EXAMPLES[exampleIdx]

  const native = register === 0 ? ex.casual   : register === 1 ? ex.polite  : ex.humble
  const roman  = register === 0 ? ex.casualR  : register === 1 ? ex.politeR : ex.humbleR

  return (
    <section
      className="w-full py-24"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
          style={{ color: ACCENT }}
        >
          Section Signature · Keigo 敬語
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
          The dial of{' '}
          <span className="italic font-normal" style={{ color: ACCENT }}>
            politeness.
          </span>
        </h2>
        <p
          className="font-body mt-4 max-w-xl text-base"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          The same sentence rewritten across the three registers Japanese actually uses — casual, polite, and humble. Try the dial.
        </p>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* The dial */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div
              className="relative w-full max-w-sm aspect-square mx-auto lg:mx-0"
              style={{ perspective: '600px' }}
            >
              {/* Dial face */}
              <div
                className="absolute inset-0 rounded-full flex items-center justify-center"
                style={{
                  background: 'color-mix(in oklab, var(--t-fg) 5%, var(--t-bg))',
                  boxShadow: 'inset 0 0 40px color-mix(in oklab, var(--t-fg) 10%, transparent), 0 24px 48px rgba(0,0,0,0.25)',
                  border: '1px solid color-mix(in oklab, var(--t-fg) 20%, transparent)',
                }}
              >
                {/* Position markers — r is % of the dial face, kept inside the ring */}
                {[0, 1, 2].map(pos => {
                  const angle = -60 + pos * 60   // -60°, 0°, +60°
                  const rad = (angle * Math.PI) / 180
                  const r = 38
                  return (
                    <button
                      key={pos}
                      onClick={() => setRegister(pos as Register)}
                      className="absolute w-14 h-14 rounded-full flex items-center justify-center font-mono text-[9px] uppercase tracking-[0.25em] transition-all duration-500"
                      style={{
                        left: `calc(50% + ${(Math.sin(rad) * r).toFixed(1)}% - 1.75rem)`,
                        top: `calc(50% - ${(Math.cos(rad) * r).toFixed(1)}% - 1.75rem)`,
                        background: register === pos ? ACCENT : 'transparent',
                        color: register === pos ? '#F4F3EF' : 'var(--t-muted-fg)',
                        border: `1px solid ${register === pos ? ACCENT : 'color-mix(in oklab, var(--t-fg) 25%, transparent)'}`,
                      }}
                      aria-label={`Set register to ${LABELS[pos]}`}
                    >
                      {LABELS[pos].slice(0, 3)}
                    </button>
                  )
                })}

                {/* Needle */}
                <div
                  className="absolute origin-bottom pointer-events-none"
                  style={{
                    width: 3,
                    height: '40%',
                    bottom: '50%',
                    left: 'calc(50% - 1.5px)',
                    background: ACCENT,
                    borderRadius: '2px',
                    transform: `rotate(${-60 + register * 60}deg)`,
                    transition: 'transform 0.9s cubic-bezier(0.33, 1.4, 0.68, 1)',
                    boxShadow: `0 0 12px ${ACCENT}aa`,
                  }}
                />
                {/* Hub */}
                <div
                  className="absolute w-5 h-5 rounded-full"
                  style={{
                    left: 'calc(50% - 10px)',
                    top: 'calc(50% - 10px)',
                    background: ACCENT,
                    boxShadow: `0 0 0 4px color-mix(in oklab, ${ACCENT} 20%, transparent)`,
                  }}
                />
              </div>
            </div>

            {/* Example selector */}
            <div className="mt-6 flex gap-2 flex-wrap">
              {EXAMPLES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setExampleIdx(i)}
                  className="font-mono text-[10px] uppercase tracking-[0.25em] px-3 py-1 rounded-full transition-colors"
                  style={{
                    background: exampleIdx === i ? ACCENT : 'transparent',
                    color: exampleIdx === i ? '#F4F3EF' : 'var(--t-fg)',
                    border: `1px solid ${exampleIdx === i ? ACCENT : 'color-mix(in oklab, var(--t-fg) 20%, transparent)'}`,
                    opacity: exampleIdx === i ? 1 : 0.7,
                  }}
                >
                  Phrase {i + 1}
                </button>
              ))}
            </div>
          </div>

          {/* Phrase panel */}
          <div className="lg:col-span-7">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              {LABELS[register]} · {ex.en}
            </p>
            <p
              className="font-heading font-normal leading-[1.3]"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 3rem)',
                letterSpacing: '-0.01em',
                paddingBottom: '0.1em',
                transition: 'color 0.5s',
              }}
              lang="ja"
            >
              {native}
            </p>
            <p
              className="font-mono text-sm mt-4"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              {roman}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
