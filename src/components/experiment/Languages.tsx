'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import Link from 'next/link'
import Reveal from './Reveal'
import type { Language } from '@/lib/types'
import dynamic from 'next/dynamic'

const Cryptex = dynamic(() => import('./Cryptex'), { ssr: false })

const GLITCH_CHARS = 'あいうえおかきñéβàçüöäïêèÑ日本語ドイツ語'.split('')

function BabelButton({ href, label }: { href: string; label: string }) {
  const [text, setText] = useState(label)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const onEnter = useCallback(() => {
    let elapsed = 0
    const interval = 16
    const duration = 300
    timerRef.current = setInterval(() => {
      elapsed += interval
      if (elapsed >= duration) {
        setText(label)
        if (timerRef.current) clearInterval(timerRef.current)
        return
      }
      setText(
        label
          .split('')
          .map((ch, i) => {
            if (ch === ' ') return ' '
            const progress = elapsed / duration
            if (i / label.length < progress) return label[i]
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          })
          .join(''),
      )
    }, interval)
  }, [label])

  const onLeave = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    setText(label)
  }, [label])

  useEffect(() => () => { if (timerRef.current) clearInterval(timerRef.current) }, [])

  return (
    <Link
      href={href}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--color-primary)] font-body text-sm font-medium rounded-full hover:opacity-85 transition-opacity"
      style={{ color: 'var(--color-ivory)' }}
    >
      {text}
      <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
    </Link>
  )
}

export default function Languages({ languages }: { languages: Language[] }) {
  const [active, setActive] = useState(0)
  const [use3d, setUse3d] = useState<boolean | null>(null)
  const lang = languages[active]

  useEffect(() => {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    setUse3d(!!gl)
  }, [])

  const onSelect = useCallback((idx: number) => {
    if (idx >= 0 && idx < languages.length) setActive(idx)
  }, [languages.length])

  return (
    <section id="languages" className="py-32 md:py-44 overflow-hidden" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6 text-center" style={{ color: 'var(--t-muted-fg)' }}>Languages we teach</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
          {/* Cryptex */}
          <div className="h-[400px] md:h-[500px]">
            {use3d === true ? (
              <Cryptex
                languages={languages.map(l => ({ name: l.name, nativeScript: l.nativeScript, slug: l.slug }))}
                onSelect={onSelect}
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

          {/* Detail panel */}
          <div className="text-center lg:text-left">
            <span className="font-heading text-[7rem] font-bold leading-none block select-none" style={{ color: 'var(--t-fg)', opacity: 0.04 }}>
              {lang?.nativeScript}
            </span>
            <h3 className="font-heading text-4xl md:text-5xl font-bold leading-[1.05] -mt-12" style={{ color: 'var(--t-fg)' }}>
              {lang?.name}
            </h3>
            <p className="font-body text-[16px] leading-[1.8] mt-5 max-w-md mx-auto lg:mx-0" style={{ color: 'var(--t-muted-fg)' }}>
              {lang?.tagline}
            </p>
            <p className="font-body text-sm leading-[1.8] mt-4 max-w-lg mx-auto lg:mx-0" style={{ color: 'var(--t-muted-fg)', opacity: 0.5 }}>
              {lang?.about?.split('.').slice(0, 2).join('.') + '.'}
            </p>
            <div className="mt-8">
              <BabelButton href={`/languages/${lang?.slug}`} label={`Explore ${lang?.name}`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
