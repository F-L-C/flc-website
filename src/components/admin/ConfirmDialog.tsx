'use client'

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  destructive = true,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  destructive?: boolean
  onConfirm: () => void
  onCancel: () => void
}) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(13,41,42,0.45)' }}>
      <div
        className="max-w-md w-full p-6"
        style={{
          background: '#fff',
          border: '1px solid var(--ad-border)',
          borderRadius: '8px',
          boxShadow: '0 32px 64px rgba(13,41,42,0.25)',
        }}
      >
        <h2 className="font-heading text-xl" style={{ color: 'var(--ad-fg)' }}>
          {title}
        </h2>
        <p className="text-sm mt-2" style={{ color: 'var(--ad-fg-muted)' }}>
          {message}
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button onClick={onCancel} className="admin-btn admin-btn-secondary">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="admin-btn"
            style={{
              background: destructive ? 'var(--ad-danger)' : 'var(--ad-accent)',
              color: 'var(--ad-accent-fg)',
              border: `1px solid ${destructive ? 'var(--ad-danger)' : 'var(--ad-accent)'}`,
            }}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
