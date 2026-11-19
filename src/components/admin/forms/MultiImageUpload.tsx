'use client'

import { useRef, useState } from 'react'
import { api } from '@/lib/admin/api'

const CLOUDINARY_CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const CLOUDINARY_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
const CLOUDINARY_FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || 'flc'

async function uploadToCloudinary(file: File, purpose?: string): Promise<string> {
  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/upload`
  const fd = new FormData()
  fd.append('file', file)
  fd.append('upload_preset', CLOUDINARY_PRESET!)
  fd.append('folder', purpose ? `${CLOUDINARY_FOLDER}/${purpose}` : CLOUDINARY_FOLDER)
  const res = await fetch(url, { method: 'POST', body: fd })
  if (!res.ok) throw new Error(`Cloudinary upload failed: ${res.status}`)
  const data = (await res.json()) as { secure_url: string }
  return data.secure_url
}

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
    const oversized = files.find(f => f.size > 3_000_000)
    if (oversized) {
      setErr(`${oversized.name} is too large — max 3 MB per image`)
      if (inputRef.current) inputRef.current.value = ''
      return
    }
    setBusy(true)
    setErr(null)
    try {
      let urls: string[]
      if (CLOUDINARY_CLOUD && CLOUDINARY_PRESET) {
        urls = await Promise.all(files.map(f => uploadToCloudinary(f, purpose)))
      } else {
        const uploaded = await Promise.all(files.map(f => api.upload(f, purpose)))
        urls = uploaded.map(u => u.url)
      }
      onChange([...value, ...urls])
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
