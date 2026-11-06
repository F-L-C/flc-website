import type { ReactNode } from 'react'

export default function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: string
  htmlFor?: string
  required?: boolean
  hint?: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="mb-5">
      <label
        htmlFor={htmlFor}
        className="block text-[13px] font-medium mb-1.5"
        style={{ color: 'var(--ad-fg)' }}
      >
        {label}
        {required && <span className="ml-0.5" style={{ color: 'var(--ad-danger)' }}>*</span>}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs mt-1" style={{ color: 'var(--ad-fg-muted)' }}>
          {hint}
        </p>
      )}
      {error && (
        <p className="text-xs mt-1" style={{ color: 'var(--ad-danger)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
