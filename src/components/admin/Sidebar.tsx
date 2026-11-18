'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { visibleSections } from '@/lib/admin/roles'
import { useAuth } from '@/lib/admin/auth-context'

interface NavItem {
  href: string
  label: string
}

interface NavGroup {
  section: 'editorial' | 'events' | 'community' | 'languages' | 'admin'
  label: string
  items: NavItem[]
}

const GROUPS: NavGroup[] = [
  {
    section: 'editorial',
    label: 'Editorial',
    items: [
      { href: '/admin/editorial/articles', label: 'Articles' },
      { href: '/admin/editorial/newsletters', label: 'Newsletters' },
      { href: '/admin/editorial/recommendations', label: 'Recommendations' },
    ],
  },
  {
    section: 'events',
    label: 'Events',
    items: [{ href: '/admin/events', label: 'All events' }],
  },
  {
    section: 'community',
    label: 'Community',
    items: [
      { href: '/admin/community/members', label: 'Members' },
      { href: '/admin/community/patrons', label: 'Patrons' },
      { href: '/admin/community/milestones', label: 'Milestones' },
    ],
  },
  {
    section: 'languages',
    label: 'Languages',
    items: [
      { href: '/admin/languages/words', label: 'Untranslatable words' },
      { href: '/admin/languages/resources', label: 'Resources' },
      { href: '/admin/languages/recommendations', label: 'Recommendations' },
    ],
  },
  {
    section: 'admin',
    label: 'Admin',
    items: [{ href: '/admin/users', label: 'Users' }],
  },
]

export default function Sidebar() {
  const { user } = useAuth()
  const pathname = usePathname()
  if (!user) return null
  const allowed = visibleSections(user.role)
  const groups = GROUPS.filter(g => allowed.includes(g.section))

  return (
    <aside
      className="w-60 shrink-0 h-screen sticky top-0 flex flex-col"
      style={{
        background: 'var(--ad-sidebar-bg)',
        borderRight: '1px solid var(--ad-sidebar-border)',
      }}
    >
      <Link
        href="/admin"
        className="px-5 py-5 flex items-center gap-3"
        style={{ borderBottom: '1px solid var(--ad-sidebar-border)' }}
      >
        <span className="relative block w-8 h-8 shrink-0">
          <Image
            src="/flc-logo-removebg.png"
            alt="FLC logo"
            fill
            sizes="32px"
            className="object-contain"
            priority
          />
        </span>
        <span
          className="font-heading text-base leading-none"
          style={{ color: 'var(--ad-sidebar-fg-strong)', letterSpacing: '0.02em' }}
        >
          FLC Admin
        </span>
      </Link>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <SidebarLink
          href="/admin"
          label="Dashboard"
          active={pathname === '/admin'}
          emphasised
        />
        {(allowed.includes('editorial') || allowed.includes('events')) && (
          <SidebarLink
            href="/admin/scheduled"
            label="Scheduled queue"
            active={pathname === '/admin/scheduled'}
            emphasised
          />
        )}

        {groups.map(group => (
          <div key={group.section} className="mt-6">
            <p
              className="px-3 text-[10px] font-semibold uppercase tracking-[0.18em] mb-1.5"
              style={{ color: 'var(--ad-sidebar-fg)', opacity: 0.65 }}
            >
              {group.label}
            </p>
            <ul>
              {group.items.map(item => (
                <li key={item.href}>
                  <SidebarLink
                    href={item.href}
                    label={item.label}
                    active={pathname.startsWith(item.href)}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div
        className="px-5 py-4 text-[10px] uppercase tracking-[0.18em]"
        style={{ borderTop: '1px solid var(--ad-sidebar-border)', color: 'var(--ad-sidebar-fg)', opacity: 0.55 }}
      >
        Foreign Language Club · MITAOE
      </div>
    </aside>
  )
}

function SidebarLink({
  href,
  label,
  active,
  emphasised,
}: {
  href: string
  label: string
  active: boolean
  emphasised?: boolean
}) {
  const strong = 'var(--ad-sidebar-fg-strong)'
  const normal = 'var(--ad-sidebar-fg)'
  return (
    <Link
      href={href}
      className="block px-3 py-1.5 rounded-md text-sm transition-colors"
      style={{
        color: active ? strong : normal,
        background: active ? 'rgba(245,243,237,0.08)' : 'transparent',
        fontWeight: active || emphasised ? 500 : 400,
      }}
    >
      {label}
    </Link>
  )
}
