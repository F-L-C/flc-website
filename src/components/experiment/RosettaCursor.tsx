'use client'

import { useEffect, useRef } from 'react'

export default function RosettaCursor() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine || 'ontouchstart' in window) return

    const root = document.documentElement
    root.classList.add('rosetta-active')

    const dot = dotRef.current!
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2
    let rx = tx, ry = ty
    let hovering = false

    const INTERACTIVE = 'a,button,[role="button"],input,textarea,select,label,[data-cursor-interactive]'

    const onMove = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY
      const over = (e.target as Element)?.closest?.(INTERACTIVE)
      hovering = !!over
    }

    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    const loop = () => {
      raf = requestAnimationFrame(loop)
      rx += (tx - rx) * 0.35
      ry += (ty - ry) * 0.35
      dot.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${hovering ? 1.9 : 1})`
      dot.style.setProperty('--ink', hovering ? '1' : '0')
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
      <div ref={dotRef} className="rosetta-cursor">
        <span className="rosetta-dot" />
      </div>
    </div>
  )
}
