'use client'

import { useEffect, useRef, useState } from 'react'
import type { Patron } from '@/lib/communityContent'

export default function PlinthGallery({ patrons }: { patrons: Patron[] }) {
  const [hoverName, setHoverName] = useState<string | null>(null)
  const [open, setOpen] = useState<Patron | null>(null)

  return (
    <section
      className="w-full py-28 border-t relative overflow-hidden"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        color: 'var(--t-fg)',
      }}
    >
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
        <p
          className="font-body text-sm mt-3 max-w-xl"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Click any patron to read about the collaboration.
        </p>
      </div>

      <div
        className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-8"
        onPointerLeave={() => setHoverName(null)}
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-16">
          {patrons.map(p => (
            <Plinth
              key={p.name}
              patron={p}
              focused={hoverName === p.name}
              dimmed={hoverName !== null && hoverName !== p.name}
              onEnter={() => setHoverName(p.name)}
              onClick={() => setOpen(p)}
            />
          ))}
        </div>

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

      <PatronDialog patron={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function Plinth({
  patron, focused, dimmed, onEnter, onClick,
}: {
  patron: Patron
  focused: boolean
  dimmed: boolean
  onEnter: () => void
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onPointerEnter={onEnter}
      onClick={onClick}
      className="plinth group relative flex flex-col items-center transition-opacity duration-500 text-left"
      style={{
        opacity: dimmed ? 0.3 : 1,
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
      }}
      aria-label={`Read about ${patron.name}`}
    >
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

      <div className="relative w-full h-20 md:h-24 flex items-center justify-center overflow-hidden">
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

      <PlinthSvg />

      <p
        className="font-body text-sm mt-4 text-center transition-colors duration-500 w-full"
        style={{
          color: focused ? 'var(--color-primary)' : 'var(--t-fg)',
        }}
      >
        {patron.name}
      </p>
      <p
        className="font-mono text-[10px] uppercase tracking-[0.22em] mt-1 w-full text-center"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {patron.tier}
      </p>
    </button>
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
      <rect x="4" y="0" width="112" height="6" fill="var(--t-fg)" opacity="0.22" />
      <polygon
        points="10,6 110,6 102,42 18,42"
        fill="color-mix(in oklab, var(--t-fg) 14%, var(--t-bg))"
        stroke="color-mix(in oklab, var(--t-fg) 25%, transparent)"
        strokeWidth="0.75"
      />
      <rect x="0" y="42" width="120" height="6" fill="var(--t-fg)" opacity="0.28" />
    </svg>
  )
}

function PatronDialog({
  patron,
  onClose,
}: {
  patron: Patron | null
  onClose: () => void
}) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = patron !== null

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => closeRef.current?.focus(), 50)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
      clearTimeout(t)
    }
  }, [open, onClose])

  if (!patron) return null
  const years = new Date().getFullYear() - patron.startYear

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${patron.name} — collaboration details`}
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 55%, transparent)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        animation: 'patron-fade-in 180ms ease-out',
      }}
      onClick={onClose}
    >
      <div
        role="document"
        onClick={e => e.stopPropagation()}
        className="relative w-full max-w-xl overflow-hidden"
        style={{
          background: 'var(--t-bg)',
          color: 'var(--t-fg)',
          borderRadius: '10px',
          border: '1px solid color-mix(in oklab, var(--t-fg) 15%, transparent)',
          boxShadow: '0 32px 64px rgba(0,0,0,0.35)',
          animation: 'patron-pop-in 220ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-base"
          style={{
            background: 'color-mix(in oklab, var(--t-fg) 8%, transparent)',
            color: 'var(--t-fg)',
          }}
        >
          ×
        </button>

        <div
          className="w-full flex items-center justify-center"
          style={{
            background: 'color-mix(in oklab, var(--t-fg) 6%, var(--t-bg))',
            padding: '2.5rem 2rem 1.5rem',
            borderBottom: '1px solid color-mix(in oklab, var(--t-fg) 10%, transparent)',
          }}
        >
          <div
            className="w-24 h-24 bg-center bg-contain bg-no-repeat"
            style={{ backgroundImage: `url(${patron.logo})` }}
            aria-hidden="true"
          />
        </div>

        <div className="px-7 py-6">
          <p
            className="font-mono text-[10px] uppercase tracking-[0.3em] mb-2"
            style={{ color: 'var(--color-primary)' }}
          >
            {patron.tier} · Patron since {patron.startYear}
            {years > 0 && ` · ${years} year${years === 1 ? '' : 's'}`}
          </p>
          <h3
            className="font-heading font-bold leading-[1.1] mb-4"
            style={{
              fontSize: 'clamp(1.6rem, 2.4vw, 2rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.08em',
            }}
          >
            {patron.name}
          </h3>
          <p
            className="font-body leading-[1.65]"
            style={{
              fontSize: 'clamp(0.95rem, 1.05vw, 1rem)',
              color: 'var(--t-muted-fg)',
            }}
          >
            {patron.collaborationStory}
          </p>

          {patron.link && patron.link !== '#' && (
            <a
              href={patron.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-5 text-sm font-body underline underline-offset-4 hover:opacity-80"
              style={{ color: 'var(--color-primary)' }}
            >
              Visit website
              <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>

      <style>{`
        @keyframes patron-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes patron-pop-in {
          from { opacity: 0; transform: translateY(12px) scale(0.98); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  )
}
