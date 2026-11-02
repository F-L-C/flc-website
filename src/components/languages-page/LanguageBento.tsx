'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { Language } from '@/lib/types'
import FlagIcon from '@/components/experiment/FlagIcon'

gsap.registerPlugin(ScrollTrigger)

interface TileCfg {
  slug: 'japanese' | 'german' | 'french' | 'italian' | 'spanish'
  area: string
  palette: string            // full base + hover palette classes
  flcIndex: number
}

// Five-shade matrix per spec — darkest → lightest.
// Each card inverts to its exact opposite spectrum on hover.
// NOTE: grid auto-flow fills columns in order; TILES order matters.
//   col 1 = Japanese (span 3)
//   col 2 = German (span 2) + Italian (span 1)
//   col 3 = French (span 2) + Spanish (span 1)
// grid-rows-6 split per spec, with explicit col-start/row-start so placement
// is column-major (not row-flow) regardless of iteration order.
//   col 1  Japanese → rows 1-6  (full-height pillar)
//   col 2  German   → rows 1-3,  Italian → rows 4-6  (50/50)
//   col 3  French   → rows 1-4,  Spanish → rows 5-6  (French noticeably taller)
const TILES: TileCfg[] = [
  {
    slug: 'japanese', flcIndex: 1,
    area: 'md:col-start-1 md:row-start-1 md:row-span-6',
    palette: 'bg-[#091314] text-[#E0DDD3] hover:bg-[#E0DDD3] hover:text-[#091314] dark:bg-[#E0DDD3] dark:text-[#091314] dark:hover:bg-[#091314] dark:hover:text-[#E0DDD3]',
  },
  {
    slug: 'german', flcIndex: 2,
    area: 'md:col-start-2 md:row-start-1 md:row-span-3',
    palette: 'bg-[#0D1C1E] text-[#EAE8E1] hover:bg-[#EAE8E1] hover:text-[#0D1C1E] dark:bg-[#EAE8E1] dark:text-[#0D1C1E] dark:hover:bg-[#0D1C1E] dark:hover:text-[#EAE8E1]',
  },
  {
    slug: 'italian', flcIndex: 3,
    area: 'md:col-start-2 md:row-start-4 md:row-span-3',
    // Saturated mid-teal (not the muddy #173135). Cream text at full contrast.
    palette: 'bg-[#17474E] text-[#F8F7F4] hover:bg-[#F8F7F4] hover:text-[#17474E] dark:bg-[#F8F7F4] dark:text-[#17474E] dark:hover:bg-[#17474E] dark:hover:text-[#F8F7F4]',
  },
  {
    slug: 'french', flcIndex: 4,
    area: 'md:col-start-3 md:row-start-1 md:row-span-4',
    palette: 'bg-[#122629] text-[#F4F3EF] hover:bg-[#F4F3EF] hover:text-[#122629] dark:bg-[#F4F3EF] dark:text-[#122629] dark:hover:bg-[#122629] dark:hover:text-[#F4F3EF]',
  },
  {
    slug: 'spanish', flcIndex: 5,
    area: 'md:col-start-3 md:row-start-5 md:row-span-2',
    palette: 'bg-[#1B3B40] text-[#FBFBF9] hover:bg-[#FBFBF9] hover:text-[#1B3B40] dark:bg-[#FBFBF9] dark:text-[#1B3B40] dark:hover:bg-[#1B3B40] dark:hover:text-[#FBFBF9]',
  },
]

export default function LanguageBento({ languages }: { languages: Language[] }) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(section.querySelectorAll('.bento-tile'), { opacity: 1, y: 0 })
      return
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bento-tile',
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0,
          duration: 1.2, ease: 'power4.out', stagger: 0.15,
          scrollTrigger: { trigger: section, start: 'top 75%', toggleActions: 'play none none reverse' },
        },
      )
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="h-screen w-full flex flex-col pt-20 pb-6 overflow-hidden"
      style={{ background: 'var(--t-bg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 shrink-0">
        <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-3" style={{ color: 'var(--color-primary)' }}>
          The Portal
        </p>
        <h2 className="font-heading font-bold leading-[1.05]" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}>
          Our languages,{' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>pick a doorway.</span>
        </h2>
      </div>

      <div
        className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-7xl mx-auto flex-1 min-h-0 mt-6 px-6 md:px-12 lg:px-20"
        style={{ gridTemplateRows: 'repeat(6, minmax(0, 1fr))' }}
      >
        {TILES.map(cfg => {
          const lang = languages.find(l => l.slug === cfg.slug)
          if (!lang) return null
          return (
            <Link
              key={cfg.slug}
              href={`/languages/${cfg.slug}`}
              className={[
                'bento-tile group relative h-full min-h-0 p-6 overflow-hidden',
                'rounded-sm',
                cfg.palette,
                'transition-colors duration-500 ease-in-out',
                'border border-transparent hover:border-current/30',
                cfg.area,
              ].join(' ')}
            >
              {/* Top-right stack — flag on top, numbering directly below.
                  Flows from the top; top-left is intentionally empty. */}
              <div className="flex flex-col items-end gap-1.5">
                <FlagIcon flag={cfg.slug} size={28} />
                <span className="font-body text-[10px] uppercase tracking-[0.3em]">
                  {String(cfg.flcIndex).padStart(2, '0')} / 05
                </span>
              </div>

              {/* Bottom block — absolutely anchored to bottom-left of EVERY card,
                  with a generous 24px lift (bottom-6) so "Enter →" never
                  clips, regardless of card height.  Right-6 lets the title
                  wrap safely without colliding with the top-right stack. */}
              <div className="absolute left-6 right-6 bottom-6 flex flex-col gap-1">
                <p className="font-heading italic" style={{ fontSize: '0.9rem' }}>
                  {lang.nativeScript}
                </p>
                <h3
                  className="font-heading font-bold leading-[0.95]"
                  style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.8rem)', color: 'inherit', letterSpacing: '-0.03em' }}
                >
                  {lang.name}
                </h3>
                <div className="mt-1.5 inline-flex items-center gap-2 font-body text-[12px]">
                  <span>Enter</span>
                  <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">&rarr;</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
