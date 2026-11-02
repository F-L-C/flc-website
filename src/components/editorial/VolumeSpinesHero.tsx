'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { EditorialItem } from '@/lib/editorialContent'

export default function VolumeSpinesHero({
  issues,
}: {
  issues: EditorialItem[]
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const shelfRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.vsh-rev') || [],
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2 },
      )

      // Shelf arrival: last spine (newest) comes in from the right then settles
      const spines = shelfRef.current?.querySelectorAll<HTMLElement>('.vsh-spine')
      if (!spines?.length) return
      const last = spines[spines.length - 1]
      gsap.from(spines, {
        y: -40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05, delay: 0.4,
      })
      gsap.from(last, {
        x: 160, rotate: 3, duration: 1.2, ease: 'power4.out', delay: 0.4 + spines.length * 0.05,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden pt-32 pb-0"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* ── Headline block ────────────────────────────────────── */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="vsh-rev flex items-center gap-4 mb-6">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em] px-3 py-1 rounded-full"
            style={{
              border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
              color: 'var(--t-fg)',
            }}
          >
            The Archive
          </span>
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em]"
            style={{ color: 'var(--color-primary)' }}
          >
            FLC · Editorial
          </p>
        </div>

        <h1
          className="vsh-rev font-heading font-bold leading-[0.98]"
          style={{
            fontSize: 'clamp(2.6rem, 7vw, 6.4rem)',
            letterSpacing: '-0.035em',
            paddingBottom: '0.1em',
            maxWidth: '18ch',
          }}
        >
          Every issue, {' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
            still on the shelf.
          </span>
        </h1>

        <p
          className="vsh-rev font-body mt-6 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Articles, newsletters, and recommendations — eight years of weekly dispatches, all browsable.
          Pull one off the shelf below.
        </p>
      </div>

      {/* ── Bookshelf — full-bleed strip at the bottom ────────── */}
      <div className="w-full relative mt-14">
        {/* Dust rail */}
        <div
          className="absolute left-0 right-0 h-[2px] bottom-[64px]"
          style={{ background: 'color-mix(in oklab, var(--t-fg) 22%, transparent)' }}
          aria-hidden="true"
        />
        {/* Spine row — baseline aligned to the dust rail */}
        <div
          ref={shelfRef}
          className="w-full flex items-end gap-[6px] px-6 md:px-12 lg:px-20 pb-[64px] overflow-x-auto select-none"
          style={{ scrollbarWidth: 'none' }}
          onMouseLeave={() => {}}
        >
          <style>{`.vsh-shelf::-webkit-scrollbar { display:none } .vsh-spine:hover { transform: translateY(-14px) rotate(-2deg); }`}</style>
          {issues.map((n, i) => <Spine key={n.slug} item={n} index={i} total={issues.length} />)}
        </div>
        {/* Wooden shelf base */}
        <div
          className="w-full h-16"
          aria-hidden="true"
          style={{
            background: `linear-gradient(to bottom,
              color-mix(in oklab, var(--t-fg) 18%, var(--t-bg)) 0%,
              color-mix(in oklab, var(--t-fg) 10%, var(--t-bg)) 60%,
              var(--t-bg) 100%
            )`,
            borderTop: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
          }}
        />
      </div>
    </section>
  )
}

function Spine({ item, index, total }: { item: EditorialItem; index: number; total: number }) {
  // Rotate between the 5 shades from the main design matrix.
  const palette = [
    { bg: '#091314', fg: '#E0DDD3' },
    { bg: '#0D1C1E', fg: '#EAE8E1' },
    { bg: '#122629', fg: '#F4F3EF' },
    { bg: '#17474E', fg: '#F8F7F4' },
    { bg: '#1B3B40', fg: '#FBFBF9' },
  ]
  const s = palette[index % palette.length]
  // Vary heights slightly so the row has a hand-shelved texture.
  const h = 220 + ((index * 37) % 60)
  const w = 30 + ((index * 11) % 10)

  const date = new Date(item.date)
  const dateLabel = date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).toUpperCase()
  const kindLabel = item.type === 'newsletter' ? `ISS ${String(item.issueNumber ?? 0).padStart(2, '0')}` : item.category.slice(0, 4).toUpperCase()

  return (
    <a
      href={hrefFor(item)}
      className="vsh-spine group relative shrink-0 transition-transform duration-500 ease-out origin-bottom"
      style={{
        width: w,
        height: h,
        background: s.bg,
        color: s.fg,
        borderRadius: '2px 2px 0 0',
        boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.35), inset 3px 0 4px rgba(255,255,255,0.08), 0 4px 12px rgba(0,0,0,0.3)',
      }}
      title={item.title}
    >
      {/* Rotated title running vertically up the spine */}
      <span
        className="absolute left-1/2 -translate-x-1/2 bottom-5 font-heading font-bold whitespace-nowrap"
        style={{
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg) translateX(0)',
          transformOrigin: 'center',
          fontSize: '10px',
          letterSpacing: '0.08em',
          color: s.fg,
          opacity: 0.9,
        }}
      >
        {item.title}
      </span>
      {/* Date band at the bottom */}
      <span
        className="absolute left-0 right-0 bottom-0 py-1 text-center font-mono"
        style={{
          fontSize: '7px',
          letterSpacing: '0.12em',
          color: s.fg,
          opacity: 0.6,
          borderTop: `1px solid ${s.fg}22`,
        }}
      >
        {kindLabel}
      </span>

      {/* Hover info card above the spine */}
      <div
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+10px)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-mono uppercase"
        style={{
          fontSize: '10px',
          letterSpacing: '0.22em',
          color: 'var(--t-fg)',
          background: 'color-mix(in oklab, var(--t-bg) 70%, transparent)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          padding: '6px 10px',
          border: '1px solid color-mix(in oklab, var(--t-fg) 20%, transparent)',
        }}
      >
        {dateLabel} · {item.author}
      </div>
    </a>
  )
}

function hrefFor(item: EditorialItem) {
  return item.type === 'newsletter'
    ? `/editorial/newsletter/${item.slug}`
    : `/editorial/${item.slug}`
}
