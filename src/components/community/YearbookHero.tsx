'use client'

import { useRef, useState } from 'react'
import type { RosterPerson } from '@/lib/communityContent'

export default function YearbookHero({
  people,
}: {
  people: RosterPerson[]
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const [hover, setHover] = useState<{ x: number; y: number; person: RosterPerson } | null>(null)

  function onMove(e: React.PointerEvent, person: RosterPerson) {
    const el = sectionRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setHover({ x: e.clientX - r.left, y: e.clientY - r.top, person })
  }
  function onLeave() {
    setHover(null)
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen overflow-hidden"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)', cursor: hover ? 'none' : 'default' }}
    >
      {/* Nav backdrop — theme-aware gradient so the FLC nav stays readable
          whether the page is dark teal or ivory. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 z-10"
        style={{
          background: `linear-gradient(to bottom,
            color-mix(in oklab, var(--t-bg) 95%, transparent) 0%,
            color-mix(in oklab, var(--t-bg) 55%, transparent) 60%,
            transparent 100%)`,
        }}
      />

      {/* Left-side headline column */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6">
            <p
              className="font-mono text-[10px] uppercase tracking-[0.3em] mb-4 inline-block px-3 py-1 rounded-full"
              style={{
                border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
                color: 'var(--t-fg)',
              }}
            >
              The Yearbook · 2019 — 2026
            </p>
            <h1
              className="font-heading font-bold leading-[0.98]"
              style={{
                fontSize: 'clamp(2.6rem, 6.6vw, 6rem)',
                letterSpacing: '-0.035em',
                paddingBottom: '0.1em',
                maxWidth: '16ch',
              }}
            >
              Every face{' '}
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
                we kept.
              </span>
            </h1>
            <p
              className="font-body mt-6 max-w-md text-base md:text-lg leading-relaxed"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              Hold your cursor over any portrait. {people.length} members have signed on to the Foreign Language Club across eight years. These are their names.
            </p>
          </div>
        </div>
      </div>

      {/* The collage — fills the lower half */}
      <div className="absolute inset-x-0 bottom-0 top-[55%] lg:top-[48%]">
        <Collage people={people} onMove={onMove} onLeave={onLeave} />
      </div>

      {/* The loupe cursor */}
      {hover && (
        <>
          <div
            className="pointer-events-none fixed z-50"
            style={{
              left: hover.x,
              top: hover.y,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <div
              className="rounded-full overflow-hidden"
              style={{
                width: 180,
                height: 180,
                border: '2px solid var(--color-primary)',
                boxShadow: '0 0 0 1px rgba(9,19,20,0.5), inset 0 0 24px rgba(0,0,0,0.35), 0 14px 36px rgba(0,0,0,0.45)',
                backgroundColor: '#000',
                backgroundImage: `url(${hover.person.photo})`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                backgroundSize: '420px auto',
              }}
            />
          </div>
          {/* Caption */}
          <div
            className="pointer-events-none fixed z-50 px-4 py-2 rounded-full whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em]"
            style={{
              left: hover.x,
              top: hover.y + 108,
              transform: 'translateX(-50%)',
              background: 'color-mix(in oklab, var(--t-bg) 92%, transparent)',
              color: 'var(--t-fg)',
              border: '1px solid color-mix(in oklab, var(--color-primary) 60%, transparent)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            {hover.person.name} · {hover.person.designation}
          </div>
        </>
      )}
    </section>
  )
}

function Collage({
  people, onMove, onLeave,
}: {
  people: RosterPerson[]
  onMove: (e: React.PointerEvent, p: RosterPerson) => void
  onLeave: () => void
}) {
  // Repeat the roster until we fill a dense grid for the collage.
  const dense = Array.from({ length: Math.max(1, Math.ceil(60 / Math.max(1, people.length))) })
    .flatMap(() => people)
    .slice(0, 60)

  return (
    <div
      className="w-full h-full grid gap-1 overflow-hidden"
      style={{
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridAutoRows: 'minmax(80px, 1fr)',
      }}
      onPointerLeave={onLeave}
    >
      {dense.map((p, i) => {
        // Jittered sizes to break the grid
        const spanCol = 1 + ((i * 7) % 3 === 0 ? 1 : 0)
        const spanRow = 1 + ((i * 11) % 4 === 0 ? 1 : 0)
        return (
          <div
            key={i}
            onPointerMove={e => onMove(e, p)}
            className="relative overflow-hidden"
            style={{
              gridColumn: `span ${spanCol}`,
              gridRow:    `span ${spanRow}`,
              background: `var(--t-bg) center/cover no-repeat url(${p.photo})`,
              filter: 'grayscale(100%) contrast(0.95) brightness(0.78)',
            }}
          >
            {/* Subtle overlay so the hero text stays readable in both themes */}
            <div
              className="absolute inset-0"
              style={{ background: 'color-mix(in oklab, var(--t-bg) 30%, transparent)' }}
              aria-hidden="true"
            />
          </div>
        )
      })}
    </div>
  )
}
