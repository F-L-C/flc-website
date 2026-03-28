'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { TimelineEntry as TEntry } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

interface Props {
  entry: TEntry
  index: number
}

export default function TimelineEntry({ entry, index }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isLeft = index % 2 === 0

  useEffect(() => {
    const el = ref.current
    if (!el) return

    gsap.set(el, { opacity: 0, x: isLeft ? -60 : 60 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
        })
      },
    })

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [isLeft])

  return (
    <div
      ref={ref}
      className={`relative flex items-start mb-12 md:gap-8 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Card — full width on mobile (with left padding for dot), half width on desktop */}
      <div className="flex-1 pl-10 md:pl-0">
        <div className="bg-white border border-primary/20 rounded-xl p-6 shadow-sm">
          <span className="text-xs uppercase tracking-widest text-primary font-body">
            {entry.month} {entry.year}
          </span>
          <h3 className="font-heading text-xl font-semibold text-text-dark mt-1 mb-2">
            {entry.title}
          </h3>
          <p className="font-body text-text-dark/70 text-sm">{entry.description}</p>
          {entry.image && (
            <div className="relative h-40 mt-4 rounded-xl overflow-hidden">
              <Image src={entry.image} alt={entry.title} fill className="object-cover" />
            </div>
          )}
        </div>
      </div>

      {/* Center dot — absolute on mobile (aligns with left line), flex item on desktop (center) */}
      <div className="absolute left-4 top-2 md:static md:relative shrink-0 flex flex-col items-center md:mt-2">
        <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 z-10" data-timeline-dot />
      </div>

      {/* Spacer — desktop only, fills the opposite half */}
      <div className="hidden md:block flex-1" />
    </div>
  )
}
