'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function LegacyHero() {
  const kickerRef = useRef<HTMLParagraphElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lines = [line1Ref.current, line2Ref.current].filter(Boolean) as HTMLSpanElement[]
    gsap.set([kickerRef.current, subRef.current], { opacity: 0, y: 24 })
    gsap.set(lines, { yPercent: 110 })

    const tl = gsap.timeline({ delay: 0.15 })
    tl.to(kickerRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' })
      .to(lines, { yPercent: 0, duration: 1.5, ease: 'power4.out', stagger: 0.15 }, '-=0.5')
      .to(subRef.current, { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, '-=0.6')

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      className="w-full flex items-center"
      style={{
        minHeight: '70vh',
        background: '#F4F3EF', // Ivory (lightest shade in matrix)
        color: '#091314',      // deepest teal
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24">
        <p
          ref={kickerRef}
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-8"
          style={{ color: '#17474E' }}
        >
          FLC · The Community
        </p>
        <h1
          className="font-heading font-bold leading-[0.98]"
          style={{
            fontSize: 'clamp(3rem, 8vw, 8rem)',
            letterSpacing: '-0.035em',
            paddingBottom: '0.1em',
            maxWidth: '18ch',
          }}
        >
          <span className="block overflow-hidden" style={{ paddingBottom: '0.14em' }}>
            <span ref={line1Ref} className="block">The people</span>
          </span>
          <span className="block overflow-hidden" style={{ paddingBottom: '0.14em' }}>
            <span ref={line2Ref} className="block italic font-normal">behind the languages.</span>
          </span>
        </h1>
        <p
          ref={subRef}
          className="font-body mt-10 max-w-xl text-base md:text-lg leading-relaxed"
          style={{ color: '#17474E' }}
        >
          Eight years, dozens of leads, hundreds of members. The roster that built the Foreign Language Club at MITAOE.
        </p>
      </div>
    </section>
  )
}
