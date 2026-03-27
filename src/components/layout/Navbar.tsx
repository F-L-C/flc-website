'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/languages', label: 'Languages' },
  { href: '/articles', label: 'Articles' },
  { href: '/members', label: 'Members' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/events', label: 'Events' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#f0f7f8]">
        <nav
          className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/flc-logo-removebg.png"
              alt="Foreign Language Club logo"
              width={40}
              height={40}
              priority
            />
            <span className="font-heading font-semibold text-[#0f1f21] text-lg">
              FLC
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`relative px-3 py-2 text-sm font-body transition-colors hover:text-[#145a62] group ${
                      isActive ? 'text-[#145a62]' : 'text-[#0f1f21]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#145a62] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                </li>
              )
            })}
          </ul>

          {/* Hamburger — mobile only */}
          <button
            className="md:hidden flex flex-col justify-center gap-1.5 p-2 -mr-2"
            onClick={() => setOpen(o => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span
              className="block w-6 h-0.5 bg-[#0f1f21] transition-all duration-300 ease-in-out origin-center"
              style={{ transform: open ? 'translateY(8px) rotate(45deg)' : 'none' }}
            />
            <span
              className="block w-6 h-0.5 bg-[#0f1f21] transition-all duration-300 ease-in-out"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="block w-6 h-0.5 bg-[#0f1f21] transition-all duration-300 ease-in-out origin-center"
              style={{ transform: open ? 'translateY(-8px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </nav>
      </header>

      {/* Full-screen mobile overlay — fixed, sits below sticky header, above page content */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 top-16 z-40 md:hidden bg-white/95 backdrop-blur-md flex flex-col px-6 pt-6 pb-10 pointer-events-none`}
        style={{
          opacity: open ? 1 : 0,
          transform: open ? 'translateY(0)' : 'translateY(-6px)',
          transition: 'opacity 300ms ease-in-out, transform 300ms ease-in-out',
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        <ul className="flex flex-col flex-1" role="list">
          {navLinks.map(({ href, label }, i) => {
            const isActive = pathname === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center py-4 text-base font-body border-b border-[#f0f7f8] last:border-0 ${
                    isActive ? 'text-[#145a62]' : 'text-[#0f1f21] hover:text-[#145a62]'
                  }`}
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(6px)',
                    transition: 'opacity 250ms ease-out, transform 250ms ease-out',
                    transitionDelay: open ? `${i * 35}ms` : '0ms',
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {label}
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#145a62]" />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}
