'use client'

import { useState, type KeyboardEvent } from 'react'

export default function TagsInput({
  value,
  onChange,
  placeholder = 'Type and press Enter',
}: {
  value: string[]
  onChange: (tags: string[]) => void
  placeholder?: string
}) {
  const [draft, setDraft] = useState('')

  function add() {
    const t = draft.trim()
    if (!t || value.includes(t)) {
      setDraft('')
      return
    }
    onChange([...value, t])
    setDraft('')
  }

  function onKey(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      add()
    } else if (e.key === 'Backspace' && draft === '' && value.length > 0) {
      onChange(value.slice(0, -1))
    }
  }

  return (
    <div
      className="flex flex-wrap gap-1.5 w-full px-2 py-1.5"
      style={{ background: '#fff', border: '1px solid var(--ad-border)', borderRadius: '6px' }}
    >
      {value.map(t => (
        <span
          key={t}
          className="inline-flex items-center gap-1 px-2 py-0.5 text-xs"
          style={{
            background: 'color-mix(in oklab, var(--ad-accent) 10%, #fff)',
            color: 'var(--ad-accent)',
            borderRadius: '4px',
          }}
        >
          {t}
          <button
            type="button"
            onClick={() => onChange(value.filter(x => x !== t))}
            style={{ color: 'var(--ad-accent)', opacity: 0.6 }}
            aria-label={`Remove ${t}`}
          >
            ×
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={e => setDraft(e.target.value)}
        onKeyDown={onKey}
        onBlur={add}
        placeholder={value.length === 0 ? placeholder : ''}
        className="flex-1 min-w-[6rem] text-sm focus:outline-none bg-transparent"
        style={{ color: 'var(--ad-fg)' }}
      />
    </div>
  )
}
