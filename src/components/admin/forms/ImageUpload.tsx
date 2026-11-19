'use client'

import { useRef, useState } from 'react'
import { api } from '@/lib/admin/api'

// Cloudinary configuration. Set these in .env.local (and on the hosting
// provider) to upload directly from the browser to Cloudinary:
//   NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=flc-club
//   NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=flc_admin
// When missing, falls back to the backend upload endpoint.
const CLOUDINARY_CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
const CLOUDINARY_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET
const CLOUDINARY_FOLDER = process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER || 'flc'

async function uploadToCloudinary(file: File, purpose?: string): Promise<string> {
  const url = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD}/upload`
  const fd = new FormData()
  fd.append('file', file)
  fd.append('upload_preset', CLOUDINARY_PRESET!)
  // Organise uploads by purpose — logos/qr/signatures/covers/… each get a folder.
  fd.append('folder', purpose ? `${CLOUDINARY_FOLDER}/${purpose}` : CLOUDINARY_FOLDER)
  const res = await fetch(url, { method: 'POST', body: fd })
  if (!res.ok) {
    const txt = await res.text().catch(() => '')
    throw new Error(`Cloudinary upload failed: ${res.status} ${txt}`)
  }
  const data = (await res.json()) as { secure_url: string }
  if (!data.secure_url) throw new Error('Cloudinary returned no URL')
  return data.secure_url
}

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
    if (file.size > 3_000_000) {
      setErr('Image too large — max 3 MB')
      if (inputRef.current) inputRef.current.value = ''
      return
    }
    setBusy(true)
    setErr(null)
    try {
      let url: string
      if (CLOUDINARY_CLOUD && CLOUDINARY_PRESET) {
        url = await uploadToCloudinary(file, purpose)
      } else {
        const res = await api.upload(file, purpose)
        url = res.url
      }
      onChange(url)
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
