'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { EditorialItem } from '@/lib/editorialContent'

export default function EditorsDesk({ items }: { items: EditorialItem[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const [primary, ...rest] = items
  const clippings = rest.slice(0, 3)
  if (!primary) return null

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex flex-col overflow-hidden"
      style={{
        // Desk surface — warm paper tint with vertical "wood grain" lines
        background: `
          linear-gradient(90deg, color-mix(in oklab, var(--t-fg) 2.5%, transparent) 0 1px, transparent 1px 60px),
          linear-gradient(135deg, color-mix(in oklab, var(--t-fg) 6%, var(--t-bg)) 0%, color-mix(in oklab, var(--t-fg) 2%, var(--t-bg)) 100%)
        `,
        color: 'var(--t-fg)',
        borderTop: '1px solid color-mix(in oklab, var(--t-fg) 14%, transparent)',
        borderBottom: '1px solid color-mix(in oklab, var(--t-fg) 14%, transparent)',
      }}
    >
      {/* Section header */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-20 pb-6">
        <div className="flex items-center gap-4 mb-4">
          <span
            className="font-mono text-[10px] uppercase tracking-[0.3em] px-3 py-1 rounded-full"
            style={{
              border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
              color: 'var(--t-fg)',
            }}
          >
            From the desk
          </span>
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em]"
            style={{ color: 'var(--color-primary)' }}
          >
            Spotlight · Week N° {String(primary.issueNumber ?? 1).padStart(2, '0')}
          </p>
        </div>
        <h2
          className="font-heading font-bold leading-[1]"
          style={{
            fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)',
            letterSpacing: '-0.03em',
            paddingBottom: '0.08em',
            maxWidth: '20ch',
          }}
        >
          What's{' '}
          <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
            on the desk
          </span>{' '}
          this week.
        </h2>
      </div>

      {/* Desk surface — items scattered on it */}
      <div className="relative flex-1 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pb-16">
        {/* Decorative deskware */}
        <DeskArt />

        <div className="relative h-[70vh]">
          {/* Primary newsletter — centre, slightly rotated */}
          <DeskItem
            href={hrefFor(primary)}
            style={{
              position: 'absolute',
              left: '50%',
              top: '48%',
              transform: 'translate(-50%, -50%) rotate(-3deg)',
              width: 'clamp(220px, 22vw, 320px)',
              zIndex: 20,
            }}
            tilt={-3}
          >
            <PaperItem item={primary} big />
          </DeskItem>

          {/* Three clippings — scattered around, rotated differently */}
          {clippings[0] && (
            <DeskItem
              href={hrefFor(clippings[0])}
              style={{
                position: 'absolute',
                left: '6%',
                top: '12%',
                transform: 'rotate(-7deg)',
                width: 'clamp(200px, 20vw, 280px)',
                zIndex: 10,
              }}
              tilt={-7}
            >
              <ClippingItem item={clippings[0]} />
            </DeskItem>
          )}
          {clippings[1] && (
            <DeskItem
              href={hrefFor(clippings[1])}
              style={{
                position: 'absolute',
                right: '4%',
                top: '6%',
                transform: 'rotate(5deg)',
                width: 'clamp(200px, 20vw, 280px)',
                zIndex: 10,
              }}
              tilt={5}
            >
              <ClippingItem item={clippings[1]} />
            </DeskItem>
          )}
          {clippings[2] && (
            <DeskItem
              href={hrefFor(clippings[2])}
              style={{
                position: 'absolute',
                right: '12%',
                bottom: '2%',
                transform: 'rotate(-4deg)',
                width: 'clamp(200px, 20vw, 280px)',
                zIndex: 10,
              }}
              tilt={-4}
            >
              <ClippingItem item={clippings[2]} />
            </DeskItem>
          )}
        </div>
      </div>
    </section>
  )
}

function DeskItem({
  href, children, style, tilt,
}: {
  href: string; children: React.ReactNode; style: React.CSSProperties; tilt: number
}) {
  const lift = useMotionValue(0)
  const sLift = useSpring(lift, { stiffness: 220, damping: 20 })
  const translateY = useTransform(sLift, v => `${v * -14}px`)
  const scale = useTransform(sLift, v => 1 + v * 0.03)
  const shadow = useTransform(sLift, v =>
    `drop-shadow(0 ${4 + v * 20}px ${8 + v * 24}px rgba(0,0,0,${0.25 + v * 0.2}))`
  )

  return (
    <motion.a
      href={href}
      onPointerEnter={() => lift.set(1)}
      onPointerLeave={() => lift.set(0)}
      style={{
        ...style,
        transform: `${style.transform ?? ''}`,     // keep rotation
      }}
      className="block"
    >
      <motion.div
        style={{
          y: translateY,
          scale,
          filter: shadow,
          transformOrigin: 'center',
          transition: 'none',
        }}
      >
        {children}
      </motion.div>
    </motion.a>
  )
}

function PaperItem({ item, big }: { item: EditorialItem; big?: boolean }) {
  return (
    <div
      className="relative overflow-hidden rounded-sm"
      style={{
        aspectRatio: '9/14',
        background: 'var(--t-bg)',
        border: '1px solid color-mix(in oklab, var(--t-fg) 10%, transparent)',
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover"
        loading="eager"
      />
      {/* Overlay badge: NEWSLETTER + issue */}
      <div
        className="absolute top-3 left-3 font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-1 rounded"
        style={{
          background: 'rgba(9,19,20,0.75)',
          color: '#F4F3EF',
        }}
      >
        {item.type === 'newsletter' ? `ISS ${String(item.issueNumber ?? 0).padStart(2, '0')}` : item.category}
      </div>
      {/* Title band at the bottom */}
      <div
        className="absolute inset-x-0 bottom-0 p-3 pt-10"
        style={{
          background: 'linear-gradient(to top, rgba(9,19,20,0.92) 0%, rgba(9,19,20,0.4) 60%, transparent 100%)',
        }}
      >
        <p
          className="font-heading italic font-normal leading-[1.05]"
          style={{
            fontSize: big ? '1.1rem' : '0.95rem',
            color: '#F4F3EF',
            paddingBottom: '0.08em',
          }}
        >
          {item.title}
        </p>
      </div>
    </div>
  )
}

function ClippingItem({ item }: { item: EditorialItem }) {
  return (
    <div
      className="relative rounded-sm overflow-hidden"
      style={{
        background: '#F7F3EA',
        color: '#121D1E',
        border: '1px solid rgba(0,0,0,0.08)',
        padding: '10px 12px 12px',
      }}
    >
      <p
        className="font-mono text-[9px] uppercase tracking-[0.3em] mb-1"
        style={{ color: '#17474E' }}
      >
        {formatDate(item.date)} · {item.category}
      </p>
      <h4
        className="font-heading font-bold leading-[1.08]"
        style={{
          fontSize: 'clamp(0.95rem, 1.2vw, 1.15rem)',
          letterSpacing: '-0.015em',
          paddingBottom: '0.06em',
        }}
      >
        {item.title}
      </h4>
      <p
        className="font-body italic text-[11px] mt-2"
        style={{ color: '#17474E', opacity: 0.8 }}
      >
        By {item.author}
      </p>
      {/* Torn-tape "mounting" strip at the top */}
      <span
        aria-hidden="true"
        className="absolute -top-2 left-6 w-14 h-5 rounded-sm"
        style={{
          background: 'color-mix(in oklab, #F4F3EF 85%, #17474E)',
          opacity: 0.55,
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        }}
      />
    </div>
  )
}

function DeskArt() {
  return (
    <>
      {/* Coffee ring */}
      <div
        aria-hidden="true"
        className="absolute pointer-events-none"
        style={{
          left: '18%', top: '66%',
          width: 110, height: 110,
          borderRadius: '50%',
          border: '2px solid color-mix(in oklab, var(--t-fg) 18%, transparent)',
          boxShadow: 'inset 0 0 20px color-mix(in oklab, var(--t-fg) 8%, transparent)',
          transform: 'rotate(12deg)',
          opacity: 0.5,
        }}
      />
      {/* Pencil */}
      <svg
        aria-hidden="true"
        className="absolute pointer-events-none"
        width="180" height="18" viewBox="0 0 180 18"
        style={{ left: '42%', top: '82%', transform: 'rotate(-18deg)', opacity: 0.6 }}
      >
        <rect x="12" y="4" width="140" height="10" fill="var(--color-primary)" />
        <rect x="152" y="4" width="12" height="10" fill="color-mix(in oklab, var(--color-primary) 60%, var(--t-bg))" />
        <polygon points="0,9 12,4 12,14" fill="color-mix(in oklab, var(--t-fg) 40%, var(--t-bg))" />
        <polygon points="0,9 2,8 4,9 2,10" fill="var(--t-fg)" />
      </svg>
      {/* Scribble */}
      <svg
        aria-hidden="true"
        className="absolute pointer-events-none"
        width="120" height="60" viewBox="0 0 120 60"
        style={{ right: '28%', top: '72%', opacity: 0.4 }}
      >
        <path
          d="M4 30 Q 20 10, 36 30 T 68 30 T 100 30"
          fill="none"
          stroke="var(--color-primary)"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>
    </>
  )
}

function hrefFor(item: EditorialItem) {
  return item.type === 'newsletter'
    ? `/editorial/newsletter/${item.slug}`
    : `/editorial/${item.slug}`
}

function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}
