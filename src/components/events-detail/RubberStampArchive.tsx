'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { EventItem } from '@/lib/eventsContent'

gsap.registerPlugin(ScrollTrigger)

export default function RubberStampArchive({
  items, years,
}: {
  items: EventItem[]
  years: number[]
}) {
  const [year, setYear] = useState<number | 'all'>('all')
  const sectionRef = useRef<HTMLElement>(null)

  const filtered = useMemo(() => {
    if (year === 'all') return items
    return items.filter(e => e.year === year)
  }, [items, year])

  // Stamp slam on each placard as it enters view
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const stamps = sectionRef.current?.querySelectorAll<HTMLElement>('.rs-stamp') ?? []
    stamps.forEach(s => {
      gsap.fromTo(
        s,
        { scale: 2.6, opacity: 0, rotate: Number(s.dataset.rot) || 10 },
        {
          scale: 1, opacity: 0.88, rotate: Number(s.dataset.rot) || 10,
          duration: 0.45, ease: 'power4.out',
          scrollTrigger: { trigger: s, start: 'top 85%', toggleActions: 'play none none reset' },
        },
      )
    })
  }, [filtered])

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 relative"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* Header + rolodex year filter */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-14">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
              style={{ color: 'var(--color-primary)' }}
            >
              The Archive
            </p>
            <h2
              className="font-heading font-bold leading-[1]"
              style={{
                fontSize: 'clamp(1.8rem, 3.4vw, 2.8rem)',
                letterSpacing: '-0.03em',
                paddingBottom: '0.08em',
                maxWidth: '20ch',
              }}
            >
              Every gathering,{' '}
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
                stamped & filed.
              </span>
            </h2>
          </div>
          <Rolodex years={years} active={year} onChange={setYear} />
        </div>
      </div>

      {/* Placards */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {filtered.length === 0 ? (
          <p className="font-body text-sm py-20" style={{ color: 'var(--t-muted-fg)' }}>
            No events archived for this year.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {filtered.map((e, i) => (
              <Placard key={e.slug} event={e} rot={(((i * 17) % 7) - 3)} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Rolodex({
  years, active, onChange,
}: {
  years: number[]
  active: number | 'all'
  onChange: (y: number | 'all') => void
}) {
  const all: (number | 'all')[] = ['all', ...years]
  const activeIdx = all.findIndex(y => y === active)

  function prev() { onChange(all[(activeIdx - 1 + all.length) % all.length]) }
  function next() { onChange(all[(activeIdx + 1) % all.length]) }

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={prev}
        className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        style={{
          border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
          color: 'var(--t-fg)',
        }}
        aria-label="Previous year"
      >
        ←
      </button>

      {/* The rolodex itself — 3D stack of cards */}
      <div
        className="relative"
        style={{
          width: 150,
          height: 72,
          perspective: '600px',
        }}
      >
        {all.map((y, i) => {
          const offset = i - activeIdx
          const absOffset = Math.abs(offset)
          if (absOffset > 2) return null
          const isActive = offset === 0
          return (
            <div
              key={y}
              className="absolute inset-0 flex items-center justify-center rounded-sm transition-all duration-500 ease-out"
              style={{
                background: isActive
                  ? 'var(--color-primary)'
                  : 'color-mix(in oklab, var(--t-fg) 10%, var(--t-bg))',
                color: isActive ? 'var(--t-bg)' : 'var(--t-muted-fg)',
                border: '1px solid color-mix(in oklab, var(--t-fg) 20%, transparent)',
                transform: `
                  translateY(${offset * 8}px)
                  translateZ(${-absOffset * 20}px)
                  rotateX(${offset * -8}deg)
                `,
                opacity: isActive ? 1 : 0.5 - (absOffset - 1) * 0.2,
                zIndex: 10 - absOffset,
                boxShadow: isActive ? '0 10px 24px rgba(0,0,0,0.3)' : 'none',
                transformStyle: 'preserve-3d',
              }}
            >
              <span
                className="font-heading font-bold leading-none"
                style={{
                  fontSize: isActive ? '2rem' : '1.4rem',
                  letterSpacing: '-0.03em',
                  paddingBottom: '0.08em',
                }}
              >
                {y === 'all' ? 'ALL' : y}
              </span>
            </div>
          )
        })}
      </div>

      <button
        onClick={next}
        className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
        style={{
          border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
          color: 'var(--t-fg)',
        }}
        aria-label="Next year"
      >
        →
      </button>
    </div>
  )
}

function Placard({ event: e, rot }: { event: EventItem; rot: number }) {
  return (
    <a href={`/events/${e.slug}`} className="placard group relative block">
      {/* Rubber stamp */}
      <div
        className="rs-stamp absolute z-30 top-4 right-4 pointer-events-none"
        data-rot={rot}
        style={{
          opacity: 0,
          transform: `rotate(${rot}deg) scale(2.6)`,
          padding: '6px 10px',
          border: '2px solid #C04D4D',
          color: '#C04D4D',
          borderRadius: '2px',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          fontSize: '9px',
          lineHeight: 1,
          letterSpacing: '0.18em',
          textAlign: 'center',
          textTransform: 'uppercase',
          background: 'transparent',
          boxShadow: '0 0 0 1px #C04D4D33 inset',
          mixBlendMode: 'multiply',
        }}
      >
        Date Received
        <br />
        <span style={{ fontSize: '14px', letterSpacing: '0.1em' }}>
          {formatDay(e.date)}
        </span>
      </div>

      <div className="relative overflow-hidden mb-5" style={{ aspectRatio: '4/3' }}>
        <div
          className="absolute inset-0 bg-center bg-cover transition-all duration-700 group-hover:scale-[1.03]"
          style={{
            backgroundImage: `url(${e.image})`,
            filter: 'grayscale(100%)',
          }}
        />
        <style>{`
          .placard:hover > div.relative > div { filter: grayscale(0%) !important; }
        `}</style>
      </div>

      <p
        className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {e.year} · {formatDay(e.date)} · {e.type}
      </p>
      <h3
        className="font-heading font-bold leading-[1.1] mb-3"
        style={{
          fontSize: 'clamp(1.3rem, 1.8vw, 1.75rem)',
          letterSpacing: '-0.02em',
          color: 'var(--t-fg)',
          paddingBottom: '0.08em',
        }}
      >
        {e.title}
      </h3>
      <p
        className="font-body text-sm leading-[1.6] mb-5"
        style={{
          color: 'var(--t-muted-fg)',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}
      >
        {e.overview}
      </p>
      <p
        className="font-mono text-[10px] uppercase tracking-[0.22em] mb-5"
        style={{ color: 'var(--t-fg)', opacity: 0.6 }}
      >
        {e.location}
      </p>

      {/* Guest line — italic serif with hand-drawn stroke-draw signatures on hover */}
      <p
        className="font-heading italic leading-snug pt-4 border-t"
        style={{
          fontSize: '0.95rem',
          color: 'var(--color-primary)',
          borderColor: 'var(--t-border)',
        }}
      >
        <span
          className="font-mono not-italic text-[10px] uppercase tracking-[0.25em] mr-2"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Featuring
        </span>
        {e.chiefGuests.join(' · ')}
      </p>
    </a>
  )
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()
}
