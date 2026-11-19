'use client'

import { useState, type FormEvent } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import Field from '@/components/admin/forms/Field'
import { TextInput } from '@/components/admin/forms/inputs'
import { api } from '@/lib/admin/api'
import { useAuth } from '@/lib/admin/auth-context'
import { ROLE_LABELS } from '@/lib/admin/roles'

export default function AccountPage() {
  const { user } = useAuth()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)
  const [ok, setOk] = useState(false)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setErr(null)
    setOk(false)
    if (next.length < 8) {
      setErr('New password must be at least 8 characters.')
      return
    }
    if (next !== confirm) {
      setErr('New password and confirmation don’t match.')
      return
    }
    setBusy(true)
    try {
      await api.changePassword(current, next)
      setCurrent('')
      setNext('')
      setConfirm('')
      setOk(true)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Password change failed')
    } finally {
      setBusy(false)
    }
  }

  if (!user) return null

  return (
    <>
      <PageHeader
        title="My account"
        description="Your profile and sign-in security."
      />

      <section className="admin-surface p-6 mb-6">
        <h2 className="font-heading mb-3" style={{ fontSize: '1.125rem', color: 'var(--ad-fg)' }}>
          Profile
        </h2>
        <dl className="text-sm grid grid-cols-[8rem_1fr] gap-y-2">
          <dt style={{ color: 'var(--ad-fg-muted)' }}>Email</dt>
          <dd style={{ color: 'var(--ad-fg)' }}>{user.email}</dd>
          <dt style={{ color: 'var(--ad-fg-muted)' }}>Name</dt>
          <dd style={{ color: 'var(--ad-fg)' }}>{user.name ?? '—'}</dd>
          <dt style={{ color: 'var(--ad-fg-muted)' }}>Role</dt>
          <dd style={{ color: 'var(--ad-fg)' }}>{ROLE_LABELS[user.role]}</dd>
          {user.lastLoginAt && (
            <>
              <dt style={{ color: 'var(--ad-fg-muted)' }}>Last login</dt>
              <dd style={{ color: 'var(--ad-fg)' }}>{new Date(user.lastLoginAt).toLocaleString()}</dd>
            </>
          )}
        </dl>
      </section>

      <section className="admin-surface p-6">
        <h2 className="font-heading mb-1" style={{ fontSize: '1.125rem', color: 'var(--ad-fg)' }}>
          Change password
        </h2>
        <p className="text-sm mb-5" style={{ color: 'var(--ad-fg-muted)' }}>
          You’ll stay signed in on this device after changing it.
        </p>

        <form onSubmit={onSubmit}>
          <Field label="Current password" required>
            <TextInput
              type="password"
              required
              autoComplete="current-password"
              value={current}
              onChange={e => setCurrent(e.target.value)}
            />
          </Field>
          <Field label="New password" required hint="At least 8 characters.">
            <TextInput
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={next}
              onChange={e => setNext(e.target.value)}
            />
          </Field>
          <Field label="Confirm new password" required>
            <TextInput
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={confirm}
              onChange={e => setConfirm(e.target.value)}
            />
          </Field>

          {err && (
            <div
              className="mt-2 mb-4 text-sm px-3 py-2 rounded-md"
              style={{
                background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)',
                color: 'var(--ad-danger)',
                border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)',
              }}
            >
              {err}
            </div>
          )}
          {ok && (
            <div
              className="mt-2 mb-4 text-sm px-3 py-2 rounded-md"
              style={{
                background: 'var(--ad-success-bg)',
                color: 'var(--ad-success-fg)',
                border: '1px solid color-mix(in oklab, var(--ad-success-fg) 20%, transparent)',
              }}
            >
              Password updated.
            </div>
          )}

          <button type="submit" disabled={busy} className="admin-btn admin-btn-primary">
            {busy ? 'Updating…' : 'Update password'}
          </button>
        </form>
      </section>
    </>
  )
}
