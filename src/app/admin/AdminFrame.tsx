'use client'

import { usePathname } from 'next/navigation'
import { AuthProvider, useAuth } from '@/lib/admin/auth-context'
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

function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth()
  const pathname = usePathname()
  const onLogin = pathname === '/admin/login'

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
