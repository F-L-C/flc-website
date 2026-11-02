'use client'

import { useEffect, useRef, useMemo } from 'react'
import Link from 'next/link'
import type { About } from '@/lib/types'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MonumentSkyline from './MonumentSkyline'

gsap.registerPlugin(ScrollTrigger)

const INTRO_BODY =
  'The Foreign Language Club (FLC) at MIT Academy of Engineering, Alandi, is a student-run community united by a shared passion for global linguistics and cultural exchange. Founded in 2019 with just 12 members, we have evolved into a thriving multilingual hub of over 80 students. Beyond the standard curriculum, we actively immerse ourselves in the nuances of Spanish, French, Japanese, German, and Italian. Through interactive workshops, cultural fairs, and peer-led sessions, we break down geographical barriers and foster a lifelong appreciation for the diverse voices that shape our world.'

function MetaStat({ value, label }: { value: string; label: string }) {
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
    <div ref={rootRef} className="flex flex-col">
      <span
        ref={numRef}
        className="font-heading font-bold leading-none tabular-nums"
        style={{ fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
      >
        {parsed ? '0' + parsed.suffix : value}
      </span>
      <span className="font-body text-[10px] uppercase tracking-[0.3em] mt-1.5" style={{ color: 'var(--t-muted-fg)' }}>
        {label}
      </span>
    </div>
  )
}

export default function ClubIntro({ about }: { about: About }) {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex items-center overflow-hidden py-14"
      style={{ background: 'var(--t-bg)', minHeight: '100vh', maxHeight: '100vh' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left: compact text block */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <p className="font-body text-[11px] uppercase tracking-[0.35em]" style={{ color: 'var(--color-primary)' }}>
              The Club
            </p>
            <h2
              className="font-heading font-bold leading-[1.05]"
              style={{ fontSize: 'clamp(1.9rem, 3.6vw, 3rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
            >
              Connecting cultures,{' '}
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>one word at a time.</span>
            </h2>

            {/* Metadata bar — three stat counters bordered top + bottom */}
            <div
              className="flex items-end gap-10 md:gap-14 py-4 mt-1"
              style={{ borderTop: '1px solid var(--t-border)', borderBottom: '1px solid var(--t-border)' }}
            >
              {about.stats.map(s => (
                <MetaStat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>

            <p
              className="font-body leading-relaxed"
              style={{ fontSize: 'clamp(0.9rem, 1vw, 1rem)', color: 'var(--t-fg)', opacity: 0.85 }}
            >
              {INTRO_BODY}
            </p>

            <div className="mt-2">
              <Link
                href="/community"
                className="group inline-flex items-center gap-3 font-body text-sm transition-colors"
                style={{ color: 'var(--t-fg)' }}
              >
                <span className="relative pb-1" style={{ borderBottom: '1px solid var(--color-primary)' }}>Discover Our History</span>
                <span className="inline-block transition-transform group-hover:translate-x-1" style={{ color: 'var(--color-primary)' }}>&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Right: SVG monument skyline — draws itself on scroll */}
          <div className="hidden lg:flex lg:col-span-5 items-end justify-center" style={{ height: 'min(70vh, 540px)' }}>
            <MonumentSkyline triggerRef={sectionRef} />
          </div>
        </div>
      </div>
    </section>
  )
}
