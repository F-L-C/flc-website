'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from './Reveal'
import type { Event } from '@/lib/types'

function formatEventDate(d: string) {
  const date = new Date(d)
  if (isNaN(date.getTime())) return { day: '--', month: '', year: '' }
  return {
    day: date.getDate().toString().padStart(2, '0'),
    month: date.toLocaleString('en', { month: 'short' }).toUpperCase(),
    year: date.getFullYear().toString(),
  }
}

const PLACEHOLDER = '/sample-image.png'
function hasRealImage(src: string) { return src && src !== PLACEHOLDER }

export default function Events({ events }: { events: Event[] }) {
  // Hooks must run on every render before any conditional return.
  const [expanded, setExpanded] = useState<string | null>(null)
  if (events.length === 0) return null

  const sorted = [...events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <section id="events" className="py-24 md:py-32" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-end justify-between mb-16">
          <div>
            <Reveal>
              <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--t-muted-fg)' }}>Events</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.1]" style={{ color: 'var(--t-fg)' }}>
                What&rsquo;s happening.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link href="/events" className="hidden md:block font-body text-sm transition-opacity hover:opacity-70" style={{ color: 'var(--t-muted-fg)' }}>
              All events &rarr;
            </Link>
          </Reveal>
        </div>

        {/* Accordion slices */}
        <div className="flex flex-col">
          {sorted.slice(0, 5).map((event, i) => {
            const { day, month, year } = formatEventDate(event.date)
            const isExpanded = expanded === event.id
            const hasImage = hasRealImage(event.coverImage)

            return (
              <Reveal key={event.id} delay={i * 60}>
                <div
                  className="group relative overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] cursor-pointer"
                  style={{
                    borderBottom: '1px solid var(--t-border)',
                    height: isExpanded ? '420px' : '72px',
                  }}
                  onMouseEnter={() => setExpanded(event.id)}
                  onMouseLeave={() => setExpanded(null)}
                >
                  {/* Background image with ripple-like distortion via CSS */}
                  {hasImage && isExpanded && (
                    <div className="absolute inset-0 transition-all duration-700" style={{ opacity: isExpanded ? 1 : 0 }}>
                      <Image
                        src={event.coverImage}
                        alt={event.title}
                        fill
                        className="object-cover transition-transform duration-1000"
                        style={{
                          transform: isExpanded ? 'scale(1.05)' : 'scale(1.2)',
                          filter: isExpanded ? 'none' : 'blur(10px)',
                        }}
                        sizes="100vw"
                      />
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--t-bg) 30%, transparent 80%)' }} />
                    </div>
                  )}

                  {/* No-image fallback: gradient with date watermark */}
                  {!hasImage && isExpanded && (
                    <div className="absolute inset-0 transition-opacity duration-500" style={{ opacity: isExpanded ? 1 : 0 }}>
                      <div
                        className="absolute inset-0"
                        style={{ background: `linear-gradient(135deg, var(--color-deep), var(--color-primary))` }}
                      />
                      <span
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-heading text-[12rem] font-bold leading-none select-none pointer-events-none"
                        style={{ color: 'var(--t-fg)', opacity: 0.04 }}
                      >
                        {day}
                      </span>
                      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, var(--t-bg) 20%, transparent 70%)' }} />
                    </div>
                  )}

                  {/* RGB-split water ripple on expand */}
                  {isExpanded && (
                    <span
                      className="ripple-sweep absolute z-20 rounded-full pointer-events-none"
                      style={{ left: '8%', top: '50%', width: '120px', height: '120px', marginTop: '-60px', border: '1px solid var(--color-primary)' }}
                      aria-hidden="true"
                    />
                  )}

                  {/* Content */}
                  <div className="relative z-10 flex items-center h-full px-2 md:px-6">
                    {/* Collapsed: thin horizontal slice */}
                    <div className={`flex items-center gap-6 w-full transition-all duration-500 ${isExpanded ? 'opacity-0 absolute' : 'opacity-100'}`}>
                      <span className="font-heading text-lg font-bold w-16 flex-shrink-0" style={{ color: 'var(--t-fg)' }}>{day}</span>
                      <span className="font-body text-[9px] uppercase tracking-widest w-12 flex-shrink-0" style={{ color: 'var(--t-muted-fg)' }}>{month}</span>
                      <span className="font-heading text-base font-semibold flex-1 truncate" style={{ color: 'var(--t-fg)' }}>{event.title}</span>
                      <span className="font-body text-[9px] uppercase tracking-wider flex-shrink-0" style={{ color: 'var(--color-primary)' }}>{event.type}</span>
                    </div>

                    {/* Expanded: poster view */}
                    <div className={`flex flex-col justify-end py-12 w-full transition-opacity duration-700 ${isExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                      <span className="font-body text-[9px] uppercase tracking-wider mb-3 inline-block px-3 py-1 rounded-full w-fit" style={{ color: 'var(--color-ivory)', background: 'var(--color-primary)' }}>
                        {event.type}
                      </span>
                      <h3 className={`font-heading text-3xl md:text-4xl font-bold leading-snug ${isExpanded ? 'rgb-split-in' : ''}`} style={{ color: 'var(--t-fg)' }}>
                        {event.title}
                      </h3>
                      <p className="font-body text-sm mt-3" style={{ color: 'var(--t-muted-fg)' }}>
                        {day} {month} {year} &middot; {event.time} &middot; {event.location}
                      </p>
                      {event.description && (
                        <p className="font-body text-sm mt-4 max-w-lg" style={{ color: 'var(--t-muted-fg)', opacity: 0.6 }}>
                          {event.description.split('.').slice(0, 2).join('.') + '.'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
