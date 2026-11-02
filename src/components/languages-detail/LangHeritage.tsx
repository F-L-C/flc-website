'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LangHeritage({
  title,
  summary,
  passages,
}: {
  title: string
  summary: string
  passages: { heading: string; body: string }[]
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const passageRefs = useRef<HTMLElement[]>([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const items = passageRefs.current.filter(Boolean)
    if (!items.length) return

    const ctx = gsap.context(() => {
      items.forEach(el => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              end: 'top 45%',
              scrub: false,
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
      className="w-full py-32"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-16">
        {/* Sticky LHS — 30% */}
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-5"
              style={{ color: 'var(--color-primary)' }}
            >
              Section 01
            </p>
            <h2
              className="font-heading font-bold leading-[1.05] mb-6"
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 3rem)',
                letterSpacing: '-0.02em',
                paddingBottom: '0.1em',
              }}
            >
              {title}
            </h2>
            <p
              className="font-body text-base leading-relaxed"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              {summary}
            </p>
          </div>
        </aside>

        {/* Scrollable RHS — 70% */}
        <div className="lg:col-span-7 flex flex-col gap-20">
          {passages.map((p, i) => (
            <article
              key={i}
              ref={el => {
                if (el) passageRefs.current[i] = el
              }}
            >
              <h3
                className="font-heading font-bold leading-[1.1] mb-6"
                style={{
                  fontSize: 'clamp(1.5rem, 2.4vw, 2.2rem)',
                  letterSpacing: '-0.02em',
                  color: 'var(--t-fg)',
                  paddingBottom: '0.1em',
                }}
              >
                {p.heading}
              </h3>
              <p
                className="font-body leading-[1.75] drop-cap"
                style={{
                  fontSize: 'clamp(1rem, 1.1vw, 1.15rem)',
                  color: 'var(--t-fg)',
                  opacity: 0.88,
                }}
              >
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .drop-cap::first-letter {
          font-family: var(--font-heading), serif;
          font-weight: 700;
          float: left;
          font-size: 4.5em;
          line-height: 0.85;
          padding-right: 0.08em;
          padding-top: 0.08em;
          color: var(--color-primary);
        }
      `}</style>
    </section>
  )
}
