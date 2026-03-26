'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/languages', label: 'Languages' },
  { href: '/articles', label: 'Articles' },
  { href: '/members', label: 'Members' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/events', label: 'Events' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-[#f0f7f8]">
      <nav
        className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/flc-logo-removebg.png"
            alt="Foreign Language Club logo"
            width={40}
            height={40}
            priority
          />
          <span className="font-heading font-semibold text-[#0f1f21] text-lg hidden sm:block">
            FLC
          </span>
        </Link>

        <ul className="flex items-center gap-1" role="list">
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
      </nav>
    </header>
  )
}
