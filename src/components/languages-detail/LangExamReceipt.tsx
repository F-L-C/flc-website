'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function LangExamReceipt({
  exams,
}: {
  exams: { name: string; levels: string; portal: string }[]
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const topLineRef = useRef<HTMLDivElement>(null)
  const bottomLineRef = useRef<HTMLDivElement>(null)
  const rowRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      const rows = rowRefs.current.filter(Boolean)
      gsap.set([topLineRef.current, bottomLineRef.current], { scaleX: 0, transformOrigin: 'left center' })
      gsap.set(rows, { opacity: 0, y: 14 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      })
      tl.to([topLineRef.current, bottomLineRef.current], {
        scaleX: 1,
        duration: 0.9,
        ease: 'power3.inOut',
      })
        .to(
          rows,
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            stagger: 0.08,
          },
          '-=0.3',
        )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full py-28"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em] mb-10"
          style={{ color: 'var(--color-primary)' }}
        >
          Section 04 · Certification
        </p>

        {/* Top hairline */}
        <div
          ref={topLineRef}
          className="h-px w-full"
          style={{ background: 'var(--t-fg)', opacity: 0.6 }}
        />

        <div className="divide-y" style={{ borderColor: 'var(--t-border)' }}>
          {exams.map((e, i) => (
            <div
              key={e.name}
              ref={el => {
                if (el) rowRefs.current[i] = el
              }}
              className="grid grid-cols-12 gap-4 items-baseline py-8"
              style={{ borderColor: 'var(--t-border)' }}
            >
              <div className="col-span-12 md:col-span-5">
                <h3
                  className="font-heading font-bold leading-[1]"
                  style={{
                    fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)',
                    letterSpacing: '-0.02em',
                    paddingBottom: '0.08em',
                  }}
                >
                  {e.name}
                </h3>
              </div>
              <div className="col-span-6 md:col-span-4">
                <span
                  className="font-mono text-sm uppercase tracking-wider"
                  style={{ color: 'var(--t-muted-fg)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}
                >
                  {e.levels}
                </span>
              </div>
              <div className="col-span-6 md:col-span-3 text-right">
                <a
                  href={e.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-sm inline-flex items-center gap-2 hover:opacity-70 transition-opacity"
                  style={{ color: 'var(--color-primary)' }}
                >
                  Official Portal <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom hairline */}
        <div
          ref={bottomLineRef}
          className="h-px w-full"
          style={{ background: 'var(--t-fg)', opacity: 0.6 }}
        />
      </div>
    </section>
  )
}
