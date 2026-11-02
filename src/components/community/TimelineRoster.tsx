'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { RosterPerson } from '@/lib/communityContent'

export default function TimelineRoster({
  years, roster,
}: {
  years: number[]
  roster: Record<number, RosterPerson[]>
}) {
  const [active, setActive] = useState(years[0])
  const gridRef = useRef<HTMLDivElement>(null)

  const people = roster[active] ?? []

  // Stagger-fade cards whenever `active` changes.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const cards = gridRef.current?.querySelectorAll<HTMLElement>('.roster-card') ?? []
    if (!cards.length) return
    if (reduced) {
      gsap.set(cards, { opacity: 1, y: 0 })
      return
    }
    gsap.fromTo(
      cards,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.07 },
    )
  }, [active])

  return (
    <section
      className="w-full py-28"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-10"
          style={{ color: 'var(--color-primary)' }}
        >
          The Timeline Roster
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sticky LHS — year selector */}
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
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {y}
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          {/* RHS — grid */}
          <div ref={gridRef} className="lg:col-span-9">
            <div className="mb-10 flex items-end justify-between">
              <h2
                className="font-body text-[11px] uppercase tracking-[0.3em]"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                Class of {active} · {people.length} {people.length === 1 ? 'member' : 'members'}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
              {people.map(p => (
                <RosterCard key={p.name + active} person={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function RosterCard({ person }: { person: RosterPerson }) {
  return (
    <article className="roster-card">
      <div className="relative overflow-hidden mb-5" style={{ aspectRatio: '3/4' }}>
        <div
          className="absolute inset-0 bg-center bg-cover transition-all duration-700"
          style={{
            backgroundImage: `url(${person.photo})`,
            filter: 'grayscale(100%)',
          }}
        />
        <style>{`
          .roster-card:hover > div > div { filter: grayscale(0%) !important; transform: scale(1.03); }
        `}</style>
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
        style={{
          color: 'var(--t-muted-fg)',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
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
