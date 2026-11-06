'use client'

import { useRef, useState } from 'react'
import { api } from '@/lib/admin/api'

export default function ImageUpload({
  value,
  onChange,
  purpose,
  accept = 'image/*',
  label = 'Upload image',
}: {
  value: string
  onChange: (url: string) => void
  purpose?: string
  accept?: string
  label?: string
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    setErr(null)
    try {
      const res = await api.upload(file, purpose)
      onChange(res.url)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Upload failed')
    } finally {
      setBusy(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  return (
    <div>
      <div className="flex items-start gap-4">
        {value ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={value}
            alt=""
            className="w-24 h-24 object-cover"
            style={{ borderRadius: '6px', border: '1px solid var(--ad-border)', background: '#fff' }}
          />
        ) : (
          <div
            className="w-24 h-24 flex items-center justify-center text-[10px] uppercase tracking-wider"
            style={{
              borderRadius: '6px',
              border: '1px dashed var(--ad-border)',
              background: 'color-mix(in oklab, var(--ad-fg) 3%, transparent)',
              color: 'var(--ad-fg-subtle)',
            }}
          >
            No image
          </div>
        )}
        <div className="flex-1">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="admin-btn admin-btn-secondary"
          >
            {busy ? 'Uploading…' : value ? 'Replace' : label}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="admin-btn admin-btn-danger ml-2"
            >
              Remove
            </button>
          )}
          {err && <p className="text-xs mt-1" style={{ color: 'var(--ad-danger)' }}>{err}</p>}
          {value && (
            <p className="text-xs mt-1 break-all" style={{ color: 'var(--ad-fg-subtle)' }}>
              {value}
            </p>
          )}
        </div>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={onFile}
        className="hidden"
      />
    </div>
  )
}
