'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import Link from 'next/link'
import type { Language } from '@/lib/types'

export default function LanguageSpotlight({ languages }: { languages: Language[] }) {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const currentRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const goTo = useCallback((index: number) => {
    const section = sectionRef.current
    if (!section) return
    gsap.to(trackRef.current, {
      x: index * -section.offsetWidth,
      duration: 0.6,
      ease: 'power2.inOut',
    })
    currentRef.current = index
    setCurrent(index)
  }, [])

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(() => {
      const next = (currentRef.current + 1) % languages.length
      goTo(next)
    }, 4000)
  }, [languages.length, goTo])

  useEffect(() => {
    startInterval()
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [startInterval])

  const handleDotClick = (i: number) => {
    goTo(i)
    startInterval()
  }

  return (
    <section ref={sectionRef} className="bg-primary text-white overflow-hidden">
      <div
        ref={trackRef}
        className="flex"
        style={{ width: `${languages.length * 100}%` }}
      >
        {languages.map(lang => (
          <div
            key={lang.id}
            className="flex-shrink-0 py-20"
            style={{ width: `${100 / languages.length}%` }}
          >
            <div className="max-w-7xl mx-auto px-6">
              <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Language of the Month</p>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="flex-1">
                  <div className="text-8xl mb-4">{lang.flag}</div>
                  <h2 className="font-heading text-5xl md:text-7xl font-bold">{lang.nativeScript}</h2>
                  <p className="mt-2 font-body text-xl text-white/70">{lang.name}</p>
                  <p className="mt-4 font-body text-white/80 max-w-lg">{lang.tagline}</p>
                  <Link
                    href={`/languages/${lang.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold border-b border-white/40 pb-1 hover:border-white transition-colors"
                  >
                    Explore {lang.name} →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dot navigation */}
      <div className="flex gap-2 justify-center pb-8">
        {languages.map((_, i) => (
          <button
            key={i}
            onClick={() => handleDotClick(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === current ? 'bg-white scale-125' : 'bg-white/30 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
