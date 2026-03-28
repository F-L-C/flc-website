'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TimelineEntry from './TimelineEntry'
import type { TimelineEntry as TEntry } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

export default function TimelineList({ entries }: { entries: TEntry[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const progressRef  = useRef<HTMLDivElement>(null)
  const dotRef       = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const progress  = progressRef.current
    const dot       = dotRef.current
    if (!container || !progress || !dot) return

    // Measure the Y offset of the first and last dots relative to the container
    // so the progress line tip starts exactly at dot 1 and ends exactly at dot N
    const dots      = container.querySelectorAll<HTMLElement>('[data-timeline-dot]')
    const firstDot  = dots[0]
    const lastDot   = dots[dots.length - 1]
    if (!firstDot || !lastDot) return

    const containerTop = container.getBoundingClientRect().top
    const startH = firstDot.getBoundingClientRect().top - containerTop + firstDot.offsetHeight / 2
    const endH   = lastDot.getBoundingClientRect().top  - containerTop + lastDot.offsetHeight  / 2

    gsap.set(progress, { height: startH })
    gsap.set(dot, { top: startH - 5, opacity: 0 })

    const trigger = ScrollTrigger.create({
      trigger: container,
      start: 'top center',
      end: 'bottom center',
      scrub: 0.8,
      onUpdate: (self) => {
        const h = startH + self.progress * (endH - startH)
        gsap.set(progress, { height: h })
        gsap.set(dot, { top: h - 5, opacity: self.progress > 0.01 ? 1 : 0 })
      },
    })

    return () => trigger.kill()
  }, [])

  return (
    <div ref={containerRef} className="relative mt-16">
      {/* Static track */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-primary/15 md:left-1/2 md:-translate-x-1/2" />

      {/* Teal progress fill */}
      <div
        ref={progressRef}
        className="absolute left-6 top-0 w-0.5 md:left-1/2 md:-translate-x-1/2"
        style={{
          background: 'linear-gradient(to bottom, #145a62, #1d7a87)',
          boxShadow: '0 0 6px #1d7a87, 0 0 18px rgba(29, 122, 135, 0.35)',
          height: 0,
        }}
      />

      {/* Glowing dot at the tip of the progress line */}
      <div
        ref={dotRef}
        className="absolute left-6 w-2.5 h-2.5 rounded-full md:left-1/2"
        style={{
          background: '#1d7a87',
          boxShadow: '0 0 8px #1d7a87, 0 0 20px rgba(29, 122, 135, 0.6)',
          transform: 'translateX(-4px)',
          top: 0,
          opacity: 0,
        }}
      />

      {entries.map((entry, i) => (
        <TimelineEntry key={entry.id} entry={entry} index={i} />
      ))}
    </div>
  )
}
