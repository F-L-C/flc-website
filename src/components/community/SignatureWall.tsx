'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { RosterPerson } from '@/lib/communityContent'

export default function SignatureWall({
  years, roster,
}: {
  years: number[]
  roster: Record<number, RosterPerson[]>
}) {
  const [active, setActive] = useState(years[0])
  const gridRef = useRef<HTMLDivElement>(null)
  const people = roster[active] ?? []

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('.sw-card') ?? []
    if (!cards.length) return
    if (reduced) { gsap.set(cards, { opacity: 1, y: 0 }); return }
    gsap.fromTo(cards, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 })
  }, [active])

  return (
    <section
      className="w-full py-24"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-6"
          style={{ color: 'var(--color-primary)' }}
        >
          The Signature Wall
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* LHS year selector */}
          <nav className="lg:col-span-3">
            <ol className="lg:sticky lg:top-28 flex lg:flex-col gap-4 lg:gap-5 overflow-x-auto lg:overflow-visible">
              {years.map(y => {
                const isActive = y === active
                return (
                  <li key={y}>
                    <button
                      onClick={() => setActive(y)}
                      className="font-heading font-bold leading-[0.95] transition-all duration-500 text-left"
                      style={{
                        fontSize: isActive ? 'clamp(3rem, 5.5vw, 5rem)' : 'clamp(1rem, 1.3vw, 1.3rem)',
                        letterSpacing: '-0.02em',
                        color: isActive ? 'var(--t-fg)' : 'var(--t-muted-fg)',
                        opacity: isActive ? 1 : 0.5,
                        paddingBottom: '0.08em',
                      }}
                    >
                      {y}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          {/* RHS grid */}
          <div ref={gridRef} className="lg:col-span-9">
            <h2
              className="font-body text-[11px] uppercase tracking-[0.3em] mb-8"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              Class of {active} · {people.length} {people.length === 1 ? 'member' : 'members'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
              {people.map(p => (
                <SignatureCard key={p.name + active} person={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SignatureCard({ person }: { person: RosterPerson }) {
  return (
    <article className="sw-card group">
      <div className="relative overflow-hidden mb-5" style={{ aspectRatio: '3/4' }}>
        <div
          className="absolute inset-0 bg-center bg-cover transition-all duration-700"
          style={{
            backgroundImage: `url(${person.photo})`,
            filter: 'grayscale(100%)',
          }}
        />
        <style>{`
          .sw-card:hover > div > div:first-child { filter: grayscale(0%) !important; transform: scale(1.03); }
          .sw-card:hover .sw-sig path { stroke-dashoffset: 0 !important; transition: stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1); }
        `}</style>

        {/* Signature overlay — stroke-draws on hover */}
        <SignatureSvg seed={person.name} />
      </div>
      <h3
        className="font-heading font-bold leading-[1.1] mb-2"
        style={{
          fontSize: 'clamp(1.1rem, 1.4vw, 1.4rem)',
          letterSpacing: '-0.02em',
          paddingBottom: '0.08em',
        }}
      >
        {person.name}
      </h3>
      <p
        className="font-mono text-[10px] uppercase tracking-[0.22em] leading-[1.6]"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {person.designation}
        <br />
        {person.department}
        <br />
        {person.tenure}
      </p>
    </article>
  )
}

function SignatureSvg({ seed }: { seed: string }) {
  const sigRef = useRef<SVGPathElement>(null)

  // Deterministic small PRNG so the same name always produces the same squiggle.
  const prng = (() => {
    let h = 2166136261
    for (let i = 0; i < seed.length; i++) { h = (h ^ seed.charCodeAt(i)) * 16777619 }
    return () => { h = (h * 48271) % 0x7fffffff; return (h & 0xffff) / 0xffff }
  })()

  // 5–6 curve segments → a loose signature across a 220×60 box.
  const w = 220, h = 60
  let d = `M ${8 + prng() * 12} ${30 + prng() * 10}`
  const segments = 5
  for (let i = 1; i <= segments; i++) {
    const x = (w * i) / (segments + 1)
    const y = 20 + prng() * 24
    const cx = x - 20 - prng() * 20
    const cy = 10 + prng() * 40
    d += ` Q ${cx} ${cy}, ${x} ${y}`
  }
  // Final flourish tail
  d += ` L ${w - 20 - prng() * 18} ${h - 10}`

  // Set stroke-dash on mount so the hover transition has something to animate.
  useEffect(() => {
    const el = sigRef.current
    if (!el) return
    const len = el.getTotalLength()
    el.style.strokeDasharray = `${len}`
    el.style.strokeDashoffset = `${len}`
  }, [])

  return (
    <svg
      className="sw-sig absolute left-4 bottom-4 pointer-events-none"
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
    >
      <path
        ref={sigRef}
        d={d}
        fill="none"
        stroke="#F4F3EF"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.5))',
          transition: 'stroke-dashoffset 0.3s linear',
        }}
      />
    </svg>
  )
}
