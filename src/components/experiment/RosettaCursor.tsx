'use client'

import { useEffect, useRef } from 'react'

const WELCOME = 'Bienvenido · Bienvenue · ようこそ · Willkommen · Benvenuto · '

export default function RosettaCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || 'ontouchstart' in window) return

    const root = document.documentElement
    root.classList.add('rosetta-active')

    const dot = dotRef.current!
    const ring = ringRef.current!

    // Pointer / render state
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2
    let rx = tx, ry = ty
    let rot = 0
    let hovering = false

    const INTERACTIVE = 'a,button,[role="button"],input,textarea,select,label,[data-cursor-interactive]'

    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      const over = (e.target as Element)?.closest?.(INTERACTIVE)
      hovering = !!over
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let prev = performance.now()

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const dt = Math.min((now - prev) / 1000, 0.05)
      prev = now

      // Cursor follow (slight easing)
      rx += (tx - rx) * 0.35
      ry += (ty - ry) * 0.35
      dot.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${hovering ? 1.9 : 1})`
      dot.style.setProperty('--ink', hovering ? '1' : '0')

      // Ring spins unless hovering an interactive element
      if (!reduced && !hovering) rot = (rot + dt * 22) % 360
      ring.style.transform = `rotate(${rot}deg)`
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      root.classList.remove('rosetta-active')
    }
  }, [])

  return (
    <div aria-hidden="true">
      {/* Rosetta cursor */}
      <div ref={dotRef} className="rosetta-cursor">
        <span className="rosetta-dot" />
        <svg ref={ringRef} className="rosetta-ring" viewBox="0 0 100 100" width="92" height="92">
          <defs>
            <path id="rosetta-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text className="rosetta-text">
            <textPath href="#rosetta-circle" startOffset="0">{WELCOME + WELCOME}</textPath>
          </text>
        </svg>
      </div>
    </div>
  )
}
