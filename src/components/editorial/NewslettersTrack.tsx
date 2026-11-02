'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { EditorialItem } from '@/lib/editorialContent'

gsap.registerPlugin(ScrollTrigger)

// Tiny SVG dot cursor — minimalist "drag" circle.
const DRAG_CURSOR =
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><circle cx='24' cy='24' r='18' fill='none' stroke='%23F4F3EF' stroke-width='1.5'/><circle cx='24' cy='24' r='2.5' fill='%23F4F3EF'/></svg>") 24 24, grab`
const GRABBING_CURSOR =
  `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'><circle cx='24' cy='24' r='18' fill='%23F4F3EF' fill-opacity='0.1' stroke='%23F4F3EF' stroke-width='1.5'/><circle cx='24' cy='24' r='3' fill='%23F4F3EF'/></svg>") 24 24, grabbing`

export default function NewslettersTrack({ items }: { items: EditorialItem[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  // Mouse-drag scrolling.
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    let isDown = false
    let startX = 0
    let scrollLeft = 0
    let moved = 0

    const down = (e: PointerEvent) => {
      // Only start a drag on primary button + non-touch? Let touch pass.
      if (e.pointerType === 'mouse' && e.button !== 0) return
      isDown = true
      moved = 0
      startX = e.pageX - el.offsetLeft
      scrollLeft = el.scrollLeft
      setDragging(true)
    }
    const move = (e: PointerEvent) => {
      if (!isDown) return
      const x = e.pageX - el.offsetLeft
      const walk = x - startX
      moved = Math.abs(walk)                 // total displacement, not accumulated
      if (moved > 4) el.scrollLeft = scrollLeft - walk
    }
    const up = () => {
      // Only suppress click if user actually dragged more than ~20px.
      if (moved > 20) {
        const prevent = (ev: Event) => { ev.preventDefault(); ev.stopPropagation() }
        el.addEventListener('click', prevent, { capture: true, once: true })
      }
      isDown = false
      setDragging(false)
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointerleave', up)
    el.addEventListener('pointercancel', up)
    return () => {
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointerleave', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [])

  // Dramatic entrance: cards slide up + rotate into place, staggered.
  const sectionRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      const cards = trackRef.current?.querySelectorAll<HTMLElement>('a.rail-card')
      if (!cards?.length) return
      gsap.set(cards, { y: 90, opacity: 0, rotate: -4 })
      gsap.to(cards, {
        y: 0, opacity: 1, rotate: 0,
        duration: 1.1, ease: 'power4.out', stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="w-full h-full flex flex-col justify-center py-8 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 mb-10 flex items-end justify-between">
        <div>
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            Newsletters
          </p>
          <h2
            className="font-heading font-bold leading-[1.05]"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 3rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.1em',
            }}
          >
            Issues, in long form.
          </h2>
        </div>
        <span
          className="font-mono text-xs hidden md:inline"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          Drag ↔
        </span>
      </div>

      {/* The rail */}
      <div
        ref={trackRef}
        className="w-full overflow-x-auto overflow-y-hidden select-none"
        style={{
          scrollbarWidth: 'none',
          cursor: dragging ? GRABBING_CURSOR : DRAG_CURSOR,
        }}
      >
        <div
          className="flex gap-4 pl-6 md:pl-12 lg:pl-20 pr-6 md:pr-12 lg:pr-20 pt-6 pb-10 will-change-transform"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          {items.map(n => {
            const focused = hoveredSlug === n.slug
            const dimmed  = hoveredSlug !== null && !focused
            return (
              <Link
                key={n.slug}
                href={`/editorial/newsletter/${n.slug}`}
                draggable={false}
                onMouseEnter={() => setHoveredSlug(n.slug)}
                className="rail-card shrink-0 relative overflow-hidden rounded-sm block transition-[transform,filter,opacity,box-shadow] duration-500 ease-out"
                style={{
                  width: 'clamp(220px, 20vw, 300px)',
                  aspectRatio: '9/16',
                  transform: focused ? 'translateY(-18px)' : 'translateY(0)',
                  filter:
                    focused ? 'brightness(1.08) saturate(1.05)'
                  : dimmed  ? 'brightness(0.55) saturate(0.75)'
                  :           'brightness(1)',
                  opacity:
                    focused ? 1
                  : dimmed  ? 0.6
                  :           0.95,
                  boxShadow: focused
                    ? '0 30px 60px rgba(0,0,0,0.45), 0 10px 20px rgba(0,0,0,0.35)'
                    : '0 10px 24px rgba(0,0,0,0.25)',
                }}
              >
                <img
                  src={n.image}
                  alt={n.title}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-2/5"
                  style={{
                    background: 'linear-gradient(to top, rgba(9,19,20,0.92) 0%, rgba(9,19,20,0.5) 55%, transparent 100%)',
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-[#F4F3EF]">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-80 mb-2">
                    Issue {String(n.issueNumber ?? 0).padStart(2, '0')} ·{' '}
                    {new Date(n.date)
                      .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                      .toUpperCase()}
                  </p>
                  <h3
                    className="font-heading font-bold leading-[1.1]"
                    style={{
                      fontSize: 'clamp(1.1rem, 1.5vw, 1.5rem)',
                      letterSpacing: '-0.02em',
                      paddingBottom: '0.08em',
                    }}
                  >
                    {n.title}
                  </h3>
                  <p className="font-body italic text-xs mt-2 opacity-85">by {n.author}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
