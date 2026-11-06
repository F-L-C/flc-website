'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent, type ReactNode } from 'react'

export default function FormShell({
  onSubmit,
  onDelete,
  cancelHref,
  submitLabel = 'Save',
  children,
}: {
  onSubmit: () => Promise<void>
  onDelete?: () => Promise<void>
  cancelHref: string
  submitLabel?: string
  children: ReactNode
}) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr(null)
    try {
      await onSubmit()
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Save failed')
    } finally {
      setBusy(false)
    }
  }

  async function handleDelete() {
    if (!onDelete) return
    if (!confirm('Delete this record? This cannot be undone.')) return
    setBusy(true)
    setErr(null)
    try {
      await onDelete()
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Delete failed')
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="admin-surface p-6">{children}</div>
      {err && (
        <div
          className="mt-4 text-sm px-3 py-2 rounded-md"
          style={{
            background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)',
            color: 'var(--ad-danger)',
            border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)',
          }}
        >
          {err}
        </div>
      )}
      <div className="mt-6 flex items-center justify-between">
        <div>
          {onDelete && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              className="admin-btn admin-btn-danger"
            >
              Delete
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => router.push(cancelHref)}
            disabled={busy}
            className="admin-btn admin-btn-secondary"
          >
            Cancel
          </button>
          <button type="submit" disabled={busy} className="admin-btn admin-btn-primary">
            {busy ? 'Saving…' : submitLabel}
          </button>
        </div>
      </div>
    </form>
  )
}
