'use client'

import { useRef, useState } from 'react'
import { api } from '@/lib/admin/api'

export default function MultiImageUpload({
  value,
  onChange,
  purpose,
}: {
  value: string[]
  onChange: (urls: string[]) => void
  purpose?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? [])
    if (files.length === 0) return
    setBusy(true)
    setErr(null)
    try {
      const uploaded = await Promise.all(files.map(f => api.upload(f, purpose)))
      onChange([...value, ...uploaded.map(u => u.url)])
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Upload failed')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  function removeAt(i: number) {
    onChange(value.filter((_, idx) => idx !== i))
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {value.map((url, i) => (
          <div key={i} className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={url}
              alt=""
              className="w-20 h-20 object-cover"
              style={{ borderRadius: '6px', border: '1px solid var(--ad-border)', background: '#fff' }}
            />
            <button
              type="button"
              onClick={() => removeAt(i)}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-white text-xs leading-none"
              style={{ background: 'var(--ad-danger)' }}
              aria-label="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        className="admin-btn admin-btn-secondary"
      >
        {busy ? 'Uploading…' : 'Add images'}
      </button>
      {err && <p className="text-xs mt-1" style={{ color: 'var(--ad-danger)' }}>{err}</p>}
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={onFiles}
        className="hidden"
      />
    </div>
  )
}
