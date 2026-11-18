'use client'

// Session state for the admin dashboard. Holds the current AdminUser,
// handles login/logout, redirects to /admin/login when unauthenticated,
// and routes 403 API responses to the /admin/forbidden screen.

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { api, setToken } from './api'
import type { AdminUser } from './types'

interface AuthState {
  user: AdminUser | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthCtx = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    let cancelled = false
    api
      .me()
      .then(({ user }) => {
        if (!cancelled) setUser(user)
      })
      .catch(() => {
        if (!cancelled) setUser(null)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Redirect to login once we know the user isn't authenticated.
  useEffect(() => {
    if (loading) return
    const onLogin = pathname === '/admin/login'
    if (!user && !onLogin) router.replace('/admin/login')
    if (user && onLogin) router.replace('/admin')
  }, [user, loading, pathname, router])

  // Global 403 handler: if any API call rejects with status 403, bounce to the
  // forbidden screen instead of leaving the user staring at an error toast.
  useEffect(() => {
    function onUnhandled(ev: PromiseRejectionEvent) {
      const err = ev.reason as { status?: number } | undefined
      if (err?.status === 403 && pathname !== '/admin/forbidden') {
        router.replace(`/admin/forbidden?from=${encodeURIComponent(pathname)}`)
      }
    }
    window.addEventListener('unhandledrejection', onUnhandled)
    return () => window.removeEventListener('unhandledrejection', onUnhandled)
  }, [pathname, router])

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await api.login(email, password)
      setToken(res.token)
      setUser(res.user)
      router.replace('/admin')
    },
    [router],
  )

  const logout = useCallback(async () => {
    try {
      await api.logout()
    } catch {
      /* ignore network errors — clear local state anyway */
    }
    setToken(null)
    setUser(null)
    router.replace('/admin/login')
  }, [router])

  return (
    <AuthCtx.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthCtx.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
