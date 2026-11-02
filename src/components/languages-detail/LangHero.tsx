'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import RotatingScript from './RotatingScript'
import CultureClock from './CultureClock'
import type { LangSignature } from '@/lib/languageSignature'

export default function LangHero({
  name,
  hook,
  nativeScript,
  sig,
}: {
  name: string
  hook: string
  nativeScript: string
  sig?: LangSignature
}) {
  const sectionRef = useRef<HTMLElement>(null)
  const nameRef = useRef<HTMLHeadingElement>(null)
  const hookRef = useRef<HTMLParagraphElement>(null)
  const chipRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      gsap.set([nameRef.current, hookRef.current], {
        y: 50, opacity: 0,
        clipPath: 'inset(100% 0 0 0)',
      })
      gsap.set(chipRef.current, { opacity: 0, y: 10 })

      const tl = gsap.timeline({ delay: 0.1 })
      tl.to(nameRef.current, {
        y: 0, opacity: 1,
        clipPath: 'inset(0 0 0 0)',
        duration: 1.5, ease: 'power4.out',
      })
        .to(
          hookRef.current,
          { y: 0, opacity: 1, clipPath: 'inset(0 0 0 0)', duration: 1.2, ease: 'power4.out' },
          '-=1.0',
        )
        .to(chipRef.current, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=0.6')
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const accent = sig?.accent
  const scripts = sig?.heroScripts ?? [nativeScript]

  return (
    <section
      ref={sectionRef}
      className="lang-accented relative h-screen w-full overflow-hidden flex items-center"
      style={{
        background: 'var(--t-bg)',
        color: 'var(--t-fg)',
        ...(accent ? { ['--accent-raw' as string]: accent } : {}),
      }}
    >
      {/* Rotating native-script watermark */}
      <RotatingScript scripts={scripts} />

      {/* Foreground */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex items-center gap-4 mb-6 flex-wrap">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em]"
            style={{ color: accent ? 'var(--accent-display)' : 'var(--color-primary)' }}
          >
            A Portal
          </p>
          {sig && (
            <div ref={chipRef}>
              <CultureClock
                city={sig.city.name}
                tz={sig.city.tz}
                weather={sig.city.weather}
              />
            </div>
          )}
        </div>

        <h1
          ref={nameRef}
          className="font-heading font-bold leading-[0.95]"
          style={{
            fontSize: 'clamp(3.5rem, 11vw, 11rem)',
            letterSpacing: '-0.03em',
            color: 'var(--t-fg)',
            paddingBottom: '0.1em',
          }}
        >
          {name}.
        </h1>
        <p
          ref={hookRef}
          className="font-heading italic mt-6 max-w-2xl"
          style={{
            fontSize: 'clamp(1.1rem, 1.7vw, 1.6rem)',
            color: accent ? 'var(--accent-display)' : 'var(--t-fg)',
            opacity: 0.95,
            lineHeight: 1.35,
            paddingBottom: '0.12em',
          }}
        >
          {hook}
        </p>
      </div>
    </section>
  )
}
