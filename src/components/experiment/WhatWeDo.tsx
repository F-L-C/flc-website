'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import type { About } from '@/lib/types'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const GlassMonument = dynamic(() => import('./GlassMonument'), { ssr: false })

type MonumentShape = 'pillar' | 'tablet' | 'knot'
const SHAPES: MonumentShape[] = ['pillar', 'tablet', 'knot']

const CREAM = '#F4F3EF'
const INK   = '#0D292A'
const TEAL  = '#17636A'

export default function WhatWeDo({ about }: { about: About }) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef   = useRef<HTMLDivElement>(null)
  const barRef     = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(1)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // useLayoutEffect so ctx.revert() runs synchronously BEFORE React removes
  // the DOM on route change — otherwise ScrollTrigger's pin-spacer wrapping
  // leaves the <section> no longer a direct child of <main>, and React's
  // removeChild throws NotFoundError.
  useLayoutEffect(() => {
    const section = sectionRef.current, track = trackRef.current
    if (!section || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      // Pin the section and translate the horizontal track as the user scrolls.
      // Scroll distance = 300% of viewport height so each of the three 100vw
      // panels gets ~1 viewport of vertical scroll to transition.
      // xPercent is a % of the track's OWN width. For 3 100vw panels in a
      // 300vw track, moving 2 panels = 2/3 of the track width = -66.6667%.
      gsap.to(track, {
        xPercent: -100 * (SHAPES.length - 1) / SHAPES.length,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: '+=300%',
          anticipatePin: 1,
          onUpdate: self => {
            if (barRef.current) barRef.current.style.width = `${self.progress * 100}%`
            // Snap to 1/2/3 based on which third of the scroll range we're in.
            const idx = Math.min(3, Math.floor(self.progress * 3) + 1)
            setActive(idx)
          },
        },
      })

    }, section)
    return () => ctx.revert()
  }, [])

  // Fallback for the first stat if about.whatWeDo isn't 3 items — guard.
  const items = about.whatWeDo.slice(0, 3)

  return (
    <section
      id="whatwedo"
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ background: CREAM, height: '100dvh' }}
    >
      <div
        ref={trackRef}
        className="flex"
        style={{ width: `${items.length * 100}vw`, height: '100dvh' }}
      >
        {items.map((item, i) => (
          <article
            key={item.title}
            className="shrink-0 relative flex items-center"
            style={{ width: '100vw', height: '100dvh' }}
          >
            <div className="w-full max-w-7xl mx-auto px-10 md:px-16 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Text — left half */}
              <div className="lg:col-span-6">
                <p
                  className="font-body text-[10px] uppercase tracking-[0.35em] mb-6"
                  style={{ color: TEAL, opacity: 0.75 }}
                >
                  Chapter {String(i + 1).padStart(2, '0')}
                </p>
                <h2
                  className="font-heading font-bold leading-[1.05] mb-8"
                  style={{ fontSize: 'clamp(2.6rem, 5.2vw, 4.8rem)', color: INK, letterSpacing: '-0.025em' }}
                >
                  {item.title}
                </h2>
                <div
                  className="mb-8"
                  style={{ width: '72px', height: '1px', background: TEAL, opacity: 0.6 }}
                />
                <p
                  className="font-body font-medium leading-relaxed"
                  style={{ fontSize: 'clamp(1.15rem, 1.45vw, 1.4rem)', color: INK, opacity: 0.9, maxWidth: '480px' }}
                >
                  {item.description}
                </p>
              </div>

              {/* Monument — right half, anchored slightly to the right so text
                  always has clear reading space. */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div
                  className={`wwd-monument wwd-monument-${i}`}
                  style={{
                    width: '100%',
                    maxWidth: '460px',
                    // Hard cap vs the viewport so the monument canvas can
                    // never clip above the pinned "WHAT WE DO" label nor
                    // bleed past the bottom of the section.
                    height: 'min(62vh, 500px)',
                    maxHeight: '62vh',
                  }}
                >
                  <GlassMonument shape={SHAPES[i]} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Top horizontal progress bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0,
          height: '2px',
          background: 'rgba(13,41,42,0.08)',
          zIndex: 10,
        }}
      >
        <div
          ref={barRef}
          style={{
            height: '100%',
            width: '0%',
            background: TEAL,
            transformOrigin: 'left',
            transition: 'width 120ms linear',
          }}
        />
      </div>

      {/* Pagination indicator — bottom left */}
      <div
        aria-hidden="true"
        className="font-body text-[11px] uppercase tracking-[0.35em]"
        style={{
          position: 'absolute',
          bottom: '2.5rem',
          left: '2.5rem',
          color: INK,
          opacity: 0.7,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontSize: '2.2rem',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: TEAL,
            lineHeight: 1,
            minWidth: '2.5rem',
          }}
        >
          {String(active).padStart(2, '0')}
        </span>
        <span style={{ opacity: 0.5 }}>/ 03</span>
      </div>

      {/* Section label — pinned below the nav bar (nav height ≈ 72px) so it
          never gets masked by the nav's semi-transparent cream fill. Lives
          in the overarching pinned container (NOT the horizontal track) so
          it stays statically visible as Chapters 01/02/03 slide beneath it. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 pointer-events-none"
        style={{
          top: '5.5rem',
          zIndex: 50,
          opacity: inView ? 1 : 0,
          transition: 'opacity 400ms ease',
        }}
      >
        <div className="max-w-7xl mx-auto px-10 md:px-16 lg:px-24">
          <span
            className="font-body text-[11px] uppercase tracking-[0.4em]"
            style={{ color: INK, opacity: 0.75, display: 'inline-block' }}
          >
            What We Do
          </span>
        </div>
      </div>
    </section>
  )
}
