'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/admin/api'

export interface Person {
  id: number
  name: string
  email?: string
  bio?: string
  profileImage?: string | null
}

/**
 * Searchable author picker.
 *
 *  - Lists existing persons (dropdown).
 *  - Clicking "+ Add new" reveals an inline form for name + email
 *    (both optional in the DB, but we require name for usefulness).
 *  - On create, the new person is appended to the local list and
 *    selected automatically.
 *
 * `value` is the chosen person id (null when nothing selected).
 */
export default function AuthorPicker({
  value,
  onChange,
}: {
  value: number | null
  onChange: (id: number | null) => void
}) {
  const [people, setPeople] = useState<Person[]>([])
  const [err, setErr] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    api
      .list<Person>('persons', undefined, { pageSize: 500 })
      .then(setPeople)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load authors'))
  }, [])

  async function createAuthor() {
    const n = name.trim()
    if (!n) return
    setBusy(true)
    setErr(null)
    try {
      const created = await api.create<Person>('persons', {
        name: n,
        email: email.trim() || undefined,
      })
      setPeople(p => [...p, created].sort((a, b) => a.name.localeCompare(b.name)))
      onChange(created.id)
      setAdding(false)
      setName('')
      setEmail('')
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Create failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div>
      <div className="flex gap-2 items-center">
        <select
          value={value ?? ''}
          onChange={e => onChange(e.target.value ? Number(e.target.value) : null)}
          className="flex-1 px-2 py-1.5 text-sm"
          style={{
            background: '#fff',
            border: '1px solid var(--ad-border)',
            borderRadius: '6px',
            color: 'var(--ad-fg)',
          }}
        >
          <option value="">— pick an author —</option>
          {people.map(p => (
            <option key={p.id} value={p.id}>
              {p.name}
              {p.email ? ` (${p.email})` : ''}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={() => setAdding(a => !a)}
          className="admin-btn admin-btn-secondary"
          style={{ whiteSpace: 'nowrap' }}
        >
          {adding ? 'Cancel' : '+ Add new'}
        </button>
      </div>

      {adding && (
        <div
          className="mt-2 p-3 space-y-2"
          style={{
            background: 'color-mix(in oklab, var(--ad-accent) 5%, #fff)',
            border: '1px solid var(--ad-border)',
            borderRadius: '6px',
          }}
        >
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-2 py-1.5 text-sm"
            style={{ background: '#fff', border: '1px solid var(--ad-border)', borderRadius: '4px' }}
          />
          <input
            type="email"
            placeholder="Email (optional)"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-2 py-1.5 text-sm"
            style={{ background: '#fff', border: '1px solid var(--ad-border)', borderRadius: '4px' }}
          />
          <button
            type="button"
            onClick={createAuthor}
            disabled={busy || !name.trim()}
            className="admin-btn admin-btn-primary"
          >
            {busy ? 'Saving…' : 'Save author'}
          </button>
        </div>
      )}

      {err && (
        <p className="text-xs mt-1" style={{ color: 'var(--ad-danger)' }}>
          {err}
        </p>
      )}
    </div>
  )
}
