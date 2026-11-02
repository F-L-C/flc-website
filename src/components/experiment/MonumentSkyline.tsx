'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function MonumentSkyline({ triggerRef }: { triggerRef: React.RefObject<HTMLElement | null> }) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    const trigger = triggerRef?.current
    if (!svg || !trigger) return

    const shapes = Array.from(svg.querySelectorAll<SVGGeometryElement>('.monument-line'))
    shapes.forEach(s => {
      try {
        const len = s.getTotalLength()
        s.style.strokeDasharray = `${len}`
        s.style.strokeDashoffset = `${len}`
      } catch { /* some ancient browsers don't support getTotalLength on rect/polygon */ }
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      shapes.forEach(s => { s.style.strokeDashoffset = '0' })
      return
    }

    const ctx = gsap.context(() => {
      gsap.to(shapes, {
        strokeDashoffset: 0,
        duration: 2,
        ease: 'power2.inOut',
        stagger: 0.06,
        scrollTrigger: {
          trigger,
          start: 'top 65%',
          end: 'bottom top',
          toggleActions: 'play none none reset',
        },
      })
    }, svg)
    return () => ctx.revert()
  }, [triggerRef])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 800 400"
      className="w-full h-full"
      preserveAspectRatio="xMidYMax meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: 'var(--t-fg)', opacity: 0.92 }}
      aria-label="Monument skyline"
    >
      {/* Shared ground baseline */}
      <line className="monument-line" x1="20" y1="360" x2="780" y2="360" />

      {/* ===== 1. TORII GATE (Japan) ===== */}
      {/* Two vertical pillars */}
      <line className="monument-line" x1="70"  y1="360" x2="70"  y2="150" />
      <line className="monument-line" x1="170" y1="360" x2="170" y2="150" />
      {/* Upper crossbar (kasagi) — extends further out */}
      <line className="monument-line" x1="40"  y1="150" x2="200" y2="150" />
      {/* Lower crossbar (nuki) */}
      <line className="monument-line" x1="70"  y1="180" x2="170" y2="180" />
      {/* Central shimenawa plate connecting crossbars */}
      <rect  className="monument-line" x="117" y="150" width="6" height="30" />

      {/* ===== 2. EIFFEL TOWER (France) ===== */}
      {/* A-frame silhouette as a 4-point polygon (narrow flat top) */}
      <polygon className="monument-line" points="240,360 305,60 335,60 400,360" />
      {/* Three horizontal observation platforms */}
      <line className="monument-line" x1="256" y1="290" x2="384" y2="290" />
      <line className="monument-line" x1="275" y1="210" x2="365" y2="210" />
      <line className="monument-line" x1="298" y1="130" x2="342" y2="130" />
      {/* Base arch cut-out — perfect semi-circle at ground level */}
      <path className="monument-line" d="M268 360 A52 52 0 0 1 372 360" />
      {/* X cross-hatching inside the lower section (above arch, below platform 1) */}
      <line className="monument-line" x1="258" y1="290" x2="374" y2="305" />
      <line className="monument-line" x1="374" y1="290" x2="266" y2="305" />
      {/* X cross-hatching in the middle section */}
      <line className="monument-line" x1="276" y1="210" x2="366" y2="290" />
      <line className="monument-line" x1="366" y1="210" x2="276" y2="290" />
      {/* X in upper section */}
      <line className="monument-line" x1="299" y1="130" x2="342" y2="210" />
      <line className="monument-line" x1="342" y1="130" x2="299" y2="210" />
      {/* Antenna spire */}
      <line className="monument-line" x1="320" y1="60" x2="320" y2="35" />

      {/* ===== 3. COLOSSEUM (Italy) ===== */}
      {/* Outer tiered rectangle */}
      <rect className="monument-line" x="430" y="220" width="190" height="140" />
      {/* Horizontal tier dividers */}
      <line className="monument-line" x1="430" y1="290" x2="620" y2="290" />
      {/* Lower tier — 6 Roman arches (vertical, arc top, vertical) */}
      <line className="monument-line" x1="447" y1="360" x2="447" y2="320" />
      <path className="monument-line" d="M447 320 A12 12 0 0 1 471 320" />
      <line className="monument-line" x1="471" y1="320" x2="471" y2="360" />

      <line className="monument-line" x1="485" y1="360" x2="485" y2="320" />
      <path className="monument-line" d="M485 320 A12 12 0 0 1 509 320" />
      <line className="monument-line" x1="509" y1="320" x2="509" y2="360" />

      <line className="monument-line" x1="523" y1="360" x2="523" y2="320" />
      <path className="monument-line" d="M523 320 A12 12 0 0 1 547 320" />
      <line className="monument-line" x1="547" y1="320" x2="547" y2="360" />

      <line className="monument-line" x1="561" y1="360" x2="561" y2="320" />
      <path className="monument-line" d="M561 320 A12 12 0 0 1 585 320" />
      <line className="monument-line" x1="585" y1="320" x2="585" y2="360" />

      <line className="monument-line" x1="599" y1="360" x2="599" y2="320" />
      <path className="monument-line" d="M599 320 A12 12 0 0 1 611 320 L611 360" />
      {/* Upper tier — 4 arches */}
      <line className="monument-line" x1="455" y1="290" x2="455" y2="250" />
      <path className="monument-line" d="M455 250 A12 12 0 0 1 479 250" />
      <line className="monument-line" x1="479" y1="250" x2="479" y2="290" />

      <line className="monument-line" x1="500" y1="290" x2="500" y2="250" />
      <path className="monument-line" d="M500 250 A12 12 0 0 1 524 250" />
      <line className="monument-line" x1="524" y1="250" x2="524" y2="290" />

      <line className="monument-line" x1="545" y1="290" x2="545" y2="250" />
      <path className="monument-line" d="M545 250 A12 12 0 0 1 569 250" />
      <line className="monument-line" x1="569" y1="250" x2="569" y2="290" />

      <line className="monument-line" x1="590" y1="290" x2="590" y2="250" />
      <path className="monument-line" d="M590 250 A12 12 0 0 1 614 250" />
      <line className="monument-line" x1="614" y1="250" x2="614" y2="290" />

      {/* ===== 4. CLOCK TOWER (UK/Germany) ===== */}
      {/* Main tower rectangle */}
      <rect className="monument-line" x="660" y="120" width="80" height="240" />
      {/* Base plinth */}
      <rect className="monument-line" x="650" y="340" width="100" height="20" />
      {/* Clock face */}
      <circle className="monument-line" cx="700" cy="170" r="22" />
      {/* Clock cross hairs (hour marks) */}
      <line className="monument-line" x1="700" y1="152" x2="700" y2="188" />
      <line className="monument-line" x1="682" y1="170" x2="718" y2="170" />
      {/* Clock hands */}
      <line className="monument-line" x1="700" y1="170" x2="700" y2="156" />
      <line className="monument-line" x1="700" y1="170" x2="712" y2="170" />
      {/* Secondary band under the clock */}
      <line className="monument-line" x1="660" y1="210" x2="740" y2="210" />
      {/* Pointed spire */}
      <polygon className="monument-line" points="660,120 700,60 740,120" />
      {/* Finial */}
      <line className="monument-line" x1="700" y1="60" x2="700" y2="40" />
    </svg>
  )
}
