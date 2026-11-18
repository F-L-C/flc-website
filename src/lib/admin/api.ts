// Admin dashboard fetch client.
//
// Contract locked in Phase 0:
//   - Admin paths:    /api/admin/<resource>
//   - Public paths:   /api/public/<resource>   (not used by this client)
//   - Pagination:     ?pageNumber&pageSize (Spring defaults)
//   - List envelope:  Spring Page<T>; unwrapList() flattens .content to T[]
//   - Auth:           Authorization: Basic base64(email:password)
//   - Uploads:        pending decision — Cloudinary direct (ImageUpload.tsx) with
//                     api.upload() backend fallback kept wired but inactive
//
// Dev mock: when NEXT_PUBLIC_API_URL is empty, auth calls short-circuit with
//   admin@flc.local / admin1234 so the dashboard is browseable locally.

import type {
  ApiError,
  AdminUser,
  AdminStats,
  LoginResponse,
  UploadResponse,
} from './types'

const BASE = process.env.NEXT_PUBLIC_API_URL ?? ''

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
const MOCK_TOKEN =
  typeof btoa !== 'undefined'
    ? btoa(`${MOCK_EMAIL}:${MOCK_PASSWORD}`)
    : 'preview-token'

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

function basicToken(email: string, password: string): string {
  if (typeof btoa !== 'undefined') return btoa(`${email}:${password}`)
  return Buffer.from(`${email}:${password}`).toString('base64')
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
  if (token) headers.Authorization = `Basic ${token}`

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

// Spring Page<T> envelope; unwrapped transparently to T[] for every list call.
interface SpringPage<T> {
  content: T[]
  totalElements?: number
  totalPages?: number
  number?: number
  size?: number
}

function unwrapList<T>(
  data: T[] | SpringPage<T> | { items: T[] },
): T[] {
  if (Array.isArray(data)) return data
  if (data && 'content' in data && Array.isArray(data.content)) return data.content
  if (data && 'items' in data && Array.isArray(data.items)) return data.items
  return []
}

export const api = {
  // ── Auth ──────────────────────────────────────────────────────────────
  login: async (email: string, password: string): Promise<LoginResponse> => {
    if (MOCK_MODE) {
      if (email !== MOCK_EMAIL || password !== MOCK_PASSWORD) {
        throw new Error('Invalid email or password')
      }
      return { token: MOCK_TOKEN, user: MOCK_USER }
    }
    // Basic auth: the token IS base64(email:password). Set it BEFORE calling
    // the endpoint so the header is attached on the validation request.
    const token = basicToken(email, password)
    setToken(token)
    try {
      const res = await request<LoginResponse | { user: AdminUser }>(
        '/api/auth/login',
        { method: 'POST', body: { email, password } },
      )
      const user =
        (res as LoginResponse).user ?? (res as { user: AdminUser }).user
      return { token, user }
    } catch (e) {
      setToken(null)
      throw e
    }
  },

  logout: async (): Promise<void> => {
    if (MOCK_MODE) return
    try {
      await request<void>('/api/auth/logout', { method: 'POST' })
    } finally {
      setToken(null)
    }
  },

  me: async (): Promise<{ user: AdminUser }> => {
    if (MOCK_MODE) {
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

  // ── Stats ─────────────────────────────────────────────────────────────
  stats: () => request<AdminStats>('/api/admin/stats'),

  // ── Generic CRUD ──────────────────────────────────────────────────────
  // All admin endpoints live under /api/admin/<resource>.
  // List endpoints send Spring pagination params and we unwrap Page<T>.
  list: async <T>(
    resource: string,
    query?: Record<string, string | number | boolean>,
    opts: { pageNumber?: number; pageSize?: number } = {},
  ): Promise<T[]> => {
    const params = new URLSearchParams()
    params.set('pageNumber', String(opts.pageNumber ?? 0))
    params.set('pageSize', String(opts.pageSize ?? 100))
    if (query) {
      for (const [k, v] of Object.entries(query)) params.set(k, String(v))
    }
    const data = await request<T[] | SpringPage<T> | { items: T[] }>(
      `/api/admin/${resource}?${params.toString()}`,
    )
    return unwrapList<T>(data)
  },

  get: <T>(resource: string, id: string) =>
    request<T>(`/api/admin/${resource}/${id}`),

  create: <T>(resource: string, body: Partial<T>) =>
    request<T>(`/api/admin/${resource}`, { method: 'POST', body }),

  update: <T>(resource: string, id: string, body: Partial<T>) =>
    request<T>(`/api/admin/${resource}/${id}`, { method: 'PUT', body }),

  remove: (resource: string, id: string) =>
    request<void>(`/api/admin/${resource}/${id}`, { method: 'DELETE' }),

  // ── Uploads ───────────────────────────────────────────────────────────
  // Backend fallback. ImageUpload.tsx prefers Cloudinary direct upload when
  // NEXT_PUBLIC_CLOUDINARY_* env vars are set.
  upload: async (file: File, purpose?: string): Promise<UploadResponse> => {
    const fd = new FormData()
    fd.append('file', file)
    if (purpose) fd.append('purpose', purpose)
    return request<UploadResponse>('/api/admin/uploads', {
      method: 'POST',
      body: fd,
    })
  },

  // ── Admin user management (super-admin only) ──────────────────────────
  users: {
    list: async () => {
      const data = await request<
        AdminUser[] | SpringPage<AdminUser> | { items: AdminUser[] }
      >('/api/admin/users?pageNumber=0&pageSize=100')
      return unwrapList<AdminUser>(data)
    },
    create: (body: Partial<AdminUser> & { password: string }) =>
      request<AdminUser>('/api/admin/users', { method: 'POST', body }),
    update: (id: string, body: Partial<AdminUser> & { password?: string }) =>
      request<AdminUser>(`/api/admin/users/${id}`, { method: 'PUT', body }),
    remove: (id: string) =>
      request<void>(`/api/admin/users/${id}`, { method: 'DELETE' }),
  },
}
