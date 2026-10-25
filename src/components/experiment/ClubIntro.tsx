'use client'

import { useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import type { About } from '@/lib/types'
import dynamic from 'next/dynamic'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const PhaistosDisc = dynamic(() => import('./PhaistosDisc'), { ssr: false })
const INTRO_BODY =
  'The Foreign Language Club (FLC) at MIT Academy of Engineering, Alandi, is a student-run community united by a shared passion for global linguistics and cultural exchange. Founded in 2019 with just 12 members, we have evolved into a thriving multilingual hub of over 80 students. Beyond the standard curriculum, we actively immerse ourselves in the nuances of Spanish, French, Japanese, German, and Italian. Through interactive workshops, cultural fairs, and peer-led sessions, we break down geographical barriers and foster a lifelong appreciation for the diverse voices that shape our world.'

function StatRow({ value, label }: { value: string; label: string }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const numRef  = useRef<HTMLSpanElement>(null)
  const parsed = useMemo(() => {
    const m = value.match(/^(\d+)(.*)$/)
    return m ? { num: parseInt(m[1], 10), suffix: m[2] } : null
  }, [value])

  useEffect(() => {
    const root = rootRef.current, el = numRef.current
    if (!root || !el || !parsed) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = parsed.num + parsed.suffix
      return
    }
    const counter = { v: 0 }
    let tween: gsap.core.Tween | null = null
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      tween = gsap.to(counter, {
        v: parsed.num,
        duration: 1.6,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(counter.v) + parsed.suffix },
      })
    }, { threshold: 0.15 })
    io.observe(root)
    return () => { io.disconnect(); tween?.kill() }
  }, [parsed])

  return (
    <div ref={rootRef}>
      {/* Short divider — underlines the number only, never spans the column */}
      <span className="block" style={{ width: '72px', height: '1px', background: 'var(--t-border)' }} />
      <span
        ref={numRef}
        className="font-heading font-bold block leading-none tabular-nums mt-6"
        style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
      >
        {parsed ? '0' + parsed.suffix : value}
      </span>
      <span className="font-body text-[10px] uppercase tracking-[0.35em] mt-3 block" style={{ color: 'var(--t-muted-fg)' }}>
        {label}
      </span>
    </div>
  )
}

export default function ClubIntro({ about }: { about: About }) {
  return (
    <section
      id="about"
      className="relative py-32 md:py-44 overflow-hidden"
      style={{ background: 'var(--t-bg)' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* Column 1: stats (3 cols). Stretches to match the right column so
              the stats distribute evenly down the section. */}
          <aside className="lg:col-span-3 lg:col-start-1 self-stretch flex flex-col">
            <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-10" style={{ color: 'var(--color-primary)' }}>
              The Club
            </p>
            <div className="flex-1 flex flex-col justify-between gap-10">
              {about.stats.map(s => (
                <StatRow key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </aside>

          {/* Column 2: Phaistos Disc in its own dedicated spatial zone (4 cols). */}
          <div className="hidden lg:flex lg:col-span-4 self-center items-center justify-center">
            <div style={{ width: '100%', aspectRatio: '1 / 1', maxWidth: '400px' }}>
              <PhaistosDisc />
            </div>
          </div>

          {/* Column 3: editorial headline + paragraph + CTA (5 cols). */}
          <div className="lg:col-span-5">
            <h2
              className="font-heading font-bold leading-[1.1] mb-6 md:mb-7"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.4rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
            >
              Connecting cultures,<br />
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>one word at a time.</span>
            </h2>
            <p
              className="font-body leading-[1.7]"
              style={{ fontSize: 'clamp(1.05rem, 1.4vw, 1.2rem)', color: 'var(--t-fg)', opacity: 0.88 }}
            >
              {INTRO_BODY}
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-3 font-body text-sm transition-colors"
                style={{ color: 'var(--t-fg)' }}
              >
                <span className="relative pb-1" style={{ borderBottom: '1px solid var(--color-primary)' }}>Discover Our History</span>
                <span className="inline-block transition-transform group-hover:translate-x-1" style={{ color: 'var(--color-primary)' }}>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
