'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { UntranslatableWord } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import { TextArea, TextInput } from './inputs'

function empty(): Partial<UntranslatableWord> {
  return { word: '', language: '', translation: '', pronunciation: '' }
}

export default function WordForm({ initial }: { initial?: UntranslatableWord }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<UntranslatableWord>>(initial ?? empty())
  const base = '/admin/languages/words'

  function set<K extends keyof UntranslatableWord>(
    k: K,
    v: UntranslatableWord[K],
  ) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<UntranslatableWord>('untranslatable-words', initial.id, form)
    else await api.create<UntranslatableWord>('untranslatable-words', form)
    router.push(base)
  }
  async function onDelete() {
    if (!initial) return
    await api.remove('untranslatable-words', initial.id)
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
        <Field label="Word" required>
          <TextInput
            required
            value={form.word ?? ''}
            onChange={e => set('word', e.target.value)}
          />
        </Field>
        <Field label="Language" required>
          <TextInput
            required
            value={form.language ?? ''}
            onChange={e => set('language', e.target.value)}
            placeholder="Japanese"
          />
        </Field>
      </div>

      <Field label="Pronunciation" required hint="Phonetic, e.g. tsoon-DOH-koo">
        <TextInput
          required
          value={form.pronunciation ?? ''}
          onChange={e => set('pronunciation', e.target.value)}
        />
      </Field>

      <Field label="Translation" required>
        <TextArea
          rows={3}
          required
          value={form.translation ?? ''}
          onChange={e => set('translation', e.target.value)}
        />
      </Field>
    </FormShell>
  )
}
