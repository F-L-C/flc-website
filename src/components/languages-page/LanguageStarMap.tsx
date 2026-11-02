'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FlagIcon from '@/components/experiment/FlagIcon'

gsap.registerPlugin(ScrollTrigger)

type NodeId = string

interface MapNode {
  id: NodeId
  label: string
  x: number
  y: number
  parent: NodeId | null
  flc?: boolean         // final FLC terminus
  flag?: string         // flag slug for FLC cards
}

// viewBox 1200 × 1600, fills the 200vh section via preserveAspectRatio="none"
// so leaf y's map 1:1 to the HTML cards below.
//   PIE and Japonic — BOTH on the right-hand side, clear of the hero text
//          column (which ends around viewBox x≈713). PIE at (800,150),
//          Japonic further right at (1050,150).
//   Intermediate tree — clustered tightly in the x=300..950 band so it
//          reads as one organized family tree, not scattered.
//   Terminal branches fan out from the lower intermediates to the FLC
//          leaves which are pinned to the HTML card top-centers.
const NODES: MapNode[] = [
  // Origins — both on the right.
  { id: 'pie',      label: 'Proto-Indo-European', x: 800,  y: 150, parent: null },
  { id: 'japonic',  label: 'Proto-Japonic',       x: 1050, y: 150, parent: null },

  // Level 1 — IE sub-families, clustered in a tight middle band.
  // All y >= 800 so they sit BELOW the 768px fold on initial load.
  { id: 'indo-iranian', label: 'Indo-Iranian',    x: 320, y: 820, parent: 'pie' },
  { id: 'balto-slavic', label: 'Balto-Slavic',    x: 460, y: 840, parent: 'pie' },
  { id: 'hellenic',     label: 'Hellenic',        x: 580, y: 840, parent: 'pie' },
  { id: 'celtic',       label: 'Celtic',          x: 690, y: 850, parent: 'pie' },
  { id: 'italic',       label: 'Italic',          x: 800, y: 840, parent: 'pie' },
  { id: 'germanic',     label: 'Germanic',        x: 920, y: 850, parent: 'pie' },

  // Indo-Iranian branch
  { id: 'sanskrit', label: 'Sanskrit', x: 280, y: 950,  parent: 'indo-iranian' },
  { id: 'persian',  label: 'Persian',  x: 360, y: 1010, parent: 'indo-iranian' },
  { id: 'hindi',    label: 'Hindi',    x: 280, y: 1120, parent: 'sanskrit' },

  // Balto-Slavic
  { id: 'russian', label: 'Russian', x: 450, y: 950,  parent: 'balto-slavic' },
  { id: 'polish',  label: 'Polish',  x: 490, y: 1050, parent: 'balto-slavic' },
  { id: 'czech',   label: 'Czech',   x: 450, y: 1160, parent: 'balto-slavic' },

  // Hellenic + Celtic
  { id: 'greek', label: 'Greek', x: 580, y: 950,  parent: 'hellenic' },
  { id: 'irish', label: 'Irish', x: 690, y: 960,  parent: 'celtic' },
  { id: 'welsh', label: 'Welsh', x: 720, y: 1070, parent: 'celtic' },

  // Italic → Romance (bias romance x LEFT so its 3 leaves fan evenly).
  { id: 'latin',   label: 'Latin',   x: 800, y: 950,  parent: 'italic' },
  { id: 'romance', label: 'Romance', x: 500, y: 1230, parent: 'latin' },

  // Germanic → West + North
  { id: 'wgerm',  label: 'West Germanic',  x: 920, y: 960,  parent: 'germanic' },
  { id: 'ngerm',  label: 'North Germanic', x: 970, y: 1050, parent: 'germanic' },

  // Non-FLC Romance ghosts
  { id: 'portuguese', label: 'Portuguese', x: 430, y: 1360, parent: 'romance' },
  { id: 'romanian',   label: 'Romanian',   x: 560, y: 1340, parent: 'romance' },

  // Non-FLC Germanic ghosts
  { id: 'english', label: 'English', x: 870, y: 1340, parent: 'wgerm' },
  { id: 'dutch',   label: 'Dutch',   x: 930, y: 1260, parent: 'wgerm' },
  { id: 'swedish', label: 'Swedish', x: 970, y: 1330, parent: 'ngerm' },

  // Non-FLC Japonic ghost — same x as Japonic for straight vertical.
  { id: 'ryukyuan', label: 'Ryukyuan', x: 1050, y: 1280, parent: 'japonic' },

  // FLC terminal leaves — x = card-center × (1200/1024); y=1436 docks into card tops.
  { id: 'spanish',  label: 'Spanish',  x: 186,  y: 1436, parent: 'romance',  flc: true, flag: 'spanish' },
  { id: 'french',   label: 'French',   x: 393,  y: 1436, parent: 'romance',  flc: true, flag: 'french' },
  { id: 'italian',  label: 'Italian',  x: 600,  y: 1436, parent: 'romance',  flc: true, flag: 'italian' },
  { id: 'german',   label: 'German',   x: 807,  y: 1436, parent: 'wgerm',    flc: true, flag: 'german' },
  { id: 'japanese', label: 'Japanese', x: 1015, y: 1436, parent: 'japonic',  flc: true, flag: 'japanese' },
]

function ancestors(id: NodeId): Set<NodeId> {
  const chain = new Set<NodeId>()
  let cur: NodeId | null = id
  while (cur) {
    chain.add(cur)
    cur = NODES.find(n => n.id === cur)?.parent ?? null
  }
  return chain
}

function edgePath(parent: MapNode, child: MapNode): string {
  const sy = parent.y
  const ey = child.y
  if (parent.id === 'japonic') {
    return `M${parent.x} ${sy} L${child.x} ${ey}`
  }
  if (parent.id === 'pie') {
    const plungeY = 750
    const c1y = (plungeY + ey) / 2
    const c2y = (plungeY + ey) / 2
    return `M${parent.x} ${sy} L${parent.x} ${plungeY} C ${parent.x} ${c1y}, ${child.x} ${c2y}, ${child.x} ${ey}`
  }
  const midY = (sy + ey) / 2
  return `M${parent.x} ${sy} C ${parent.x} ${midY}, ${child.x} ${midY}, ${child.x} ${ey}`
}

export default function LanguageStarMap() {
  const [hover, setHover] = useState<NodeId | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const introLinesRef = useRef<HTMLSpanElement[]>([])
  const kickerRef = useRef<HTMLParagraphElement>(null)
  const pathsRef = useRef<SVGPathElement[]>([])

  // Intro text reveal — slide up out of the floor on first paint.
  useEffect(() => {
    const lines = introLinesRef.current.filter(Boolean)
    if (!lines.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(lines, { yPercent: 0 })
      gsap.set(kickerRef.current, { opacity: 1 })
      return
    }
    gsap.set(lines, { yPercent: 110 })
    gsap.set(kickerRef.current, { opacity: 0 })
    const tl = gsap.timeline({ delay: 0.15 })
    tl.to(kickerRef.current, { opacity: 1, duration: 0.6, ease: 'power2.out' })
      .to(lines, { yPercent: 0, duration: 1.5, ease: 'power4.out', stagger: 0.12 }, '-=0.3')
    return () => { tl.kill() }
  }, [])

  // Scroll-synced stroke-dashoffset — every path draws as you scroll through the 400vh.
  useLayoutEffect(() => {
    const section = sectionRef.current
    const paths = pathsRef.current.filter(Boolean)
    if (!section || !paths.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      paths.forEach(p => { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = '0' })
      return
    }

    const ctx = gsap.context(() => {
      // Set each path's dash length from its measured total length so the
      // draw-in works at any viewport width (SVG scales).
      paths.forEach(p => {
        const len = p.getTotalLength()
        p.style.strokeDasharray = `${len}`
        p.style.strokeDashoffset = `${len}`
      })
      // All edges draw IN PARALLEL on a single 0→1 timeline.
      // scrub:1 → smooth lerp both directions (down draws, up erases).
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      paths.forEach(p => {
        tl.to(p, { strokeDashoffset: 0, ease: 'none', duration: 1 }, 0)
      })
      // After Lenis / fonts / images settle, re-measure so start/end anchors
      // match the final layout. Without this, Lenis's late mount can leave
      // the trigger pointing at a stale scroll position and the lines look
      // frozen until the next resize.
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }, section)
    return () => ctx.revert()
  }, [])

  const highlight = hover ? ancestors(hover) : null

  // Walk the tree to collect edges; FLC-artery = edge is part of an FLC leaf's chain.
  const flcChain = new Set<NodeId>()
  NODES.filter(n => n.flc).forEach(leaf => ancestors(leaf.id).forEach(id => flcChain.add(id)))

  return (
    <section
      ref={sectionRef}
      id="ancestry-wrapper"
      className="relative w-full overflow-hidden"
      style={{ minHeight: '200vh', background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* Absolute SVG underlay — spans the compressed 200vh */}
      <svg
        viewBox="0 0 1200 1600"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-0"
        style={{ pointerEvents: 'none' }}
      >
        <defs>
          <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges */}
        {NODES.filter(n => n.parent).map((n, i) => {
          const p = NODES.find(x => x.id === n.parent)!
          const d = edgePath(p, n)
          const isArtery = flcChain.has(n.id) && flcChain.has(p.id)
          const dim = highlight && !(highlight.has(n.id) && highlight.has(p.id))
          return (
            <path
              key={n.id + '-edge'}
              ref={el => { if (el) pathsRef.current[i] = el }}
              d={d}
              fill="none"
              stroke={isArtery ? 'var(--color-primary)' : 'var(--t-fg)'}
              strokeWidth={isArtery ? 3.5 : 1.25}
              strokeLinecap="round"
              filter={isArtery ? 'url(#neon-glow)' : undefined}
              style={{
                opacity: dim ? 0.12 : (isArtery ? 1 : 0.4),
                transition: 'opacity 400ms ease',
              }}
            />
          )
        })}

        {/* Nodes (circles + text labels for ghost nodes; FLC leaves use HTML cards below) */}
        {NODES.map(n => {
          const active = !highlight || highlight.has(n.id)
          const isFLC = !!n.flc
          const isOrigin = n.id === 'pie' || n.id === 'japonic'
          if (isFLC) {
            // FLC leaf: small anchor dot — the big card sits over it in HTML.
            return (
              <g key={n.id} style={{ opacity: active ? 1 : 0.3, transition: 'opacity 400ms ease' }}>
                <circle cx={n.x} cy={n.y} r={10} fill="var(--color-primary)" filter="url(#neon-glow)" />
              </g>
            )
          }
          // Origin label: CENTERED ABOVE the dot (dy=-14) so the plunge
          // line coming down from the circle never crosses the text, and
          // so PIE's wide "Proto-Indo-European" label doesn't horizontally
          // overlap Japonic's "Proto-Japonic" label.
          const originAnchor = 'middle'
          const originDx = 0
          const originDy = -14
          return (
            <g
              key={n.id}
              style={{
                opacity: active ? 1 : 0.3,
                transition: 'opacity 400ms ease',
                pointerEvents: 'auto',
                cursor: 'default',
              }}
            >
              <circle
                cx={n.x}
                cy={n.y}
                r={isOrigin ? 9 : 4}
                fill={isOrigin ? 'var(--color-primary)' : 'var(--t-fg)'}
                opacity={isOrigin ? 1 : 0.65}
                filter={isOrigin ? 'url(#neon-glow)' : undefined}
              />
              {isOrigin ? (
                <text
                  x={n.x + originDx}
                  y={n.y + originDy}
                  textAnchor={originAnchor}
                  style={{
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 15,
                    fontWeight: 500,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    fill: 'var(--color-primary)',
                  }}
                >
                  {n.label}
                </text>
              ) : (
                <text
                  x={n.x + 10}
                  y={n.y + 4}
                  textAnchor="start"
                  style={{
                    fontFamily: 'var(--font-dm-sans), sans-serif',
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    fill: 'var(--t-fg)',
                    opacity: 0.85,
                  }}
                >
                  {n.label}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {/* HTML overlay — hero (first 100vh) + glassmorphic FLC terminus cards (bottom row) */}

      {/* Hero overlay — big headline only.  The PIE / Japonic markers now
          live inside the SVG so they stay anchored to their origin dots. */}
      <div className="h-screen w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-center relative z-10 pt-20">
        <div className="max-w-xl">
          <p
            ref={kickerRef}
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-6"
            style={{ color: 'var(--color-primary)' }}
          >
            Linguistic Star Map
          </p>
          <h2
            className="font-heading font-bold leading-[1.05]"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 5.6rem)', color: 'var(--t-fg)', letterSpacing: '-0.03em', maxWidth: '18ch' }}
          >
            <span className="block overflow-hidden" style={{ paddingBottom: '0.18em' }}>
              <span ref={el => { if (el) introLinesRef.current[0] = el }} className="block">
                A living family
              </span>
            </span>
            <span className="block overflow-hidden" style={{ paddingBottom: '0.18em' }}>
              <span
                ref={el => { if (el) introLinesRef.current[1] = el }}
                className="block italic font-normal"
                style={{ color: 'var(--color-primary)' }}
              >
                across thousands of years.
              </span>
            </span>
          </h2>
          <p
            className="font-body text-sm mt-8"
            style={{ color: 'var(--t-muted-fg)', maxWidth: '42ch' }}
          >
            Scroll to trace the roots — the thick glowing lines are the five languages we teach. The faint ones are cousins across millennia.
          </p>
          <p aria-hidden="true" className="font-body text-[10px] uppercase tracking-[0.35em] mt-10" style={{ color: 'var(--t-muted-fg)', opacity: 0.65 }}>
            Scroll · the line falls ↓
          </p>
        </div>
      </div>

      {/* Terminus cards row — pinned near the bottom of the 400vh wrapper */}
      <div
        className="absolute left-0 right-0 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 z-10"
        style={{ bottom: '4vh' }}
      >
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-5">
          {NODES.filter(n => n.flc).map(leaf => (
            <TerminusCard
              key={leaf.id}
              label={leaf.label}
              slug={leaf.flag!}
              onEnter={() => setHover(leaf.id)}
              onLeave={() => setHover(h => (h === leaf.id ? null : h))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TerminusCard({ label, slug, onEnter, onLeave }: {
  label: string
  slug: string
  onEnter: () => void
  onLeave: () => void
}) {
  return (
    <Link
      href={`/languages/${slug}`}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      className="group relative block transition-transform duration-500 hover:-translate-y-1"
      style={{
        padding: '18px 20px',
        borderRadius: '14px',
        background: 'color-mix(in oklab, var(--t-bg) 55%, transparent)',
        border: '1px solid color-mix(in oklab, var(--color-primary) 40%, transparent)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        boxShadow: '0 10px 40px rgba(0,0,0,0.3), 0 0 30px color-mix(in oklab, var(--color-primary) 18%, transparent)',
      }}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <FlagIcon flag={slug as 'spanish' | 'french' | 'japanese' | 'german' | 'italian'} size={22} />
        <span
          className="font-body text-[9px] uppercase tracking-[0.3em] opacity-70"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          FLC
        </span>
      </div>
      <h3
        className="font-heading font-bold leading-[0.95]"
        style={{
          fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)',
          color: 'var(--t-fg)',
          letterSpacing: '-0.02em',
        }}
      >
        {label}
      </h3>
      <div className="mt-3 inline-flex items-center gap-1.5 font-body text-[11px]" style={{ color: 'var(--color-primary)' }}>
        <span>Enter</span>
        <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">&rarr;</span>
      </div>
    </Link>
  )
}
