'use client'

import { use, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import PageHeader from '@/components/admin/PageHeader'
import Field from '@/components/admin/forms/Field'
import FormShell from '@/components/admin/forms/FormShell'
import { SelectField, TextInput } from '@/components/admin/forms/inputs'
import { api } from '@/lib/admin/api'
import { useAuth } from '@/lib/admin/auth-context'
import { ROLE_LABELS } from '@/lib/admin/roles'
import type { AdminUser, Role } from '@/lib/admin/types'

export default function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const { user: self } = useAuth()
  const [user, setUser] = useState<AdminUser | null>(null)
  const [password, setPassword] = useState('')
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api.users
      .list()
      .then(list => {
        const u = list.find(x => x.id === id) ?? null
        if (!u) setErr('User not found')
        setUser(u)
      })
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  async function onSubmit() {
    if (!user) return
    const body: Partial<AdminUser> & { password?: string } = {
      email: user.email,
      name: user.name,
      role: user.role,
    }
    if (password) body.password = password
    await api.users.update(user.id, body)
    router.push('/admin/users')
  }

  async function onDelete() {
    if (!user) return
    await api.users.remove(user.id)
    router.push('/admin/users')
  }

  if (self?.role !== 'admin') {
    return (
      <div className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>
        Only the super admin can manage users.
      </div>
    )
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Admin' },
          { label: 'Users', href: '/admin/users' },
          { label: user?.email ?? 'Loading' },
        ]}
        title={user?.name || user?.email || 'Edit user'}
      />
      {err && (
        <div
          className="mb-4 text-sm px-3 py-2 rounded-md"
          style={{
            background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)',
            color: 'var(--ad-danger)',
            border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)',
          }}
        >
          {err}
        </div>
      )}
      {user && (
        <FormShell
          onSubmit={onSubmit}
          onDelete={user.role === 'admin' ? undefined : onDelete}
          cancelHref="/admin/users"
          submitLabel="Save changes"
        >
          <Field label="Email" required>
            <TextInput
              type="email"
              required
              value={user.email}
              onChange={e => setUser({ ...user, email: e.target.value })}
            />
          </Field>
          <Field label="Display name">
            <TextInput
              value={user.name ?? ''}
              onChange={e => setUser({ ...user, name: e.target.value })}
            />
          </Field>
          <Field label="Role" required hint="Super admin role can't be reassigned.">
            <SelectField
              value={user.role}
              disabled={user.role === 'admin'}
              onChange={e => setUser({ ...user, role: e.target.value as Role })}
              options={
                user.role === 'admin'
                  ? [{ value: 'admin', label: ROLE_LABELS.admin }]
                  : [
                      { value: 'editorial', label: ROLE_LABELS.editorial },
                      { value: 'events', label: ROLE_LABELS.events },
                      { value: 'community', label: ROLE_LABELS.community },
                      { value: 'languages', label: ROLE_LABELS.languages },
                    ]
              }
            />
          </Field>
          <Field label="Reset password" hint="Leave blank to keep current password.">
            <TextInput
              type="password"
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          </Field>
        </FormShell>
      )}
    </>
  )
}
