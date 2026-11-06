'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { LanguageResource } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import { SelectField, TextArea, TextInput } from './inputs'

const LANGUAGES = ['spanish', 'french', 'japanese', 'german', 'italian'] as const

function empty(): Partial<LanguageResource> {
  return {
    language: 'french',
    type: 'article',
    title: '',
    description: '',
    url: '',
    addedAt: new Date().toISOString().slice(0, 10),
  }
}

export default function LanguageResourceForm({ initial }: { initial?: LanguageResource }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<LanguageResource>>(initial ?? empty())
  const base = '/admin/languages/resources'

  function set<K extends keyof LanguageResource>(
    k: K,
    v: LanguageResource[K],
  ) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<LanguageResource>('language-resources', initial.id, form)
    else await api.create<LanguageResource>('language-resources', form)
    router.push(base)
  }
  async function onDelete() {
    if (!initial) return
    await api.remove('language-resources', initial.id)
    router.push(base)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={base}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <div className="grid grid-cols-2 gap-5">
        <Field label="Language" required>
          <SelectField
            value={form.language ?? 'french'}
            onChange={e => set('language', e.target.value as LanguageResource['language'])}
            options={LANGUAGES.map(l => ({ value: l, label: l[0].toUpperCase() + l.slice(1) }))}
          />
        </Field>
        <Field label="Type" required>
          <SelectField
            value={form.type ?? 'article'}
            onChange={e => set('type', e.target.value as LanguageResource['type'])}
            options={[
              { value: 'video', label: 'Video' },
              { value: 'article', label: 'Article' },
              { value: 'podcast', label: 'Podcast' },
              { value: 'pdf', label: 'PDF' },
              { value: 'exercise', label: 'Exercise' },
              { value: 'app', label: 'App' },
              { value: 'other', label: 'Other' },
            ]}
          />
        </Field>
      </div>

      <Field label="Title" required>
        <TextInput
          required
          value={form.title ?? ''}
          onChange={e => set('title', e.target.value)}
        />
      </Field>

      <Field label="URL" required>
        <TextInput
          type="url"
          required
          value={form.url ?? ''}
          onChange={e => set('url', e.target.value)}
          placeholder="https://…"
        />
      </Field>

      <Field label="Description" required>
        <TextArea
          rows={4}
          required
          value={form.description ?? ''}
          onChange={e => set('description', e.target.value)}
        />
      </Field>

      <Field label="Added on">
        <TextInput
          type="date"
          value={(form.addedAt ?? '').slice(0, 10)}
          onChange={e => set('addedAt', e.target.value)}
        />
      </Field>
    </FormShell>
  )
}
