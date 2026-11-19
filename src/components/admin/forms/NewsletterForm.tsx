'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Newsletter } from '@/lib/admin/schemas'
import { reconcileStatus, STATUS_OPTIONS } from '@/lib/admin/scheduling'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import MarkdownField from './MarkdownField'
import QuizEditor from './QuizEditor'
import { SelectField, TextInput } from './inputs'

function empty(): Partial<Newsletter> {
  return {
    slug: '',
    issueNumber: 1,
    volume: '',
    title: '',
    coverImage: '',
    country: '',
    countryCode: '',
    publishedAt: new Date().toISOString().slice(0, 16),
    status: 'DRAFT',
    pdfUrl: '',
    body: '',
    quiz: { questions: [] },
  }
}

export default function NewsletterForm({ initial }: { initial?: Newsletter }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<Newsletter>>(initial ?? empty())
  const base = '/admin/editorial/newsletters'

  function set<K extends keyof Newsletter>(k: K, v: Newsletter[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    const status = reconcileStatus(form.status, form.publishedAt)
    const payload = { ...form, status }
    if (initial) await api.update<Newsletter>('newsletters', initial.id, payload)
    else await api.create<Newsletter>('newsletters', payload)
    router.push(base)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('newsletters', initial.id)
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
        <Field label="Issue number" required>
          <TextInput
            type="number"
            required
            min={1}
            value={form.issueNumber ?? 1}
            onChange={e => set('issueNumber', Number(e.target.value))}
          />
        </Field>
        <Field label="Volume" hint="e.g. VIII">
          <TextInput
            value={form.volume ?? ''}
            onChange={e => set('volume', e.target.value)}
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

      <Field label="Slug" required hint="URL segment under /editorial/newsletter/">
        <TextInput
          required
          value={form.slug ?? ''}
          onChange={e => set('slug', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Country" required>
          <TextInput
            required
            value={form.country ?? ''}
            onChange={e => set('country', e.target.value)}
            placeholder="France"
          />
        </Field>
        <Field label="Country code" required hint="ISO 3166-1 alpha-2, e.g. FR">
          <TextInput
            required
            maxLength={2}
            value={form.countryCode ?? ''}
            onChange={e => set('countryCode', e.target.value.toUpperCase())}
            placeholder="FR"
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Publish on" required hint="Pick a future date to schedule the drop.">
          <TextInput
            type="datetime-local"
            required
            value={(form.publishedAt ?? '').slice(0, 16)}
            onChange={e => set('publishedAt', e.target.value)}
          />
        </Field>
        <Field label="Status">
          <SelectField
            value={form.status ?? 'DRAFT'}
            onChange={e => set('status', e.target.value as Newsletter['status'])}
            options={STATUS_OPTIONS}
          />
        </Field>
      </div>

      <Field label="Cover image" required>
        <ImageUpload
          value={form.coverImage ?? ''}
          onChange={url => set('coverImage', url)}
        />
      </Field>

      <Field label="PDF URL" hint="Optional link to the full newsletter PDF">
        <TextInput
          type="url"
          value={form.pdfUrl ?? ''}
          onChange={e => set('pdfUrl', e.target.value)}
          placeholder="https://…"
        />
      </Field>

      <Field label="Body" hint="Optional in-page content — markdown supported.">
        <MarkdownField
          rows={10}
          value={form.body ?? ''}
          onChange={v => set('body', v)}
        />
      </Field>

      <div className="mt-8 pt-6 border-t border-slate-200">
        <h2 className="text-base font-semibold text-slate-900 mb-1">Quiz</h2>
        <p className="text-sm text-slate-600 mb-4">
          Add any number of questions. Confetti palette on the public page is
          derived from the country automatically.
        </p>
        <QuizEditor
          questions={form.quiz?.questions ?? []}
          onChange={questions => set('quiz', { questions })}
        />
      </div>
    </FormShell>
  )
}
