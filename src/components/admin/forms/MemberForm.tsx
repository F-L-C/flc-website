'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Member } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import { TextInput } from './inputs'

function empty(): Partial<Member> {
  return {
    name: '',
    designation: '',
    department: '',
    year: new Date().getFullYear(),
    image: '',
    signature: '',
  }
}

export default function MemberForm({ initial }: { initial?: Member }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<Member>>(initial ?? empty())
  const base = '/admin/community/members'

  function set<K extends keyof Member>(k: K, v: Member[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<Member>('members', initial.id, form)
    else await api.create<Member>('members', form)
    router.push(base)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('members', initial.id)
    router.push(base)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={base}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <Field label="Name" required>
        <TextInput
          required
          value={form.name ?? ''}
          onChange={e => set('name', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Designation" required>
          <TextInput
            required
            value={form.designation ?? ''}
            onChange={e => set('designation', e.target.value)}
            placeholder="President"
          />
        </Field>
        <Field label="Department" required>
          <TextInput
            required
            value={form.department ?? ''}
            onChange={e => set('department', e.target.value)}
            placeholder="CSE"
          />
        </Field>
      </div>

      <Field label="Year" required>
        <TextInput
          type="number"
          required
          value={form.year ?? new Date().getFullYear()}
          onChange={e => set('year', Number(e.target.value))}
        />
      </Field>

      <Field label="Headshot" required>
        <ImageUpload
          value={form.image ?? ''}
          onChange={url => set('image', url)}
        />
      </Field>

      <Field label="Signature image" hint="Upload a transparent-PNG signature if available">
        <ImageUpload
          value={form.signature ?? ''}
          onChange={url => set('signature', url)}
          purpose="signature"
        />
      </Field>
    </FormShell>
  )
}
