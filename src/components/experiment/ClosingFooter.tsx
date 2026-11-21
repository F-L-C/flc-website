'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV = [
  { label: 'Languages', href: '/languages' },
  { label: 'Editorial', href: '/editorial' },
  { label: 'Community', href: '/community' },
  { label: 'Events', href: '/events' },
]

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/foreignlanguageclubmitaoe',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/foreign-language-club',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'Discord',
    href: 'https://discord.gg/sMMm9nm6',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.182 0-2.157-1.086-2.157-2.42 0-1.332.956-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.956 2.42-2.157 2.42zm7.975 0c-1.183 0-2.157-1.086-2.157-2.42 0-1.332.955-2.418 2.157-2.418 1.21 0 2.176 1.095 2.157 2.418 0 1.334-.946 2.42-2.157 2.42z" />
      </svg>
    ),
  },
]

const EMAIL = 'foreignlanguageclub@mitaoe.ac.in'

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
    <footer style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <AnimatedLine />

        {/* Main row — brand, nav, socials */}
        <div className="pt-10 pb-6 grid gap-8 md:gap-10 md:grid-cols-[auto_1fr_auto] md:items-start">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="FLC home">
            <span className="relative block w-10 h-10 shrink-0">
              <Image src="/flc-logo-removebg.png" alt="" fill sizes="40px" className="object-contain" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-heading text-base font-bold" style={{ color: 'var(--t-fg)' }}>
                Foreign Language Club
              </span>
              <span className="font-body text-[10px] uppercase tracking-[0.3em] mt-0.5" style={{ color: 'var(--t-muted-fg)' }}>
                MITAOE &middot; Alandi
              </span>
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:pt-2" aria-label="Footer navigation">
            {NAV.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-[13px] transition-opacity hover:opacity-100"
                style={{ color: 'var(--t-muted-fg)', opacity: 0.75 }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials + email */}
          <div className="flex flex-col items-start md:items-end gap-3">
            <div className="flex gap-2">
              {SOCIALS.map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`FLC on ${s.label}`}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    border: '1px solid color-mix(in oklab, var(--color-primary) 40%, transparent)',
                    color: 'var(--color-primary)',
                    background: 'color-mix(in oklab, var(--color-primary) 6%, transparent)',
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2 font-body text-xs transition-opacity hover:opacity-100"
              style={{ color: 'var(--t-muted-fg)', opacity: 0.75 }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-primary)' }}>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="group-hover:underline underline-offset-4" style={{ textDecorationColor: 'var(--color-primary)' }}>
                {EMAIL}
              </span>
            </a>
          </div>
        </div>

        {/* Thin divider */}
        <div className="h-px w-full" style={{ background: 'color-mix(in oklab, var(--t-fg) 10%, transparent)' }} />

        {/* Copyright bar */}
        <div className="py-4 flex items-center justify-between gap-4 text-xs font-body" style={{ color: 'var(--t-muted-fg)', opacity: 0.55 }}>
          <span>&copy; {new Date().getFullYear()} Foreign Language Club, MITAOE</span>
          <span className="hidden sm:inline italic">To foster a lifelong passion for language learning.</span>
        </div>
      </div>
    </footer>
  )
}
