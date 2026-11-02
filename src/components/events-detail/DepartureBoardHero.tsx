'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import type { EventItem } from '@/lib/eventsContent'

export default function DepartureBoardHero({ upcoming }: { upcoming: EventItem[] }) {
  const headRef = useRef<HTMLDivElement>(null)

  // Headline reveal
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    gsap.fromTo(
      headRef.current?.querySelectorAll('.db-rev') || [],
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.15 },
    )
  }, [])

  // Keep repeating the upcoming list to fill 4 rows if we have fewer events.
  const padded: EventItem[] = []
  while (padded.length < 4) padded.push(...upcoming)
  const rows = padded.slice(0, 4)

  return (
    <section
      className="relative w-full min-h-screen overflow-hidden"
      style={{
        background: 'var(--t-bg)',
        color: 'var(--t-fg)',
      }}
    >
      {/* Nav backdrop — theme-aware */}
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

      <div
        ref={headRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-10"
      >
        <p
          className="db-rev font-mono text-[10px] uppercase tracking-[0.3em] mb-4 inline-block px-3 py-1 rounded-full"
          style={{
            border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
            color: 'var(--t-fg)',
          }}
        >
          FLC · Timetable
        </p>
        <h1
          className="db-rev font-heading font-bold leading-[0.98]"
          style={{
            fontSize: 'clamp(2.6rem, 6.8vw, 6.2rem)',
            letterSpacing: '-0.035em',
            paddingBottom: '0.1em',
            maxWidth: '18ch',
          }}
        >
          Next on the{' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
            board.
          </span>
        </h1>
        <p
          className="db-rev font-body mt-6 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          A live departure board of what the Foreign Language Club is doing next.
          Rows refresh every few seconds. Eight years of past gatherings in the archive below.
        </p>
      </div>

      {/* The board */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-20">
        <DepartureBoard rows={rows} />
      </div>
    </section>
  )
}

function DepartureBoard({ rows }: { rows: EventItem[] }) {
  return (
    <div
      className="w-full rounded-sm overflow-hidden"
      style={{
        background: '#0A1314',
        border: '1px solid rgba(244,243,239,0.15)',
        boxShadow: 'inset 0 0 40px rgba(0,0,0,0.5), 0 24px 48px rgba(0,0,0,0.4)',
      }}
    >
      {/* Column headings */}
      <div
        className="grid gap-4 px-6 md:px-10 py-3 font-mono text-[9px] uppercase tracking-[0.3em]"
        style={{
          gridTemplateColumns: '72px 1fr 180px 120px',
          borderBottom: '1px solid rgba(244,243,239,0.15)',
          background: 'rgba(255,255,255,0.03)',
          color: 'rgba(217,232,229,0.5)',
        }}
      >
        <span>Date</span>
        <span>Event</span>
        <span className="hidden md:inline">Location</span>
        <span className="text-right">Status</span>
      </div>

      {/* Rows */}
      {rows.map((e, i) => (
        <BoardRow key={e.slug + i} event={e} index={i} />
      ))}
    </div>
  )
}

function BoardRow({ event, index }: { event: EventItem; index: number }) {
  const date = new Date(event.date)
  const dateCell = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase().replace(' ', '/')

  return (
    <a
      href={`/events/${event.slug}`}
      className="group grid gap-4 px-6 md:px-10 py-5 items-center hover:bg-white/[0.03] transition-colors"
      style={{
        gridTemplateColumns: '72px 1fr 180px 120px',
        borderBottom: index < 3 ? '1px solid rgba(244,243,239,0.1)' : 'none',
      }}
    >
      <Flap text={dateCell} charWidth={14} delay={index * 100} />
      <Flap text={event.title.toUpperCase()} max={28} delay={index * 100 + 150} />
      <span className="hidden md:block">
        <Flap text={event.location.toUpperCase()} max={14} delay={index * 100 + 300} muted />
      </span>
      <span className="justify-self-end">
        <Flap text="ON TIME" charWidth={11} delay={index * 100 + 450} tone="#9FC97F" />
      </span>
    </a>
  )
}

function Flap({
  text, max, delay = 0, muted = false, charWidth = 13, tone,
}: { text: string; max?: number; delay?: number; muted?: boolean; charWidth?: number; tone?: string }) {
  const chars = (text.length > (max ?? 999) ? text.slice(0, (max ?? 999) - 1) + '…' : text).padEnd(max ?? 0, ' ').split('')
  const [resolved, setResolved] = useState<string[]>(() => chars.map(() => ' '))

  useEffect(() => {
    const timers: number[] = []
    chars.forEach((c, i) => {
      const t = window.setTimeout(() => {
        setResolved(prev => {
          const next = [...prev]
          next[i] = c
          return next
        })
      }, delay + i * 50)
      timers.push(t)
    })
    return () => timers.forEach(clearTimeout)
  }, [text, delay])

  return (
    <span
      className="flap-row inline-flex gap-[2px] font-mono"
      style={{
        fontSize: '18px',
        letterSpacing: '0.05em',
      }}
    >
      {resolved.map((ch, i) => (
        <span
          key={i}
          className="flap-cell inline-flex items-center justify-center shrink-0"
          style={{
            width: charWidth,
            height: 26,
            background: '#1a2b2d',
            color: tone ?? (muted ? 'rgba(244,243,239,0.6)' : '#F4F3EF'),
            borderRadius: '2px',
            boxShadow: 'inset 0 -1px 0 rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          <span
            key={ch + '-' + i}
            style={{ animation: 'flap-rotate 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            {ch === ' ' ? ' ' : ch}
          </span>
        </span>
      ))}
      <style>{`
        @keyframes flap-rotate {
          0%   { transform: rotateX(-90deg); opacity: 0; }
          60%  { transform: rotateX(10deg);  opacity: 1; }
          100% { transform: rotateX(0deg);   opacity: 1; }
        }
      `}</style>
    </span>
  )
}
