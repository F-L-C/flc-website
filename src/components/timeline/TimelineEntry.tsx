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
      className={`flex ${isLeft ? 'flex-row' : 'flex-row-reverse'} items-start gap-8 mb-12`}
    >
      <div className="flex-1">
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

      {/* Center dot */}
      <div className="relative flex flex-col items-center mt-2 shrink-0">
        <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-primary/20 z-10" />
      </div>

      <div className="flex-1" />
    </div>
  )
}
