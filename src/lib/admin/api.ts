// Thin fetch client for the admin dashboard. All writes go through this.
// Auth: the login endpoint sets an httpOnly cookie server-side; we also keep the
// token in memory so Bearer auth works for uploads / cross-origin cases.

import type {
  ApiError,
  AdminUser,
  AdminStats,
  LoginResponse,
  UploadResponse,
} from './types'

const BASE = process.env.NEXT_PUBLIC_API_URL ?? ''

// Dev preview mode: when there's no backend URL configured, the api module
// intercepts auth calls and returns a mock super-admin so the dashboard is
// browseable locally. Content endpoints still 404 — that's expected.
const MOCK_MODE = !BASE
const MOCK_EMAIL = 'admin@flc.local'
const MOCK_PASSWORD = 'admin1234'
const MOCK_USER = {
  id: 'preview',
  email: MOCK_EMAIL,
  name: 'Preview Admin',
  role: 'admin' as const,
  createdAt: new Date().toISOString(),
  lastLoginAt: new Date().toISOString(),
}
const MOCK_TOKEN = 'preview-token'

let inMemoryToken: string | null = null

export function setToken(token: string | null) {
  inMemoryToken = token
  if (typeof window !== 'undefined') {
    if (token) sessionStorage.setItem('flc_admin_token', token)
    else sessionStorage.removeItem('flc_admin_token')
  }
}

export function getToken(): string | null {
  if (inMemoryToken) return inMemoryToken
  if (typeof window !== 'undefined') {
    const t = sessionStorage.getItem('flc_admin_token')
    if (t) inMemoryToken = t
    return t
  }
  return null
}

interface Options {
  method?: string
  headers?: Record<string, string>
  body?: unknown
}

async function request<T>(path: string, init: Options = {}): Promise<T> {
  const url = `${BASE}${path}`
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(init.headers ?? {}),
  }

  let body: BodyInit | undefined
  if (init.body !== undefined) {
    if (init.body instanceof FormData) {
      body = init.body
    } else {
      headers['Content-Type'] = 'application/json'
      body = JSON.stringify(init.body)
    }
  }

  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  const res = await fetch(url, {
    method: init.method,
    headers,
    body,
    credentials: 'include',
  })

  if (res.status === 204) return undefined as T

  const data = await res.json().catch(() => ({}))

  if (!res.ok) {
    const msg = (data as ApiError).error || res.statusText || 'Request failed'
    const err = new Error(msg) as Error & { status?: number }
    err.status = res.status
    throw err
  }

  return data as T
}

export const api = {
  // Auth
  login: async (email: string, password: string): Promise<LoginResponse> => {
    if (MOCK_MODE) {
      if (email !== MOCK_EMAIL || password !== MOCK_PASSWORD) {
        throw new Error('Invalid email or password')
      }
      return { token: MOCK_TOKEN, user: MOCK_USER }
    }
    return request<LoginResponse>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
  },

  logout: async (): Promise<void> => {
    if (MOCK_MODE) return
    return request<void>('/api/auth/logout', { method: 'POST' })
  },

  me: async (): Promise<{ user: AdminUser }> => {
    if (MOCK_MODE) {
      // Only "authenticate" if a mock token has already been issued.
      if (getToken() === MOCK_TOKEN) return { user: MOCK_USER }
      const err = new Error('Not authenticated') as Error & { status?: number }
      err.status = 401
      throw err
    }
    return request<{ user: AdminUser }>('/api/auth/me')
  },

  changePassword: (currentPassword: string, newPassword: string) =>
    request<void>('/api/auth/change-password', {
      method: 'POST',
      body: { currentPassword, newPassword },
    }),

  // Stats
  stats: () => request<AdminStats>('/api/admin/stats'),

  // Generic CRUD against any resource path. Lists always pass all=true so
  // admin sees drafts + published; public GETs on the same endpoints don't.
  list: <T>(resource: string, query?: Record<string, string | number | boolean>) => {
    const params = new URLSearchParams()
    params.set('all', 'true')
    if (query) {
      for (const [k, v] of Object.entries(query)) params.set(k, String(v))
    }
    return request<T[] | { items: T[]; total: number }>(
      `/api/${resource}?${params.toString()}`,
    )
  },

  get: <T>(resource: string, id: string) =>
    request<T>(`/api/${resource}/${id}`),

  create: <T>(resource: string, body: Partial<T>) =>
    request<T>(`/api/${resource}`, { method: 'POST', body }),

  update: <T>(resource: string, id: string, body: Partial<T>) =>
    request<T>(`/api/${resource}/${id}`, { method: 'PUT', body }),

  remove: (resource: string, id: string) =>
    request<void>(`/api/${resource}/${id}`, { method: 'DELETE' }),

  // Uploads
  upload: async (file: File, purpose?: string): Promise<UploadResponse> => {
    const fd = new FormData()
    fd.append('file', file)
    if (purpose) fd.append('purpose', purpose)
    return request<UploadResponse>('/api/uploads', { method: 'POST', body: fd })
  },

  // Admin user management (super-admin only)
  users: {
    list: () => request<AdminUser[]>('/api/admin/users'),
    create: (body: Partial<AdminUser> & { password: string }) =>
      request<AdminUser>('/api/admin/users', { method: 'POST', body }),
    update: (id: string, body: Partial<AdminUser> & { password?: string }) =>
      request<AdminUser>(`/api/admin/users/${id}`, { method: 'PUT', body }),
    remove: (id: string) =>
      request<void>(`/api/admin/users/${id}`, { method: 'DELETE' }),
  },
}
