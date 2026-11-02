'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import type { HoverInfo } from './Globe'
import { COUNTRY_META, NATIVE_CHARS, flagEmoji, formatLocalTimeWithTz } from './countryMeta'

const Globe = dynamic(() => import('./Globe'), { ssr: false })

const FLC_SLUG_BY_ISO: Record<string, string> = {
  ES: 'spanish', FR: 'french', JP: 'japanese', DE: 'german', IT: 'italian',
}

interface Tooltip {
  name: string
  iso: string | null
  flag: string
  lang: string | null
  nativeChar: string | null
  time: string | null
  x: number
  y: number
}

function GlobeTooltip({ data }: { data: Tooltip | null }) {
  if (!data) return null
  // Keep the tooltip inside the viewport by flipping to the opposite side
  // of the cursor when it would otherwise clip. Values are rough estimates
  // of the card's final size — close enough to decide a side without a ref.
  const EST_W = 240, EST_H = 150, OFFSET = 18
  const vw = window.innerWidth, vh = window.innerHeight
  const flipX = data.x + EST_W + OFFSET > vw
  const flipY = data.y + EST_H + OFFSET > vh
  const style: React.CSSProperties = {
    position: 'fixed',
    left: flipX ? Math.max(8, data.x - EST_W - OFFSET) : data.x + OFFSET,
    top:  flipY ? Math.max(8, data.y - EST_H - OFFSET) : data.y + OFFSET,
    pointerEvents: 'none',
    zIndex: 60,
    minWidth: '220px',
    padding: '14px 16px',
    borderRadius: '12px',
    background: 'color-mix(in oklab, var(--t-bg) 88%, transparent)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    border: '1px solid var(--t-border)',
    boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
  }
  return (
    <div style={style} role="status" aria-live="polite">
      {/* Row 1: flag + country name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '26px', lineHeight: 1 }}>{data.flag || '·'}</span>
        <span className="font-heading text-lg font-bold leading-tight" style={{ color: 'var(--t-fg)' }}>{data.name}</span>
      </div>

      {/* Row 2: live local time + timezone */}
      {data.time && (
        <div style={{ marginTop: '8px' }}>
          <span className="font-body text-[12px] tabular-nums tracking-wide" style={{ color: 'var(--t-fg)', opacity: 0.8 }}>{data.time}</span>
        </div>
      )}

      {/* Row 3: primary language + native character */}
      {data.lang && (
        <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--t-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <span className="font-body text-[11px] uppercase tracking-[0.2em]" style={{ color: 'var(--color-primary)' }}>{data.lang}</span>
          {data.nativeChar && (
            <span className="font-heading" style={{ fontSize: '28px', lineHeight: 1, color: 'var(--color-primary)' }}>{data.nativeChar}</span>
          )}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const router = useRouter()
  const [revealed, setRevealed] = useState(false)
  const [ready, setReady] = useState(false)
  const [use3d, setUse3d] = useState<boolean | null>(null)
  const [tooltip, setTooltip] = useState<Tooltip | null>(null)

  useEffect(() => {
    // Fallback pills only on narrow / touch-first viewports. On desktop we
    // trust WebGL is available (universal in 2024+); the previous pre-check
    // sometimes failed inside dev HMR and stranded the hero on the fallback.
    setUse3d(window.innerWidth >= 768)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) { setRevealed(true); setReady(true); return }
    const t1 = setTimeout(() => setRevealed(true), 300)
    const t2 = setTimeout(() => setReady(true), 1200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  // Keep the tooltip's clock current while a country is hovered.
  useEffect(() => {
    const iso = tooltip?.iso
    if (!iso) return
    const tz = COUNTRY_META[iso]?.tz
    if (!tz) return
    const id = setInterval(() => {
      setTooltip(t => (t ? { ...t, time: formatLocalTimeWithTz(tz) } : t))
    }, 30000)
    return () => clearInterval(id)
  }, [tooltip?.iso])

  const handleHover = useCallback((info: HoverInfo | null) => {
    if (!info) { setTooltip(null); return }
    const meta = info.iso ? COUNTRY_META[info.iso] : null
    setTooltip({
      name: info.name,
      iso: info.iso,
      flag: flagEmoji(info.iso),
      lang: meta?.lang || null,
      nativeChar: meta ? NATIVE_CHARS[meta.lang] || null : null,
      time: meta ? formatLocalTimeWithTz(meta.tz) : null,
      x: info.x,
      y: info.y,
    })
  }, [])

  const handleClick = useCallback((iso: string) => {
    const slug = FLC_SLUG_BY_ISO[iso]
    if (slug) router.push(`/languages/${slug}`)
  }, [router])

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden flex items-center" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left: Typography */}
        <div className="py-20 lg:py-0">
          <p
            className="font-body text-[11px] uppercase tracking-[0.4em] mb-10"
            style={{
              color: 'var(--t-muted-fg)',
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'none' : 'translateY(12px)',
              transition: 'all 0.8s ease',
            }}
          >
            Foreign Language Club &mdash; MITAOE
          </p>

          <h1>
            {['To Foster', 'Lifelong Passion', 'For Language', 'Learning'].map((line, i) => (
              <span key={i} className="block overflow-hidden">
                <span
                  className={`block font-heading font-bold leading-[1.02] pb-1 ${i >= 2 ? 'italic' : ''}`}
                  style={{
                    fontSize: 'clamp(2.8rem, 6.5vw, 5.8rem)',
                    letterSpacing: '-0.03em',
                    color: i >= 2 ? 'var(--color-primary)' : 'var(--t-fg)',
                    opacity: revealed ? 1 : 0,
                    transform: `translateY(${revealed ? '0' : '110%'})`,
                    transition: `opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.12}s, transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 0.12}s`,
                  }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div
            className="flex flex-wrap gap-4 mt-10"
            style={{ opacity: ready ? 1 : 0, transform: ready ? 'none' : 'translateY(20px)', transition: 'all 0.8s ease' }}
          >
            <Link href="/languages" className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--color-primary)] font-body text-sm font-medium rounded-full hover:opacity-85 transition-opacity" style={{ color: 'var(--color-ivory)' }}>
              Explore Languages
              <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
            <Link href="/community" className="inline-flex items-center gap-2 px-7 py-3.5 border font-body text-sm rounded-full hover:opacity-80 transition-opacity" style={{ borderColor: 'var(--t-border)', color: 'var(--t-muted-fg)' }}>
              Discover FLC
            </Link>
          </div>
        </div>

        {/* Right: Globe */}
        <div className="relative h-[500px] lg:h-[600px]">
          {use3d === true && (
            <div className="absolute inset-0" style={{ opacity: ready ? 1 : 0, transition: 'opacity 1.5s ease 0.3s' }}>
              <Globe onHover={handleHover} onClick={handleClick} />
            </div>
          )}
          {use3d === false && (
            <div
              className="h-full flex flex-col items-center justify-center gap-3"
              style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.7s ease' }}
            >
              {Object.entries(FLC_SLUG_BY_ISO).map(([iso, slug]) => (
                <Link
                  key={iso}
                  href={`/languages/${slug}`}
                  className="px-5 py-2.5 border rounded-full font-body text-[13px] hover:opacity-80 transition-all"
                  style={{ borderColor: 'var(--t-border)', color: 'var(--t-muted-fg)' }}
                >
                  {flagEmoji(iso)} &middot; {COUNTRY_META[iso]?.lang || slug}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <GlobeTooltip data={tooltip} />
    </section>
  )
}

