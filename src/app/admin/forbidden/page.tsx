'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { useAuth } from '@/lib/admin/auth-context'
import { ROLE_LABELS } from '@/lib/admin/roles'

function ForbiddenContent() {
  const { user } = useAuth()
  const params = useSearchParams()
  const from = params.get('from')

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <p
          className="text-[11px] uppercase tracking-[0.22em] mb-3"
          style={{ color: 'var(--ad-fg-muted)' }}
        >
          Access denied · 403
        </p>
        <h1 className="font-heading mb-3" style={{ fontSize: '2rem', color: 'var(--ad-fg)' }}>
          You don’t have access to this section.
        </h1>
        <p className="font-body text-sm mb-6" style={{ color: 'var(--ad-fg-muted)' }}>
          {user ? (
            <>
              You’re signed in as <strong>{user.email}</strong> ({ROLE_LABELS[user.role]}).
              This area is reserved for a different role. If you believe this is a
              mistake, ask the super admin to check your permissions.
            </>
          ) : (
            'You need to sign in to view this area.'
          )}
        </p>
        {from && (
          <p
            className="font-mono text-[10px] uppercase tracking-[0.22em] mb-6"
            style={{ color: 'var(--ad-fg-subtle)' }}
          >
            Attempted path: {from}
          </p>
        )}
        <div className="flex items-center justify-center gap-2">
          <Link href="/admin" className="admin-btn admin-btn-primary">
            Back to dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function ForbiddenPage() {
  return (
    <Suspense fallback={null}>
      <ForbiddenContent />
    </Suspense>
  )
}
