'use client'

import { useEffect, useState, type FormEvent } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import Field from '@/components/admin/forms/Field'
import { SelectField, TextInput } from '@/components/admin/forms/inputs'
import { api } from '@/lib/admin/api'
import { useAuth } from '@/lib/admin/auth-context'
import { ROLE_LABELS } from '@/lib/admin/roles'
import type { AdminUser, Role } from '@/lib/admin/types'

const columns: Column<AdminUser>[] = [
  { key: 'email', header: 'Email', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.email}</span> },
  { key: 'name', header: 'Name', render: r => r.name || '—' },
  { key: 'role', header: 'Role', render: r => ROLE_LABELS[r.role] },
  {
    key: 'lastLoginAt',
    header: 'Last login',
    render: r => r.lastLoginAt ? new Date(r.lastLoginAt).toLocaleString() : '—',
    width: '12rem',
  },
]

export default function UsersPage() {
  const { user } = useAuth()
  const [rows, setRows] = useState<AdminUser[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [newUser, setNewUser] = useState({
    email: '',
    name: '',
    role: 'editorial' as Role,
    password: '',
  })

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.users.list()
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    try {
      await api.users.create(newUser)
      setNewUser({ email: '', name: '', role: 'editorial', password: '' })
      load()
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Create failed')
    }
  }

  async function onDelete(row: AdminUser) {
    if (row.role === 'admin') {
      alert('The super admin cannot be deleted from this screen.')
      return
    }
    if (!confirm(`Remove ${row.email}?`)) return
    await api.users.remove(row.id)
    load()
  }

  if (user?.role !== 'admin') {
    return (
      <div className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>
        Only the super admin can manage users.
      </div>
    )
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Admin' }, { label: 'Users' }]}
        title="Admin users"
        description="Section-scoped editors. Exactly one super admin."
      />

      <section className="mb-10 bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="font-heading mb-4" style={{ fontSize: '1.125rem', color: 'var(--ad-fg)' }}>Add a user</h2>
        <form onSubmit={onCreate}>
          <div className="grid grid-cols-2 gap-5">
            <Field label="Email" required>
              <TextInput
                type="email"
                required
                value={newUser.email}
                onChange={e => setNewUser(u => ({ ...u, email: e.target.value }))}
              />
            </Field>
            <Field label="Display name">
              <TextInput
                value={newUser.name}
                onChange={e => setNewUser(u => ({ ...u, name: e.target.value }))}
              />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <Field label="Role" required>
              <SelectField
                value={newUser.role}
                onChange={e => setNewUser(u => ({ ...u, role: e.target.value as Role }))}
                options={[
                  { value: 'editorial', label: 'Editorial' },
                  { value: 'events', label: 'Events' },
                  { value: 'community', label: 'Community' },
                  { value: 'languages', label: 'Languages' },
                ]}
              />
            </Field>
            <Field label="Temporary password" required>
              <TextInput
                type="password"
                required
                minLength={8}
                value={newUser.password}
                onChange={e => setNewUser(u => ({ ...u, password: e.target.value }))}
              />
            </Field>
          </div>
          <button
            type="submit"
            className="admin-btn admin-btn-primary"
          >
            Add user
          </button>
        </form>
      </section>

      {err && (
        <div className="mb-4 text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}

      {loading ? (
        <div className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>Loading…</div>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          editHref={r => `/admin/users/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No users yet."
        />
      )}
    </>
  )
}
