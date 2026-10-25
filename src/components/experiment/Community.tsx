'use client'

import { useRef, useCallback, useState } from 'react'
import Image from 'next/image'
import Reveal from './Reveal'
import type { Member } from '@/lib/types'

const PLACEHOLDER = '/sample-image.png'
function hasRealPhoto(src: string) { return src && src !== PLACEHOLDER }

export default function Community({ members }: { members: Member[] }) {
  const featured = members.filter(m => hasRealPhoto(m.photo)).slice(0, 9)
  const gridRef = useRef<HTMLDivElement>(null)
  const frostRef = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState<Member | null>(null)

  const onMove = useCallback((e: React.MouseEvent) => {
    const frost = frostRef.current
    const grid = gridRef.current
    if (!frost || !grid) return
    const r = grid.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    // Radial clip-path mask centered on cursor
    const mask = `radial-gradient(circle 120px at ${x}px ${y}px, transparent 0, transparent 80px, black 120px)`
    frost.style.maskImage = mask
    ;(frost.style as any).webkitMaskImage = mask

    // Find closest member for role reveal
    const cards = grid.querySelectorAll<HTMLElement>('[data-member-id]')
    let closest: Member | null = null
    let minDist = Infinity
    cards.forEach(card => {
      const cr = card.getBoundingClientRect()
      const cx = cr.left + cr.width / 2 - r.left
      const cy = cr.top + cr.height / 2 - r.top
      const dist = Math.sqrt(Math.pow(x - cx, 2) + Math.pow(y - cy, 2))
      if (dist < minDist && dist < 140) {
        minDist = dist
        const id = card.dataset.memberId!
        closest = featured.find(m => m.id === id) || null
      }
    })
    setRevealed(closest)
  }, [featured])

  const onLeave = useCallback(() => {
    const frost = frostRef.current
    if (frost) {
      frost.style.maskImage = ''
      ;(frost.style as any).webkitMaskImage = ''
    }
    setRevealed(null)
  }, [])

  if (featured.length < 3) {
    return (
      <section id="community" className="py-32 md:py-44" style={{ background: 'var(--t-bg)' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--t-muted-fg)' }}>Community</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1]" style={{ color: 'var(--t-fg)' }}>
              Different backgrounds.<br />
              <span className="italic" style={{ color: 'var(--color-primary)' }}>One curious community.</span>
            </h2>
          </Reveal>
          <div className="mt-16 flex flex-col items-center">
            <span className="font-heading text-[8rem] font-bold leading-none select-none" style={{ color: 'var(--t-fg)', opacity: 0.04 }}>80+</span>
            <p className="font-body text-sm mt-4" style={{ color: 'var(--t-muted-fg)' }}>members and growing</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="community" className="py-32 md:py-44" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="text-center mb-16">
          <Reveal>
            <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--t-muted-fg)' }}>Community</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.1]" style={{ color: 'var(--t-fg)' }}>
              Different backgrounds.<br />
              <span className="italic" style={{ color: 'var(--color-primary)' }}>One curious community.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="font-body text-[14px] mt-4" style={{ color: 'var(--t-muted-fg)', opacity: 0.5 }}>
              Move your cursor to melt the frost.
            </p>
          </Reveal>
        </div>

        {/* Frosted grid */}
        <div
          ref={gridRef}
          className="relative mx-auto"
          style={{ maxWidth: '700px' }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          {/* Clear layer (underneath) */}
          <div className="grid grid-cols-3 gap-2">
            {featured.map(m => (
              <div key={m.id} data-member-id={m.id} className="relative aspect-square overflow-hidden">
                <Image src={m.photo} alt={m.name} fill className="object-cover" sizes="230px" />
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="font-body text-[10px] font-medium" style={{ color: '#F5F3ED' }}>{m.name.split(' ')[0]}</p>
                  <p className="font-body text-[8px]" style={{ color: '#F5F3ED', opacity: 0.5 }}>{m.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Frost overlay — clip-path reveals on cursor */}
          <div
            ref={frostRef}
            className="absolute inset-0 pointer-events-none"
            style={{
              backdropFilter: 'blur(18px) saturate(0.3)',
              WebkitBackdropFilter: 'blur(18px) saturate(0.3)',
              background: 'var(--t-bg)',
              opacity: 0.85,
              transition: 'mask-image 0.2s ease, -webkit-mask-image 0.2s ease',
            }}
          />

          {/* Revealed member info — follows cursor */}
          {revealed && (
            <div
              className="fixed z-50 pointer-events-none px-3 py-1.5 rounded-lg"
              style={{
                background: 'var(--color-primary)',
                color: 'var(--color-ivory)',
                transform: 'translate(20px, 20px)',
                animation: 'count-in 0.2s ease',
                top: 0, left: 0,
                position: 'absolute',
              }}
            >
              <p className="font-body text-[11px] font-medium">{revealed.name}</p>
              <p className="font-body text-[9px]" style={{ opacity: 0.7 }}>{revealed.role}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
