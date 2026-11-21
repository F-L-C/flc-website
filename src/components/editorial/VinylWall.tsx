'use client'

import Link from 'next/link'
import type { EditorialItem } from '@/lib/editorialContent'

export default function VinylWall({ items }: { items: EditorialItem[] }) {
  const shown = items.slice(0, 4)
  return (
    <section
      className="w-full h-full flex flex-col justify-center relative overflow-hidden py-10"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-10">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            Recommendations
          </p>
          <h2
            className="font-heading font-bold leading-[1]"
            style={{
              fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.08em',
            }}
          >
            Pull a{' '}
            <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
              record from the shelf.
            </span>
          </h2>
        </div>

        {/* Reserve space below each slot for the hover caption (title + "Rec. by ..."),
            which is absolutely positioned at top-full and would otherwise overlap the
            archive link below. */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pb-20">
          {shown.map(r => <VinylSlot key={r.slug} rec={r} />)}
        </div>

        {items.length > 4 && (
          <Link
            href="/editorial/recommendations"
            className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.3em] hover:opacity-80 transition-opacity"
            style={{ color: 'var(--color-primary)' }}
          >
            {items.length - 4} more in the archive →
          </Link>
        )}
      </div>
    </section>
  )
}

function VinylSlot({ rec: r }: { rec: EditorialItem }) {
  // Pick a label colour per kind — books brass, films crimson.
  const labelColor = r.recKind === 'book' ? '#C89844' : '#C04D4D'
  const kindLabel = (r.recKind ?? r.category).toUpperCase()

  return (
    <Link
      href={`/editorial/${r.slug}`}
      className="vinyl-slot group relative block"
      style={{ aspectRatio: '1 / 1' }}
    >
      <style>{`
        .vinyl-record {
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
          animation: vinyl-idle 0s linear infinite paused;
        }
        .vinyl-slot:hover .vinyl-record {
          transform: translateX(32%) rotate(360deg);
          animation: vinyl-spin 6s linear infinite;
        }
        @keyframes vinyl-spin {
          from { transform: translateX(32%) rotate(0deg); }
          to   { transform: translateX(32%) rotate(360deg); }
        }
        .vinyl-slot:hover .vinyl-sleeve { transform: translateX(-4%) rotate(-1deg); }
        .vinyl-slot:hover .vinyl-caption { opacity: 1; transform: translateY(0); }
      `}</style>

      {/* The vinyl record — behind the sleeve, slides out on hover */}
      <div
        className="vinyl-record absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(circle at center,
            ${labelColor} 0%,
            ${labelColor} 18%,
            #091314 18.5%,
            #0D1C1E 40%,
            #091314 60%,
            #0D1C1E 85%,
            #091314 100%
          )`,
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5), 0 10px 30px rgba(0,0,0,0.4)',
        }}
      >
        {/* Grooves — fine concentric lines */}
        <div
          className="absolute inset-[6%] rounded-full pointer-events-none"
          style={{
            background: `repeating-radial-gradient(circle at center, transparent 0 2px, rgba(255,255,255,0.025) 2px 3px)`,
          }}
          aria-hidden="true"
        />
        {/* Centre label with title */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-center p-2"
          style={{
            width: '34%', height: '34%',
            borderRadius: '50%',
            background: labelColor,
            boxShadow: 'inset 0 0 12px rgba(0,0,0,0.3)',
          }}
        >
          <span
            className="font-mono text-[8px] uppercase tracking-[0.22em] leading-tight"
            style={{ color: '#F4F3EF' }}
          >
            {kindLabel}
          </span>
        </div>
        {/* Centre spindle hole */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width: '3%', height: '3%', background: 'var(--t-bg)' }}
          aria-hidden="true"
        />
      </div>

      {/* The sleeve — on top of the record, slides left slightly on hover */}
      <div
        className="vinyl-sleeve absolute inset-0 overflow-hidden rounded-sm transition-transform duration-700 ease-out"
        style={{
          boxShadow: '0 16px 32px rgba(0,0,0,0.4), 0 4px 10px rgba(0,0,0,0.3)',
          border: '1px solid rgba(0,0,0,0.3)',
        }}
      >
        <img
          src={r.image}
          alt={r.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Sleeve corner wear */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 90% 90%, rgba(255,255,255,0.1) 0%, transparent 25%)',
          }}
          aria-hidden="true"
        />
      </div>

      {/* Caption under the slot — fades in on hover */}
      <div
        className="vinyl-caption absolute left-0 right-0 top-full mt-4 opacity-0 transition-all duration-500 ease-out"
        style={{ transform: 'translateY(6px)' }}
      >
        <h3
          className="font-heading font-bold leading-[1.1]"
          style={{
            fontSize: '1rem',
            letterSpacing: '-0.02em',
            color: 'var(--t-fg)',
            paddingBottom: '0.08em',
          }}
        >
          {r.title}
        </h3>
        <p className="font-body italic text-xs mt-1" style={{ color: 'var(--t-muted-fg)' }}>
          Rec. by {r.author}
        </p>
      </div>
    </Link>
  )
}
