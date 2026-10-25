'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useTheme } from './ThemeProvider'

const links = [
  { href: '/', label: 'Home' },
  { href: '/languages', label: 'Languages' },
  { href: '/articles', label: 'Editorial' },
  { href: '/members', label: 'Community' },
  { href: '/events', label: 'Events' },
]

const SECTION_TO_HREF: Record<string, string> = {
  hero: '/',
  about: '/',
  languages: '/languages',
  editorial: '/articles',
  events: '/events',
  community: '/members',
}

const SECTION_IDS = Object.keys(SECTION_TO_HREF)

export default function Nav() {
  const pathname = usePathname()
  const { theme, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0)

      if (pathname === '/') {
        let active: string | null = null
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top <= 200 && rect.bottom > 72) active = id
        }
        setActiveSection(active)
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => {
    if (pathname === '/') {
      const activeHref = activeSection ? (SECTION_TO_HREF[activeSection] || '/') : '/'
      return activeHref === href
    }
    if (pathname === href) return true
    return href !== '/' && pathname.startsWith(href)
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? 'color-mix(in oklab, var(--t-bg) 92%, transparent)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? '0 1px 0 var(--t-border)' : 'none',
        }}
      >
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-primary/50"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />

        <nav className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 h-[72px] flex items-center justify-between" aria-label="Main navigation">
          <Link href="/" className="relative z-10 flex items-center shrink-0" style={{ gap: '1rem' }}>
            <span className="relative block w-9 h-9 shrink-0">
              <Image src="/flc-logo-removebg.png" alt="FLC logo" fill sizes="36px" className="object-contain" priority />
            </span>
            <span className="font-heading font-semibold text-base leading-none tracking-wide hidden sm:inline" style={{ color: 'var(--t-fg)' }}>FLC</span>
          </Link>

          <ul className="hidden md:flex items-center gap-1" role="list">
            {links.map(({ href, label }) => {
              const active = isActive(href)
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className="relative px-4 py-2 font-body text-[13px] transition-opacity hover:opacity-80"
                    style={{ color: 'var(--t-fg)', opacity: active ? 1 : 0.45 }}
                    aria-current={active ? 'page' : undefined}
                  >
                    {label}
                    {active && <span className="absolute -bottom-0.5 left-4 right-4 h-px bg-primary transition-all" />}
                  </Link>
                </li>
              )
            })}
          </ul>

          <button
            onClick={toggle}
            className="w-8 h-8 rounded-full border border-current/20 flex items-center justify-center text-[var(--t-fg)] opacity-40 hover:opacity-100 transition-opacity"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
            )}
          </button>

          <button
            className="md:hidden flex flex-col justify-center gap-[5px] p-2 -mr-2"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`block w-5 h-[1.5px] transition-all duration-300 origin-center ${open ? 'translate-y-[6.5px] rotate-45' : ''}`} style={{ background: 'var(--t-fg)' }} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 ${open ? 'opacity-0' : ''}`} style={{ background: 'var(--t-fg)' }} />
            <span className={`block w-5 h-[1.5px] transition-all duration-300 origin-center ${open ? '-translate-y-[6.5px] -rotate-45' : ''}`} style={{ background: 'var(--t-fg)' }} />
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden flex flex-col justify-center px-8 transition-all duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ background: 'var(--t-bg)' }}
        aria-hidden={!open}
      >
        <ul className="space-y-1">
          {links.map(({ href, label }, i) => {
            const active = isActive(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block py-4 font-heading text-3xl font-bold transition-all duration-300 hover:opacity-100"
                  style={{
                    color: active ? 'var(--color-primary)' : 'var(--t-fg)',
                    transform: open ? 'translateY(0)' : 'translateY(16px)',
                    opacity: open ? (active ? 1 : 0.5) : 0,
                    transitionDelay: open ? `${i * 60}ms` : '0ms',
                  }}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
