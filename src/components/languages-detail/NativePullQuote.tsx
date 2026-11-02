'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function NativePullQuote({
  native,
  translit,
  english,
  attribution,
  accent,
}: {
  native: string
  translit?: string
  english: string
  attribution: string
  accent?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const quoteRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        quoteRef.current,
        { scale: 0.96, opacity: 0.5 },
        {
          scale: 1.04, opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
          },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={ref}
      className="lang-accented w-full py-28 border-y relative overflow-hidden"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        color: 'var(--t-fg)',
        ...(accent ? { ['--accent-raw' as string]: accent } : {}),
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        <span
          className="font-mono text-[10px] uppercase tracking-[0.4em] inline-block"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          — Marginalia —
        </span>

        <p
          ref={quoteRef}
          className="font-heading italic font-normal leading-[1.15] mt-10 mx-auto"
          style={{
            fontSize: 'clamp(1.6rem, 3.8vw, 3.6rem)',
            letterSpacing: '-0.015em',
            paddingBottom: '0.1em',
            maxWidth: '26ch',
            color: accent ? 'var(--accent-display)' : 'var(--t-fg)',
          }}
        >
          {native}
        </p>

        {translit && (
          <p
            className="font-mono text-[11px] uppercase tracking-[0.3em] mt-6"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            {translit}
          </p>
        )}

        <p
          className="font-body italic mt-5 mx-auto"
          style={{
            fontSize: 'clamp(0.95rem, 1.15vw, 1.15rem)',
            maxWidth: '42ch',
            color: 'var(--t-fg)',
            opacity: 0.78,
          }}
        >
          {english}
        </p>

        <p
          className="font-mono text-[10px] uppercase tracking-[0.3em] mt-6"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          — {attribution}
        </p>
      </div>
    </section>
  )
}
