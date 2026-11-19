// Admin dashboard types. Mirrors the backend-handoff.md §9 schemas.

export type Role = 'admin' | 'editorial' | 'events' | 'community' | 'languages'

export interface AdminUser {
  id: string
  email: string
  name?: string
  role: Role
  createdAt: string
  lastLoginAt?: string
}

export interface LoginResponse {
  token: string
  user: AdminUser
}

export interface ApiError {
  error: string
}

export interface UploadResponse {
  url: string
  filename: string
  size: number
}

export interface AdminStats {
  counts: {
    articles?: number
    newsletters?: number
    events?: { upcoming: number; past: number }
    members?: number
    patrons?: number
    milestones?: number
    untranslatableWords?: number
    languageResources?: number
    languageRecommendations?: number
  }
  recentEdits: Array<{
    id: string
    type: string
    title: string
    editedAt: string
    editedBy: string
  }>
}
