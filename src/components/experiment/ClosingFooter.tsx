'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const NAV = [
  { label: 'Languages', href: '/languages' },
  { label: 'Editorial', href: '/articles' },
  { label: 'Events', href: '/events' },
  { label: 'About', href: '/about' },
  { label: 'Quiz', href: '/quiz' },
]

function AnimatedLine() {
  const ref = useRef<SVGPathElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const length = el.getTotalLength()
    el.style.strokeDasharray = `${length}`
    el.style.strokeDashoffset = `${length}`
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        el.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(0.77, 0, 0.175, 1)'
        el.style.strokeDashoffset = '0'
        obs.unobserve(el)
      }
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <svg className="w-full h-4 overflow-visible" viewBox="0 0 1200 12" preserveAspectRatio="none" aria-hidden="true">
      <path ref={ref} d="M0,6 C300,0 600,12 900,6 L1200,6" fill="none" stroke="var(--color-primary)" strokeWidth="1" opacity="0.3" />
    </svg>
  )
}

export default function ClosingFooter() {
  return (
    <footer style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <AnimatedLine />
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-heading text-base font-bold" style={{ color: 'var(--t-fg)' }}>
            FLC <span className="font-body text-xs font-normal ml-1" style={{ color: 'var(--t-muted-fg)' }}>— Foreign Language Club, MITAOE</span>
          </span>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Footer navigation">
            {NAV.map(link => (
              <Link key={link.href} href={link.href} className="font-body text-[13px] transition-opacity hover:opacity-70" style={{ color: 'var(--t-muted-fg)' }}>
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="font-body text-xs whitespace-nowrap" style={{ color: 'var(--t-muted-fg)', opacity: 0.4 }}>
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
