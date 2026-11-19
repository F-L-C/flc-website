'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/lib/admin/auth-context'
import { ROLE_LABELS } from '@/lib/admin/roles'

export default function TopBar() {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  if (!user) return null

  return (
    <header
      className="h-14 px-6 flex items-center justify-end gap-4 relative"
      style={{
        background: 'var(--ad-bg)',
        borderBottom: '1px solid var(--ad-border)',
      }}
    >
      <div className="relative">
        <button
          onClick={() => setOpen(o => !o)}
          className="flex items-center gap-3 text-sm px-3 py-1.5 rounded-md transition-colors"
          style={{ color: 'var(--ad-fg)' }}
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(13,41,42,0.04)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold"
            style={{ background: 'var(--ad-accent)', color: 'var(--ad-accent-fg)' }}
          >
            {(user.name || user.email)[0].toUpperCase()}
          </span>
          <span className="text-left">
            <span className="block leading-tight" style={{ color: 'var(--ad-fg)', fontWeight: 500 }}>
              {user.name || user.email.split('@')[0]}
            </span>
            <span className="block text-[11px] leading-tight" style={{ color: 'var(--ad-fg-muted)' }}>
              {ROLE_LABELS[user.role]}
            </span>
          </span>
          <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ color: 'var(--ad-fg-muted)' }}>
            <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>

        {open && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <div
              className="absolute right-0 top-full mt-1 w-56 z-20 py-1 text-sm"
              style={{
                background: '#fff',
                border: '1px solid var(--ad-border)',
                borderRadius: '6px',
                boxShadow: '0 12px 32px rgba(13,41,42,0.12)',
              }}
            >
              <div className="px-3 py-2" style={{ borderBottom: '1px solid var(--ad-border-soft)' }}>
                <p className="truncate" style={{ color: 'var(--ad-fg)', fontWeight: 500 }}>
                  {user.email}
                </p>
              </div>
              <Link
                href="/admin/account"
                onClick={() => setOpen(false)}
                className="block w-full text-left px-3 py-2"
                style={{ color: 'var(--ad-fg)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(13,41,42,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                My account
              </Link>
              <button
                onClick={logout}
                className="w-full text-left px-3 py-2"
                style={{ color: 'var(--ad-fg)', borderTop: '1px solid var(--ad-border-soft)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(13,41,42,0.04)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                Sign out
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  )
}
