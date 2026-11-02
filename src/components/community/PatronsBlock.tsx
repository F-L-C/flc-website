'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Patron } from '@/lib/communityContent'

gsap.registerPlugin(ScrollTrigger)

export default function PatronsBlock({ patrons }: { patrons: Patron[] }) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const items = sectionRef.current?.querySelectorAll<HTMLElement>('.patron') ?? []
      if (!items.length) return
      gsap.set(items, { opacity: 0, y: 24 })
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.07,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
        },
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
          With gratitude
        </p>
        <h2
          className="font-heading font-bold leading-[1.05] mb-16"
          style={{
            fontSize: 'clamp(2.4rem, 4vw, 3.6rem)',
            letterSpacing: '-0.025em',
            paddingBottom: '0.1em',
          }}
        >
          Our Patrons.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-14">
          {patrons.map(p => (
            <a
              key={p.name}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="patron group block"
            >
              <div
                className="relative h-20 md:h-24 w-full flex items-center justify-center overflow-hidden"
              >
                <div
                  className="absolute inset-0 bg-center bg-contain bg-no-repeat transition-all duration-500"
                  style={{
                    backgroundImage: `url(${p.logo})`,
                    // Flatten to a cream-ish silhouette by default.
                    filter: 'grayscale(100%) brightness(1.15) contrast(0.7) opacity(0.55)',
                  }}
                />
                <style>{`
                  .patron:hover > div > div {
                    filter: none !important;
                  }
                `}</style>
              </div>
              <p
                className="font-body text-sm mt-5 transition-colors duration-500 group-hover:text-[color:var(--color-primary)]"
                style={{ color: 'var(--t-fg)' }}
              >
                {p.name}
              </p>
              <p
                className="font-mono text-[10px] uppercase tracking-[0.22em] mt-1"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                {p.tier}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
