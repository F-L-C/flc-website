'use client'

import { useState, useCallback, useEffect } from 'react'
import Link from 'next/link'
import Reveal from './Reveal'
import type { Language } from '@/lib/types'
import dynamic from 'next/dynamic'
import FlagIcon from './FlagIcon'

const Cryptex = dynamic(() => import('./Cryptex'), { ssr: false })

type FlagSlug = 'spanish' | 'french' | 'japanese' | 'german' | 'italian'
const FLAG_SLUGS: FlagSlug[] = ['spanish', 'french', 'japanese', 'german', 'italian']

function SlotCTA({ languages, active, href }: { languages: Language[]; active: number; href: string }) {
  const LINE = 28 // must match the inner line-height
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 pl-6 pr-5 font-body text-base font-semibold rounded-full hover:opacity-90 transition-opacity"
      style={{
        background: '#122629',
        color: '#F4F3EF',
        height: '56px',
        overflow: 'hidden',
      }}
    >
      <span style={{ lineHeight: `${LINE}px` }}>Explore</span>
      {/* Vertical slot — fixed line-height clip around the active language */}
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          height: `${LINE}px`,
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <span
          style={{
            display: 'block',
            transform: `translateY(-${active * LINE}px)`,
            transition: 'transform 500ms cubic-bezier(0.65, 0, 0.35, 1)',
          }}
        >
          {languages.map(l => (
            <span
              key={l.slug}
              style={{ display: 'block', height: `${LINE}px`, lineHeight: `${LINE}px`, whiteSpace: 'nowrap' }}
            >
              {l.name}
            </span>
          ))}
        </span>
      </span>
      {/* Screen-reader label — real text for assistive tech */}
      <span className="sr-only">{languages[active]?.name}</span>
      <span className="inline-block transition-transform group-hover:translate-x-1" style={{ lineHeight: `${LINE}px` }}>&rarr;</span>
    </Link>
  )
}

export default function Languages({ languages }: { languages: Language[] }) {
  const [active, setActive] = useState(0)
  const [use3d, setUse3d] = useState<boolean | null>(null)
  const lang = languages[active]

  useEffect(() => {
    setUse3d(window.innerWidth >= 768)
  }, [])

  const onSelect = useCallback((idx: number) => {
    if (idx >= 0 && idx < languages.length) setActive(idx)
  }, [languages.length])

  return (
    <section id="languages" className="py-32 md:py-44 overflow-hidden" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-6 text-center"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            Languages of our interest currently
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
          {/* Cryptex */}
          <div className="h-[400px] md:h-[500px]">
            {use3d === true ? (
              <Cryptex
                languages={languages.map(l => ({ name: l.name, nativeScript: l.nativeScript, slug: l.slug }))}
                onSelect={onSelect}
                active={active}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center gap-2">
                {languages.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => setActive(i)}
                    className={`px-5 py-3 rounded-lg font-heading text-xl font-bold transition-all ${
                      i === active ? 'opacity-100' : 'opacity-25 hover:opacity-50'
                    }`}
                    style={{ color: 'var(--t-fg)' }}
                  >
                    {l.name} &middot; {l.nativeScript}
                  </button>
                ))}
              </div>
            )}
            <p className="font-body text-[10px] text-center mt-2" style={{ color: 'var(--t-muted-fg)', opacity: 0.3 }}>
              Drag to spin
            </p>
          </div>

          {/* Detail panel — watermark + flag + name + text + CTA */}
          <div className="relative text-center lg:text-left">
            {/* Watermark — centered behind the headline via absolute positioning */}
            <span
              aria-hidden="true"
              className="font-heading font-bold select-none pointer-events-none"
              style={{
                position: 'absolute',
                top: '50%',
                left: 0,
                right: 0,
                transform: 'translateY(-55%)',
                fontSize: 'clamp(5rem, 10vw, 9rem)',
                lineHeight: 1,
                color: 'var(--t-fg)',
                opacity: 0.06,
                letterSpacing: '-0.03em',
                textAlign: 'inherit',
                whiteSpace: 'nowrap',
                zIndex: 0,
                overflow: 'hidden',
              }}
            >
              {lang?.nativeScript}
            </span>

            {/* Content — above the watermark */}
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="flex items-center gap-4 justify-center lg:justify-start">
                {FLAG_SLUGS.includes(lang?.slug as FlagSlug) && (
                  <FlagIcon flag={lang.slug as FlagSlug} size={44} />
                )}
                <h3
                  className="font-heading font-bold leading-[1.05]"
                  style={{ fontSize: 'clamp(2.7rem, 5vw, 4rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
                >
                  {lang?.name}
                </h3>
              </div>
              <p
                className="font-body font-medium leading-[1.65] mt-5 mx-auto lg:mx-0"
                style={{ fontSize: 'clamp(1.1rem, 1.3vw, 1.25rem)', color: 'var(--t-fg)', opacity: 0.9, maxWidth: '520px' }}
              >
                {lang?.tagline}
              </p>
              <p
                className="font-body leading-[1.7] mt-4 mx-auto lg:mx-0"
                style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.05rem)', color: 'var(--t-fg)', opacity: 0.7, maxWidth: '560px' }}
              >
                {lang?.about?.split('.').slice(0, 2).join('.') + '.'}
              </p>
              <div className="mt-8">
                <SlotCTA languages={languages} active={active} href={`/languages/${lang?.slug}`} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
