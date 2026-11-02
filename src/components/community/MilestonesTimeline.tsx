'use client'

import { useEffect, useRef } from 'react'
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

export default function MilestonesTimeline({ items }: { items: Milestone[] }) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      const rows = sectionRef.current?.querySelectorAll<HTMLElement>('.milestone-row') ?? []
      rows.forEach(row => {
        gsap.fromTo(
          row,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1,
            duration: 0.9, ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full py-28 border-t"
      style={{
        background: 'var(--t-bg)',
        color: 'var(--t-fg)',
        borderColor: 'var(--t-border)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-4"
          style={{ color: 'var(--color-primary)' }}
        >
          How we got here
        </p>
        <h2
          className="font-heading font-bold leading-[1.05] mb-16"
          style={{
            fontSize: 'clamp(2.4rem, 4vw, 3.6rem)',
            letterSpacing: '-0.025em',
            paddingBottom: '0.1em',
            maxWidth: '20ch',
          }}
        >
          Milestones in the making of the club.
        </h2>

        <ol className="relative">
          {/* Spine (hairline running down the gutter at md+) */}
          <div
            className="hidden md:block absolute left-[9.5rem] top-2 bottom-2 w-px"
            style={{ background: 'var(--t-border)' }}
            aria-hidden="true"
          />
          {items.map((m, i) => (
            <li
              key={`${m.year}-${m.month}-${i}`}
              className="milestone-row grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 py-10 border-b"
              style={{ borderColor: 'var(--t-border)' }}
            >
              {/* Date column */}
              <div className="md:col-span-3 flex md:block items-baseline gap-3">
                <span
                  className="font-heading font-bold leading-[0.95] inline-block"
                  style={{
                    fontSize: 'clamp(2rem, 3.2vw, 2.8rem)',
                    letterSpacing: '-0.02em',
                    paddingBottom: '0.08em',
                  }}
                >
                  {m.year}
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.3em] md:block mt-0 md:mt-2"
                  style={{ color: 'var(--t-muted-fg)' }}
                >
                  {m.month}
                </span>
              </div>

              {/* Dot on the spine (md+) */}
              <div
                className="hidden md:block absolute w-2.5 h-2.5 rounded-full"
                style={{
                  background: 'var(--color-primary)',
                  left: 'calc(9.5rem - 5px)',
                  transform: 'translateY(0.6em)',
                }}
                aria-hidden="true"
              />

              {/* Body */}
              <div className="md:col-span-9 md:pl-10">
                <p
                  className="font-mono text-[10px] uppercase tracking-[0.25em] mb-3"
                  style={{ color: 'var(--color-primary)' }}
                >
                  {KIND_LABEL[m.kind]}
                </p>
                <h3
                  className="font-heading font-bold leading-[1.15] mb-3"
                  style={{
                    fontSize: 'clamp(1.3rem, 2vw, 2rem)',
                    letterSpacing: '-0.02em',
                    paddingBottom: '0.08em',
                  }}
                >
                  {m.title}
                </h3>
                <p
                  className="font-body leading-[1.65] max-w-prose"
                  style={{
                    fontSize: 'clamp(0.95rem, 1.05vw, 1.1rem)',
                    color: 'var(--t-muted-fg)',
                  }}
                >
                  {m.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
