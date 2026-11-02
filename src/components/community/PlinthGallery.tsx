'use client'

import { useRef, useState } from 'react'
import type { Patron } from '@/lib/communityContent'

export default function PlinthGallery({ patrons }: { patrons: Patron[] }) {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section
      className="w-full py-28 border-t relative overflow-hidden"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        color: 'var(--t-fg)',
      }}
    >
      {/* Section header */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-16">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-4"
          style={{ color: 'var(--color-primary)' }}
        >
          With gratitude
        </p>
        <h2
          className="font-heading font-bold leading-[1.05]"
          style={{
            fontSize: 'clamp(2rem, 3.6vw, 3.2rem)',
            letterSpacing: '-0.02em',
            paddingBottom: '0.1em',
            maxWidth: '20ch',
          }}
        >
          Our Patrons,{' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
            on the plinth.
          </span>
        </h2>
      </div>

      {/* Gallery floor */}
      <div
        className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-8"
        onPointerLeave={() => setActive(null)}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-16">
          {patrons.map(p => (
            <Plinth
              key={p.name}
              patron={p}
              focused={active === p.name}
              dimmed={active !== null && active !== p.name}
              onEnter={() => setActive(p.name)}
            />
          ))}
        </div>

        {/* Marble floor line */}
        <div
          className="w-full mt-6 h-16 relative"
          aria-hidden="true"
          style={{
            background: `linear-gradient(to bottom,
              color-mix(in oklab, var(--t-fg) 8%, transparent) 0px,
              color-mix(in oklab, var(--t-fg) 2%, transparent) 50%,
              transparent 100%
            )`,
            borderTop: '1px solid color-mix(in oklab, var(--t-fg) 20%, transparent)',
          }}
        />
      </div>
    </section>
  )
}

function Plinth({
  patron, focused, dimmed, onEnter,
}: {
  patron: Patron; focused: boolean; dimmed: boolean; onEnter: () => void
}) {
  const ref = useRef<HTMLAnchorElement>(null)

  return (
    <a
      ref={ref}
      href={patron.link}
      target="_blank"
      rel="noopener noreferrer"
      onPointerEnter={onEnter}
      className="plinth group relative flex flex-col items-center transition-opacity duration-500"
      style={{ opacity: dimmed ? 0.3 : 1 }}
    >
      {/* Conic-gradient spotlight above the plinth (fades in on focus) */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none transition-opacity duration-500"
        style={{
          left: '50%',
          top: '-30%',
          transform: 'translateX(-50%)',
          width: '180%',
          height: '160%',
          background: `conic-gradient(from 180deg at 50% 100%,
            transparent 0deg,
            transparent 160deg,
            color-mix(in oklab, var(--color-primary) 32%, transparent) 180deg,
            transparent 200deg,
            transparent 360deg
          )`,
          filter: 'blur(14px)',
          opacity: focused ? 0.9 : 0,
          mixBlendMode: 'screen',
        }}
      />

      {/* Logo artwork — flattened to silhouette by default, colour on focus */}
      <div
        className="relative w-full h-20 md:h-24 flex items-center justify-center overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-center bg-contain bg-no-repeat transition-all duration-500"
          style={{
            backgroundImage: `url(${patron.logo})`,
            filter: focused
              ? 'none'
              : 'grayscale(100%) brightness(1.2) contrast(0.65) opacity(0.6)',
            transform: focused ? 'translateY(-4px)' : 'translateY(0)',
          }}
        />
      </div>

      {/* The plinth itself — SVG museum pedestal */}
      <PlinthSvg />

      {/* Nameplate */}
      <p
        className="font-body text-sm mt-4 text-center transition-colors duration-500"
        style={{
          color: focused ? 'var(--color-primary)' : 'var(--t-fg)',
        }}
      >
        {patron.name}
      </p>
      <p
        className="font-mono text-[10px] uppercase tracking-[0.22em] mt-1"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {patron.tier}
      </p>
    </a>
  )
}

function PlinthSvg() {
  return (
    <svg
      aria-hidden="true"
      width="120"
      height="48"
      viewBox="0 0 120 48"
      className="mt-3"
    >
      <defs>
        <linearGradient id="plinth-face" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="color-mix(in oklab, var(--t-fg) 22%, var(--t-bg))" />
          <stop offset="100%" stopColor="color-mix(in oklab, var(--t-fg) 8%, var(--t-bg))" />
        </linearGradient>
      </defs>
      {/* Top slab */}
      <rect x="4" y="0" width="112" height="6" fill="var(--t-fg)" opacity="0.22" />
      {/* Column — trapezoid */}
      <polygon
        points="10,6 110,6 102,42 18,42"
        fill="color-mix(in oklab, var(--t-fg) 14%, var(--t-bg))"
        stroke="color-mix(in oklab, var(--t-fg) 25%, transparent)"
        strokeWidth="0.75"
      />
      {/* Base slab */}
      <rect x="0" y="42" width="120" height="6" fill="var(--t-fg)" opacity="0.28" />
    </svg>
  )
}
