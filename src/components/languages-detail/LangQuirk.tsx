'use client'

import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LangQuirk({ quirk }: { quirk: string }) {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { scale: 0.9, color: 'var(--color-primary)' },
        {
          scale: 1.05,
          color: 'var(--t-fg)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'var(--t-bg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-10"
          style={{ color: 'var(--color-primary)' }}
        >
          Section 02 · The Quirk
        </p>
        <p
          ref={textRef}
          className="font-heading italic font-normal"
          style={{
            fontSize: 'clamp(2.4rem, 6vw, 6rem)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            paddingBottom: '0.15em',
            maxWidth: '22ch',
          }}
        >
          “{quirk}”
        </p>
      </div>
    </section>
  )
}
