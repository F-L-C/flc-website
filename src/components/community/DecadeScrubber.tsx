'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Milestone, MilestoneKind } from '@/lib/milestonesContent'

gsap.registerPlugin(ScrollTrigger)

const KIND_LABEL: Record<MilestoneKind, string> = {
  founding:    'Founding',
  partnership: 'Partnership',
  collab:      'Collaboration',
  growth:      'Growth',
  first:       'First',
}

export default function DecadeScrubber({ items }: { items: Milestone[] }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  // useLayoutEffect — ctx.revert() must run before React removes the DOM,
  // otherwise ScrollTrigger's pin-spacer wrapping breaks the fiber tree.
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const wrapper = wrapperRef.current
    const pin = pinRef.current
    const track = trackRef.current
    if (!wrapper || !pin || !track) return

    const ctx = gsap.context(() => {
      const total = track.scrollWidth - window.innerWidth + 160
      if (total <= 0) return
      gsap.to(track, {
        x: () => -total,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top top',
          end: () => `+=${wrapper.offsetHeight - window.innerHeight}`,
          pin: pin,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, wrapper)
    return () => ctx.revert()
  }, [])

  // Group milestones by year for the dust-rail year ticks.
  const years = [...new Set(items.map(m => m.year))].sort((a, b) => a - b)

  return (
    <section
      className="w-full relative"
      style={{
        background: 'var(--t-bg)',
        color: 'var(--t-fg)',
      }}
    >
      <div
        ref={wrapperRef}
        className="w-full"
        style={{ height: '320vh' }}  // 3x viewport scroll distance → smooth scrub
      >
        <div
          ref={pinRef}
          className="w-full h-screen overflow-hidden relative flex flex-col"
        >
          {/* Section header */}
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-6">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
              style={{ color: 'var(--color-primary)' }}
            >
              Milestones
            </p>
            <h2
              className="font-heading font-bold leading-[1]"
              style={{
                fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)',
                letterSpacing: '-0.02em',
                paddingBottom: '0.08em',
                maxWidth: '20ch',
              }}
            >
              Scroll through{' '}
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
                the decade.
              </span>
            </h2>
          </div>

          {/* Horizontal rail */}
          <div className="flex-1 w-full relative flex flex-col justify-center">
            <div
              ref={trackRef}
              className="flex items-start gap-16 will-change-transform relative pl-6 md:pl-12 lg:pl-20"
              style={{ paddingBottom: '2vh' }}
            >
              {items.map((m, i) => (
                <MilestoneCard key={i} m={m} />
              ))}
              <span className="shrink-0 w-[20vw]" aria-hidden="true" />
            </div>

            {/* Year ribbon under the rail */}
            <div
              className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em]"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              <span>{years[0]}</span>
              <span className="hidden md:inline">· · · · ·</span>
              <span>{years[years.length - 1]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function MilestoneCard({ m }: { m: Milestone }) {
  return (
    <article
      className="shrink-0 flex flex-col relative"
      style={{ width: 'clamp(300px, 28vw, 420px)', marginTop: '-6vh' }}
    >
      {/* Year numeral — massive, bleeds behind the card */}
      <span
        aria-hidden="true"
        className="font-heading font-bold leading-[0.85] select-none"
        style={{
          fontSize: 'clamp(5rem, 9vw, 9rem)',
          letterSpacing: '-0.04em',
          color: 'var(--t-fg)',
          opacity: 0.08,
          marginBottom: '-0.4em',
          paddingLeft: '0.4em',
        }}
      >
        {m.year}
      </span>

      {/* Dot on the dust rail */}
      <span
        aria-hidden="true"
        className="w-3 h-3 rounded-full relative z-10 mt-6"
        style={{
          background: 'var(--color-primary)',
          boxShadow: '0 0 16px color-mix(in oklab, var(--color-primary) 60%, transparent)',
        }}
      />

      {/* Kind tag */}
      <p
        className="font-mono text-[10px] uppercase tracking-[0.3em] mt-4 mb-2"
        style={{ color: 'var(--color-primary)' }}
      >
        {KIND_LABEL[m.kind]} · {m.month} {m.year}
      </p>

      {/* Title */}
      <h3
        className="font-heading font-bold leading-[1.1] mb-3"
        style={{
          fontSize: 'clamp(1.3rem, 1.8vw, 1.75rem)',
          letterSpacing: '-0.02em',
          color: 'var(--t-fg)',
          paddingBottom: '0.08em',
        }}
      >
        {m.title}
      </h3>

      {/* Body */}
      <p
        className="font-body leading-[1.6]"
        style={{
          fontSize: 'clamp(0.9rem, 1vw, 1rem)',
          color: 'var(--t-muted-fg)',
        }}
      >
        {m.body}
      </p>
    </article>
  )
}
