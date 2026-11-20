'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'
import { reconcileStatus, STATUS_OPTIONS } from '@/lib/admin/scheduling'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import MarkdownField from './MarkdownField'
import TagsInput from './TagsInput'
import AuthorPicker from './AuthorPicker'
import { SelectField, TextInput, Toggle } from './inputs'

function emptyArticle(isRecommendation: boolean): Partial<Article> {
  return {
    slug: '',
    title: '',
    kicker: '',
    category: isRecommendation ? 'Recommendation' : 'Essay',
    genre: '',
    author: '',
    coverImage: '',
    publishedAt: new Date().toISOString().slice(0, 16),  // yyyy-mm-ddThh:mm for datetime-local
    status: 'DRAFT',
    body: '',
    tags: [],
    isRecommendation,
    recKind: isRecommendation ? 'book' : undefined,
  }
}

export default function ArticleForm({
  initial,
  recommendation = false,
}: {
  initial?: Article
  recommendation?: boolean
}) {
  const router = useRouter()
  const isRecommendation = recommendation || initial?.isRecommendation === true
  // Backend returns tags as [{id, name}] and populates authors.
  // Normalize so TagsInput gets plain strings and AuthorPicker gets the first author's id.
  const normalized: Partial<Article> | undefined = initial
    ? {
        ...initial,
        tags: (initial.tags ?? []).map(t =>
          typeof t === 'string' ? t : (t as { name: string }).name,
        ),
        authorIds: initial.authorIds ?? (initial.authors ?? []).map(a => a.id),
      }
    : undefined
  const [form, setForm] = useState<Partial<Article>>(
    normalized ?? emptyArticle(isRecommendation),
  )
  const basePath = isRecommendation
    ? '/admin/editorial/recommendations'
    : '/admin/editorial/articles'

  function set<K extends keyof Article>(k: K, v: Article[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    const status = reconcileStatus(form.status, form.publishedAt)
    const payload = { ...form, isRecommendation, status }
    if (initial) {
      await api.update<Article>('articles', initial.id, payload)
    } else {
      await api.create<Article>('articles', payload)
    }
    router.push(basePath)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('articles', initial.id)
    router.push(basePath)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={basePath}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <Field label="Title" required>
        <TextInput
          required
          value={form.title ?? ''}
          onChange={e => set('title', e.target.value)}
        />
      </Field>

      <Field label="Slug" required hint="URL segment, e.g. the-paris-dispatch">
        <TextInput
          required
          value={form.slug ?? ''}
          onChange={e => set('slug', e.target.value)}
        />
      </Field>

      <Field label="Kicker" hint="Optional one-line tagline above the title">
        <TextInput
          value={form.kicker ?? ''}
          onChange={e => set('kicker', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Category" required>
          <TextInput
            required
            value={form.category ?? ''}
            onChange={e => set('category', e.target.value)}
          />
        </Field>
        <Field label="Genre">
          <TextInput
            value={form.genre ?? ''}
            onChange={e => set('genre', e.target.value)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Author" required hint="Pick an existing author or + Add new.">
          <AuthorPicker
            value={form.authorIds?.[0] ?? null}
            onChange={id => set('authorIds', id == null ? [] : [id])}
          />
        </Field>
        <Field
          label="Publish on"
          required
          hint="Pick a future date to schedule — the backend will auto-publish it then."
        >
          <TextInput
            type="datetime-local"
            required
            value={(form.publishedAt ?? '').slice(0, 16)}
            onChange={e => set('publishedAt', e.target.value)}
          />
        </Field>
      </div>

      <Field label="Status" hint="Draft stays hidden. Scheduled auto-publishes at the date above.">
        <SelectField
          value={form.status ?? 'DRAFT'}
          onChange={e => set('status', e.target.value as Article['status'])}
          options={STATUS_OPTIONS}
        />
      </Field>

      <Field label="Cover image" required>
        <ImageUpload
          value={form.coverImage ?? ''}
          onChange={url => set('coverImage', url)}
        />
      </Field>

      <Field label="Body" required hint="Markdown supported — tap Preview to see the rendered article.">
        <MarkdownField
          rows={14}
          required
          value={form.body ?? ''}
          onChange={v => set('body', v)}
        />
      </Field>

      <Field label="Tags">
        <TagsInput
          value={form.tags ?? []}
          onChange={tags => set('tags', tags)}
        />
      </Field>

      {!isRecommendation && (
        <Field label="Priority" hint="Higher values pin to the top of lists. Leave blank for none.">
          <TextInput
            type="number"
            min={0}
            value={form.priority ?? ''}
            onChange={e =>
              set(
                'priority',
                e.target.value === '' ? undefined : Number(e.target.value),
              )
            }
          />
        </Field>
      )}

      {isRecommendation && (
        <>
          <Field label="Recommendation kind" required>
            <SelectField
              value={form.recKind ?? 'book'}
              onChange={e => set('recKind', e.target.value as Article['recKind'])}
              options={[
                { value: 'book', label: 'Book' },
                { value: 'film', label: 'Film' },
                { value: 'album', label: 'Album' },
                { value: 'other', label: 'Other' },
              ]}
            />
          </Field>
          <Field
            label="Author rating"
            hint="Optional 1–5 star rating shown on recommendation tiles"
          >
            <TextInput
              type="number"
              min={1}
              max={5}
              step={0.5}
              value={form.authorRating ?? ''}
              onChange={e =>
                set(
                  'authorRating',
                  e.target.value === '' ? undefined : Number(e.target.value),
                )
              }
            />
          </Field>
        </>
      )}

      <Field label="">
        <Toggle
          checked={!!form.isRecommendation}
          onChange={v => {
            set('isRecommendation', v)
            if (v && !form.recKind) set('recKind', 'book')
          }}
          label="Show as a recommendation tile"
        />
      </Field>
    </FormShell>
  )
}
