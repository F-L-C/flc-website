'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Recommendations, MusicItem, MovieItem, RecommendationItem } from '@/lib/types'

gsap.registerPlugin(ScrollTrigger)

type Tab = 'food' | 'places' | 'music' | 'movies'
const TABS: { key: Tab; label: string }[] = [
  { key: 'food',   label: 'Food' },
  { key: 'places', label: 'Places' },
  { key: 'music',  label: 'Music' },
  { key: 'movies', label: 'Films' },
]

export default function LangRecommendations({
  recs,
}: {
  slug?: string
  recs: Recommendations
}) {
  const [tab, setTab] = useState<Tab>('food')
  const sectionRef = useRef<HTMLElement>(null)
  const stripRef = useRef<HTMLDivElement>(null)

  // Fade-up on the headline + cards on scroll-in
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current?.querySelectorAll('.lr-rev') || [],
        { y: 32, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.0, ease: 'power3.out', stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  // Re-stagger cards every time the tab changes
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const cards = stripRef.current?.querySelectorAll<HTMLElement>('.lr-card') ?? []
    if (!cards.length) return
    gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out', stagger: 0.06 },
    )
  }, [tab])

  const items: (RecommendationItem | MusicItem | MovieItem)[] = recs[tab] ?? []

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 border-y overflow-hidden"
      style={{
        background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
        borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        color: 'var(--t-fg)',
      }}
    >
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <p
          className="lr-rev font-body text-[11px] uppercase tracking-[0.35em] mb-4"
          style={{ color: 'var(--color-primary)' }}
        >
          Section 05 · Beyond grammar
        </p>
        <h2
          className="lr-rev font-heading font-bold leading-[1.02]"
          style={{
            fontSize: 'clamp(2rem, 3.8vw, 3.4rem)',
            letterSpacing: '-0.025em',
            paddingBottom: '0.1em',
            maxWidth: '20ch',
          }}
        >
          Food, places, music,{' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
            cinema.
          </span>
        </h2>

        {/* Tab bar */}
        <div className="lr-rev mt-10 flex items-center gap-2 flex-wrap">
          {TABS.map(t => {
            const isActive = tab === t.key
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="font-mono text-xs uppercase tracking-[0.3em] px-4 py-2 rounded-full transition-all duration-300"
                style={{
                  background: isActive ? 'var(--color-primary)' : 'transparent',
                  color: isActive ? 'var(--t-bg)' : 'var(--t-fg)',
                  border: `1px solid ${isActive ? 'var(--color-primary)' : 'color-mix(in oklab, var(--t-fg) 22%, transparent)'}`,
                  opacity: isActive ? 1 : 0.75,
                }}
              >
                {t.label}
                <span
                  className="ml-2 font-mono text-[9px] opacity-70"
                >
                  {String(recs[t.key]?.length ?? 0).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </div>

        {/* Card strip */}
        <div
          ref={stripRef}
          className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {items.map((item, i) => (
            <RecCard key={item.name + i} item={item} tab={tab} />
          ))}
        </div>
      </div>
    </section>
  )
}

function RecCard({
  item, tab,
}: {
  item: RecommendationItem | MusicItem | MovieItem
  tab: Tab
}) {
  const secondary = tab === 'music' ? ((item as MusicItem).artist || null)
                 : tab === 'movies' ? (((item as MovieItem).year && (item as MovieItem).year > 0) ? String((item as MovieItem).year) : null)
                 : null

  const kindLabel = tab === 'food'   ? 'Dish'
                  : tab === 'places' ? 'Place'
                  : tab === 'music'  ? 'Song'
                  :                    'Film'

  return (
    <article className="lr-card group block">
      <div
        className="relative w-full overflow-hidden rounded-sm mb-4"
        style={{ aspectRatio: tab === 'movies' || tab === 'music' ? '3/4' : '4/5' }}
      >
        <div
          className="absolute inset-0 bg-center bg-cover transition-all duration-700 group-hover:scale-[1.04]"
          style={{
            backgroundImage: `url(${item.image})`,
            filter: 'grayscale(30%)',
          }}
        />
        <style>{`.lr-card:hover .lr-card > div > div { filter: grayscale(0%) !important }`}</style>
        <div
          className="absolute inset-x-0 bottom-0 p-3 pt-10"
          style={{
            background: 'linear-gradient(to top, rgba(9,19,20,0.9) 0%, rgba(9,19,20,0.35) 60%, transparent 100%)',
          }}
        >
          <p
            className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-70"
            style={{ color: '#F4F3EF' }}
          >
            {kindLabel}
          </p>
        </div>
      </div>
      <h3
        className="font-heading font-bold leading-[1.1]"
        style={{
          fontSize: 'clamp(1rem, 1.3vw, 1.25rem)',
          letterSpacing: '-0.02em',
          color: 'var(--t-fg)',
          paddingBottom: '0.08em',
        }}
      >
        {item.name}
      </h3>
      {secondary && (
        <p
          className="font-body italic text-xs mt-1"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          {secondary}
        </p>
      )}
    </article>
  )
}
