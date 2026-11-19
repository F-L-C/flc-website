'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Patron } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import { TextArea, TextInput } from './inputs'

function empty(): Partial<Patron> {
  return {
    name: '',
    logo: '',
    website: '',
    collaborationStory: '',
    startYear: new Date().getFullYear(),
  }
}

export default function PatronForm({ initial }: { initial?: Patron }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<Patron>>(initial ?? empty())
  const base = '/admin/community/patrons'

  function set<K extends keyof Patron>(k: K, v: Patron[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<Patron>('patrons', initial.id, form)
    else await api.create<Patron>('patrons', form)
    router.push(base)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('patrons', initial.id)
    router.push(base)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={base}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <Field label="Organisation name" required>
        <TextInput
          required
          value={form.name ?? ''}
          onChange={e => set('name', e.target.value)}
        />
      </Field>

      <Field label="Logo" required>
        <ImageUpload
          value={form.logo ?? ''}
          onChange={url => set('logo', url)}
          purpose="logo"
        />
      </Field>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Collaborating since" required>
          <TextInput
            type="number"
            required
            min={2000}
            value={form.startYear ?? new Date().getFullYear()}
            onChange={e => set('startYear', Number(e.target.value))}
          />
        </Field>
        <Field label="Website">
          <TextInput
            type="url"
            value={form.website ?? ''}
            onChange={e => set('website', e.target.value)}
            placeholder="https://…"
          />
        </Field>
      </div>

      <Field
        label="Collaboration story"
        required
        hint="Shown in the on-click popup on the Plinth Gallery"
      >
        <TextArea
          rows={8}
          required
          value={form.collaborationStory ?? ''}
          onChange={e => set('collaborationStory', e.target.value)}
        />
      </Field>
    </FormShell>
  )
}
