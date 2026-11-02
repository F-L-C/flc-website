'use client'

import { useMemo, useState } from 'react'

const BRICK = '#B23B2F'
const BRASS = '#DDA520'
const BLACK = '#111111'

const PIECES: { word: string; english: string }[] = [
  { word: 'Welt',       english: 'world' },
  { word: 'Zeit',       english: 'time' },
  { word: 'Geist',      english: 'spirit, mind' },
  { word: 'Schmerz',    english: 'pain, ache' },
  { word: 'Freude',     english: 'joy' },
  { word: 'Fahrt',      english: 'journey, drive' },
  { word: 'Haus',       english: 'house' },
  { word: 'Kinder',     english: 'children' },
  { word: 'Garten',     english: 'garden' },
  { word: 'Wald',       english: 'forest' },
  { word: 'Einsamkeit', english: 'solitude' },
  { word: 'Anschauung', english: 'view, perception' },
]

// Famous legitimate compounds (dropdown presets)
const PRESETS = [
  { word: 'Weltanschauung',   pieces: ['Welt', 'Anschauung'],      english: 'A comprehensive worldview — philosophy of life.' },
  { word: 'Zeitgeist',        pieces: ['Zeit', 'Geist'],           english: 'The spirit of a particular time.' },
  { word: 'Schadenfreude',    pieces: ['Schmerz', 'Freude'],       english: 'Joy at another’s misfortune. (Classical form uses Schaden, this is a close substitute.)' },
  { word: 'Fernweh',          pieces: ['Fahrt', 'Schmerz'],        english: 'An ache for distant places. (Classical: Ferne + Weh.)' },
  { word: 'Waldeinsamkeit',   pieces: ['Wald', 'Einsamkeit'],      english: 'The feeling of being alone in the woods.' },
  { word: 'Kindergarten',     pieces: ['Kinder', 'Garten'],        english: 'A garden for children — invented by Fröbel in 1840.' },
]

export default function CompoundBuilder() {
  const [picked, setPicked] = useState<string[]>(['Welt', 'Anschauung'])

  const compound = picked.join('')
  const translation = useMemo(() => {
    const match = PRESETS.find(p => p.pieces.join('') === compound)
    if (match) return { english: match.english, famous: true }
    const parts = picked.map(w => PIECES.find(p => p.word === w)?.english ?? '').filter(Boolean)
    if (!parts.length) return { english: 'Pick a piece to begin.', famous: false }
    return { english: parts.join(' + '), famous: false }
  }, [picked, compound])

  function togglePiece(word: string) {
    setPicked(prev =>
      prev.includes(word) ? prev.filter(w => w !== word) : [...prev, word]
    )
  }

  function loadPreset(preset: typeof PRESETS[number]) {
    setPicked(preset.pieces)
  }

  return (
    <section
      className="w-full py-24"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
          style={{ color: BRICK }}
        >
          Section Signature · Zusammensetzung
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
          Snap German nouns{' '}
          <span className="italic font-normal" style={{ color: BRICK }}>
            together.
          </span>
        </h2>
        <p
          className="font-body mt-4 max-w-xl text-base"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          German treats concepts as Lego. Click pieces to assemble a compound; load a famous one to see how the native speakers do it.
        </p>

        {/* Compound display — Bauhaus three-colour band */}
        <div
          className="mt-12 relative w-full px-6 py-8 overflow-hidden rounded-sm"
          style={{
            background: 'color-mix(in oklab, var(--t-fg) 5%, var(--t-bg))',
            border: `1px solid color-mix(in oklab, var(--t-fg) 15%, transparent)`,
          }}
        >
          {/* Bauhaus accent trio */}
          <div className="absolute top-3 right-4 flex items-center gap-1.5" aria-hidden="true">
            <span className="w-3 h-3" style={{ background: BRICK }} />
            <span className="w-3 h-3 rounded-full" style={{ background: BRASS }} />
            <span className="w-0 h-0" style={{ borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderBottom: `11px solid ${BLACK}` }} />
          </div>

          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-3"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            Your compound ({picked.length} piece{picked.length === 1 ? '' : 's'})
          </p>
          <p
            className="font-heading font-bold leading-[1] break-all"
            style={{
              fontSize: 'clamp(1.8rem, 4vw, 3.6rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.1em',
              color: picked.length ? 'var(--t-fg)' : 'var(--t-muted-fg)',
            }}
          >
            {compound || 'Nichts'}
          </p>
          <p
            className="font-body italic mt-3"
            style={{
              fontSize: 'clamp(0.95rem, 1.15vw, 1.15rem)',
              color: translation.famous ? BRICK : 'var(--t-muted-fg)',
            }}
          >
            {translation.famous && '★ '}
            {translation.english}
          </p>
        </div>

        {/* Piece shelf */}
        <div className="mt-10">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            The pieces
          </p>
          <div className="flex flex-wrap gap-2">
            {PIECES.map(p => {
              const active = picked.includes(p.word)
              return (
                <button
                  key={p.word}
                  onClick={() => togglePiece(p.word)}
                  className="font-mono px-4 py-2 rounded-sm text-sm transition-all duration-300"
                  style={{
                    background: active ? BRICK : 'transparent',
                    color: active ? '#F4F3EF' : 'var(--t-fg)',
                    border: `1px solid ${active ? BRICK : 'color-mix(in oklab, var(--t-fg) 25%, transparent)'}`,
                  }}
                  title={p.english}
                >
                  {p.word}
                  <span className="ml-2 opacity-60 text-[11px]">{p.english}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Famous presets */}
        <div className="mt-10">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4"
            style={{ color: BRASS }}
          >
            Famous compounds · load one
          </p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map(preset => (
              <button
                key={preset.word}
                onClick={() => loadPreset(preset)}
                className="font-heading italic px-4 py-2 rounded-sm text-base transition-colors"
                style={{
                  color: BRASS,
                  border: `1px dashed ${BRASS}`,
                }}
              >
                {preset.word}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
