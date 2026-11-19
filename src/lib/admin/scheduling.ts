// Shared scheduling logic for publishable content types (Article / Newsletter /
// Event / Recommendation). Admin picks a date and a status; this normalises
// the two so the backend's @Scheduled job has unambiguous signals to work on.

import type { PublishStatus } from './schemas'

/**
 * Reconciles `status` with `publishedAt`.
 *
 * - Future date + status DRAFT/PUBLISHED → promoted to SCHEDULED
 * - Past/now date + status SCHEDULED → demoted to PUBLISHED
 * - ARCHIVED is never touched (admin's explicit choice overrides both)
 * - DRAFT with a past date stays DRAFT (admin hasn't clicked publish yet)
 */
export function reconcileStatus(
  status: PublishStatus | undefined,
  publishedAt: string | undefined,
): PublishStatus {
  const current: PublishStatus = status ?? 'DRAFT'
  if (current === 'ARCHIVED') return 'ARCHIVED'

  const pub = publishedAt ? new Date(publishedAt) : null
  const isFuture = !!pub && pub.getTime() > Date.now()

  if (isFuture) {
    if (current === 'PUBLISHED' || current === 'DRAFT') return 'SCHEDULED'
    return current
  }

  // Date is now or in the past.
  if (current === 'SCHEDULED') return 'PUBLISHED'
  return current
}

export const STATUS_OPTIONS = [
  { value: 'DRAFT' as const, label: 'Draft' },
  { value: 'SCHEDULED' as const, label: 'Scheduled' },
  { value: 'PUBLISHED' as const, label: 'Published' },
  { value: 'ARCHIVED' as const, label: 'Archived' },
]

export function statusBadgeStyle(status: PublishStatus): React.CSSProperties {
  switch (status) {
    case 'PUBLISHED':
      return { background: 'var(--ad-success-bg)', color: 'var(--ad-success-fg)' }
    case 'SCHEDULED':
      return { background: 'var(--ad-warn-bg)', color: 'var(--ad-warn-fg)' }
    case 'ARCHIVED':
      return { background: 'rgba(13,41,42,0.08)', color: 'var(--ad-fg-muted)' }
    case 'DRAFT':
    default:
      return { background: 'rgba(13,41,42,0.04)', color: 'var(--ad-fg-muted)' }
  }
}
