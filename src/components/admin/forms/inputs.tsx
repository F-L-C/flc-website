'use client'

import type { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from 'react'

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`admin-input ${props.className ?? ''}`} />
}

export function TextArea(
  props: TextareaHTMLAttributes<HTMLTextAreaElement> & { rows?: number },
) {
  return (
    <textarea
      rows={props.rows ?? 4}
      {...props}
      className={`admin-input resize-vertical ${props.className ?? ''}`}
      style={{ lineHeight: 1.55, ...props.style }}
    />
  )
}

export function SelectField({
  options,
  ...rest
}: SelectHTMLAttributes<HTMLSelectElement> & {
  options: Array<{ value: string; label: string }>
}) {
  return (
    <select {...rest} className={`admin-input ${rest.className ?? ''}`}>
      {options.map(o => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  )
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (next: boolean) => void
  label?: string
}) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <span
        className="relative inline-block w-9 h-5 rounded-full transition-colors"
        style={{ background: checked ? 'var(--ad-accent)' : 'rgba(13,41,42,0.18)' }}
      >
        <span
          className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform"
          style={{ transform: checked ? 'translateX(16px)' : 'translateX(0)' }}
        />
      </span>
      <input
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
      />
      {label && <span className="text-sm" style={{ color: 'var(--ad-fg)' }}>{label}</span>}
    </label>
  )
}
