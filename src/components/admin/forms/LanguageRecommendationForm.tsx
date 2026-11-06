'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { LanguageRecommendation } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import { SelectField, TextArea, TextInput } from './inputs'

const LANGUAGES = ['spanish', 'french', 'japanese', 'german', 'italian'] as const

function empty(): Partial<LanguageRecommendation> {
  return {
    language: 'french',
    category: 'movie',
    title: '',
    description: '',
    image: '',
  }
}

export default function LanguageRecommendationForm({
  initial,
}: {
  initial?: LanguageRecommendation
}) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<LanguageRecommendation>>(initial ?? empty())
  const base = '/admin/languages/recommendations'

  function set<K extends keyof LanguageRecommendation>(
    k: K,
    v: LanguageRecommendation[K] | undefined,
  ) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<LanguageRecommendation>('language-recommendations', initial.id, form)
    else await api.create<LanguageRecommendation>('language-recommendations', form)
    router.push(base)
  }
  async function onDelete() {
    if (!initial) return
    await api.remove('language-recommendations', initial.id)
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
            onChange={e => set('language', e.target.value as LanguageRecommendation['language'])}
            options={LANGUAGES.map(l => ({ value: l, label: l[0].toUpperCase() + l.slice(1) }))}
          />
        </Field>
        <Field label="Category" required>
          <SelectField
            value={form.category ?? 'movie'}
            onChange={e => set('category', e.target.value as LanguageRecommendation['category'])}
            options={[
              { value: 'movie', label: 'Movie' },
              { value: 'food', label: 'Food' },
              { value: 'music', label: 'Music' },
              { value: 'place', label: 'Place' },
              { value: 'book', label: 'Book' },
              { value: 'show', label: 'Show' },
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

      <Field label="Description" required>
        <TextArea
          rows={4}
          required
          value={form.description ?? ''}
          onChange={e => set('description', e.target.value)}
        />
      </Field>

      <Field label="Cover image">
        <ImageUpload
          value={form.image ?? ''}
          onChange={url => set('image', url || undefined)}
        />
      </Field>
    </FormShell>
  )
}
