// Role → permission matrix. Must mirror backend-handoff.md §9.2.
// Keep in sync with the backend's server-side authorization check.

import type { Role } from './types'

export type Section = 'editorial' | 'events' | 'community' | 'languages' | 'admin'

export const SECTION_LABELS: Record<Section, string> = {
  editorial: 'Editorial',
  events: 'Events',
  community: 'Community',
  languages: 'Languages',
  admin: 'Admin',
}

export function canAccessSection(role: Role, section: Section): boolean {
  if (role === 'admin') return true
  return role === section
}

// Which sections a given role can see in the sidebar.
export function visibleSections(role: Role): Section[] {
  if (role === 'admin') {
    return ['editorial', 'events', 'community', 'languages', 'admin']
  }
  return [role as Section]
}

// Friendly label for a role (used in the user menu).
export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Super admin',
  editorial: 'Editorial editor',
  events: 'Events manager',
  community: 'Community manager',
  languages: 'Languages editor',
}
