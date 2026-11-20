'use client'

import { useRef } from 'react'
import Link from 'next/link'
import type { EditorialItem } from '@/lib/editorialContent'

export default function MagazineRack({ items }: { items: EditorialItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)

  return (
    <section
      className="w-full h-full flex flex-col justify-center relative overflow-hidden"
      style={{ background: 'var(--t-bg)' }}
    >
      {/* Section header */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-6 flex items-end justify-between">
        <div>
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-2"
            style={{ color: 'var(--color-primary)' }}
          >
            Newsletters
          </p>
          <h2
            className="font-heading font-bold leading-[1.05]"
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.08em',
            }}
          >
            On the rack.
          </h2>
        </div>
        <span
          className="font-mono text-xs hidden md:inline"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Hover · pull one out
        </span>
      </div>

      {/* The rack */}
      <div
        ref={trackRef}
        className="w-full overflow-x-auto overflow-y-visible"
        style={{
          scrollbarWidth: 'none',
          perspective: '1800px',
          perspectiveOrigin: 'center 90%',
        }}
      >
        <style>{`
          .mag-rack::-webkit-scrollbar { display: none; }
          .mag-slot:hover .mag-cover { transform: rotateX(-14deg) translateY(-28px) translateZ(28px); }
          .mag-slot:hover .mag-caption { opacity: 1; transform: translateY(0); }
        `}</style>
        <div
          className="mag-rack flex gap-6 items-end pl-6 md:pl-12 lg:pl-20 pr-6 md:pr-12 lg:pr-20"
          style={{ paddingTop: '8vh', paddingBottom: '6vh' }}
        >
          {items.map((n, i) => (
            <Link
              key={n.slug}
              href={`/editorial/newsletter/${n.slug}`}
              className="mag-slot group relative shrink-0 block"
              style={{
                width: 'clamp(200px, 18vw, 260px)',
                perspective: '1600px',
              }}
            >
              {/* The cover — tilted back, flips forward on hover */}
              <div
                className="mag-cover relative overflow-hidden rounded-sm shadow-xl transition-transform duration-500 ease-out origin-bottom"
                style={{
                  aspectRatio: '9/13',
                  transform: `rotateX(16deg) translateZ(0px)`,
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.35), 0 6px 12px rgba(0,0,0,0.25)',
                }}
              >
                {n.image ? (
                  <img
                    src={n.image}
                    alt={n.title}
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center text-[11px] uppercase tracking-[0.2em]"
                    style={{ background: '#1b2a2b', color: 'rgba(244,243,239,0.4)' }}
                  >
                    No cover
                  </div>
                )}
                {/* Issue number stripe */}
                <div
                  className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-[0.3em] px-2 py-1 rounded"
                  style={{
                    background: 'rgba(9,19,20,0.78)',
                    color: '#F4F3EF',
                  }}
                >
                  N° {String(n.issueNumber ?? 0).padStart(2, '0')}
                </div>
                {/* Title band at the bottom */}
                <div
                  className="absolute inset-x-0 bottom-0 p-4 pt-10"
                  style={{
                    background: 'linear-gradient(to top, rgba(9,19,20,0.92) 0%, rgba(9,19,20,0.4) 60%, transparent 100%)',
                  }}
                >
                  <h3
                    className="font-heading font-bold leading-[1.1]"
                    style={{
                      fontSize: '1rem',
                      letterSpacing: '-0.02em',
                      color: '#F4F3EF',
                      paddingBottom: '0.08em',
                    }}
                  >
                    {n.title}
                  </h3>
                </div>
              </div>

              {/* The wire-rack visual — thin bar across the bottom */}
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[3px]"
                style={{
                  background: 'color-mix(in oklab, var(--t-fg) 35%, transparent)',
                  boxShadow: '0 1px 0 rgba(0,0,0,0.4)',
                  transform: 'translateY(100%)',
                }}
              />

              {/* Caption under the slot — fades in on hover */}
              <div
                className="mag-caption absolute left-0 right-0 top-full mt-5 opacity-0 transition-all duration-500 ease-out text-center"
                style={{ transform: 'translateY(8px)' }}
              >
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.3em]"
                  style={{ color: 'var(--t-muted-fg)' }}
                >
                  {formatDate(n.date)}
                </p>
                <p
                  className="font-body italic text-xs mt-1"
                  style={{ color: 'var(--t-fg)', opacity: 0.8 }}
                >
                  by {n.author}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}
