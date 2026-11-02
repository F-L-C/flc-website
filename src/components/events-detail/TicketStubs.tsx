'use client'

import type { EventItem } from '@/lib/eventsContent'

export default function TicketStubs({ items }: { items: EventItem[] }) {
  if (!items.length) return null

  return (
    <section
      className="w-full py-24 border-y relative overflow-hidden"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        color: 'var(--t-fg)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-12">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            Admission
          </p>
          <h2
            className="font-heading font-bold leading-[1]"
            style={{
              fontSize: 'clamp(1.8rem, 3.4vw, 3rem)',
              letterSpacing: '-0.03em',
              paddingBottom: '0.08em',
              maxWidth: '20ch',
            }}
          >
            Tickets for{' '}
            <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
              what's next.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {items.map((e, i) => (
            <TicketStub key={e.slug} event={e} tilt={i % 2 === 0 ? -1.5 : 1.5} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TicketStub({ event, tilt }: { event: EventItem; tilt: number }) {
  const date = new Date(event.date)
  const day   = date.toLocaleDateString('en-GB', { day: '2-digit' })
  const month = date.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()
  const year  = date.toLocaleDateString('en-GB', { year: 'numeric' })

  return (
    <a
      href={`/events/${event.slug}`}
      className="ticket group block"
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      <style>{`
        .ticket { transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
        .ticket:hover { transform: rotate(0deg) translateY(-6px); }
        .ticket:hover .ticket-inner { box-shadow: 0 24px 48px rgba(0,0,0,0.3), 0 6px 12px rgba(0,0,0,0.2); }
      `}</style>
      <div
        className="ticket-inner relative flex overflow-hidden rounded-sm transition-shadow duration-500"
        style={{
          background: '#F7F3EA',
          color: '#121D1E',
          boxShadow: '0 12px 30px rgba(0,0,0,0.22), 0 3px 8px rgba(0,0,0,0.15)',
          minHeight: '220px',
        }}
      >
        {/* Date stub — left side, perforated */}
        <div
          className="shrink-0 flex flex-col items-center justify-center text-center px-5 py-6"
          style={{
            width: '120px',
            background: 'var(--color-primary)',
            color: '#F4F3EF',
          }}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-80">Admit one</span>
          <span
            className="font-heading font-bold leading-none mt-3"
            style={{
              fontSize: '3.4rem',
              letterSpacing: '-0.04em',
              paddingBottom: '0.08em',
            }}
          >
            {day}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.3em] mt-1">{month}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70 mt-1">{year}</span>
        </div>

        {/* Perforation */}
        <div
          aria-hidden="true"
          className="relative shrink-0 self-stretch"
          style={{
            width: '2px',
            background: `repeating-linear-gradient(to bottom,
              transparent 0 4px,
              rgba(0,0,0,0.25) 4px 8px
            )`,
          }}
        />
        {/* Notches */}
        <span
          aria-hidden="true"
          className="absolute left-[118px] -translate-x-1/2 w-4 h-4 rounded-full"
          style={{ top: '-8px', background: 'var(--t-bg)' }}
        />
        <span
          aria-hidden="true"
          className="absolute left-[118px] -translate-x-1/2 w-4 h-4 rounded-full"
          style={{ bottom: '-8px', background: 'var(--t-bg)' }}
        />

        {/* Main body */}
        <div className="flex-1 flex flex-col justify-between p-6">
          <div>
            <p
              className="font-mono text-[9px] uppercase tracking-[0.3em] mb-2"
              style={{ color: 'var(--color-primary)' }}
            >
              {event.type}
            </p>
            <h3
              className="font-heading font-bold leading-[1.1]"
              style={{
                fontSize: 'clamp(1.3rem, 1.8vw, 1.6rem)',
                letterSpacing: '-0.02em',
                paddingBottom: '0.08em',
              }}
            >
              {event.title}
            </h3>
            <p
              className="font-body text-sm mt-3 leading-relaxed"
              style={{ color: 'rgba(18,29,30,0.72)' }}
            >
              {event.overview}
            </p>
          </div>

          <div className="mt-4 flex items-end justify-between gap-4">
            <div className="flex-1">
              <p
                className="font-mono text-[9px] uppercase tracking-[0.3em] mb-1"
                style={{ color: 'rgba(18,29,30,0.5)' }}
              >
                Venue
              </p>
              <p className="font-body text-xs" style={{ color: '#121D1E' }}>
                {event.location}
              </p>
            </div>
            {/* QR-ish square */}
            <QrSquare />
          </div>
        </div>
      </div>
    </a>
  )
}

function QrSquare() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
      <rect width="56" height="56" fill="#121D1E" />
      {/* Finder-pattern corners */}
      {[[6, 6], [38, 6], [6, 38]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width="12" height="12" fill="#F7F3EA" />
          <rect x={x + 3} y={y + 3} width="6" height="6" fill="#121D1E" />
        </g>
      ))}
      {/* Noise cells */}
      {Array.from({ length: 60 }).map((_, i) => {
        const x = 22 + ((i * 7) % 30)
        const y = 22 + Math.floor(i / 5) * 2 + (((i * 13) % 2) * 2)
        if (x > 42 || y > 42) return null
        return (
          <rect key={i} x={x} y={y} width="2" height="2" fill="#F7F3EA" opacity={(i * 29) % 7 > 3 ? 1 : 0.3} />
        )
      })}
    </svg>
  )
}
