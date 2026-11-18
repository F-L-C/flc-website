'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { AuthProvider, useAuth } from '@/lib/admin/auth-context'
import { canAccessSection, type Section } from '@/lib/admin/roles'
import Sidebar from '@/components/admin/Sidebar'
import TopBar from '@/components/admin/TopBar'

export default function AdminFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-root min-h-screen">
      <AuthProvider>
        <AdminShell>{children}</AdminShell>
      </AuthProvider>
    </div>
  )
}

// Map a URL prefix to the section it belongs to.
function sectionFor(pathname: string): Section | null {
  if (pathname.startsWith('/admin/editorial')) return 'editorial'
  if (pathname.startsWith('/admin/events')) return 'events'
  if (pathname.startsWith('/admin/community')) return 'community'
  if (pathname.startsWith('/admin/languages')) return 'languages'
  if (pathname.startsWith('/admin/users')) return 'admin'
  return null
}

function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const pathname = usePathname()
  const router = useRouter()
  const onLogin = pathname === '/admin/login'
  const onForbidden = pathname === '/admin/forbidden'

  // Client-side RBAC guard: if a user types a URL for a section they can't access,
  // bounce them to the 403 screen. Server-side enforcement still has final say
  // once the real API is wired — this is UX so they don't hit confusing errors.
  useEffect(() => {
    if (loading || !user || onLogin || onForbidden) return
    const section = sectionFor(pathname)
    if (section && !canAccessSection(user.role, section)) {
      router.replace(`/admin/forbidden?from=${encodeURIComponent(pathname)}`)
    }
  }, [loading, user, pathname, onLogin, onForbidden, router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm" style={{ color: 'var(--ad-fg-muted)' }}>
        Loading…
      </div>
    )
  }

  if (onLogin) {
    return <div className="min-h-screen">{children}</div>
  }

  if (!user) return null

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar />
        <main className="flex-1 px-8 py-8 max-w-6xl w-full">{children}</main>
      </div>
    </div>
  )
}
