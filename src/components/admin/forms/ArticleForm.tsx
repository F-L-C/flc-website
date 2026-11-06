'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import TagsInput from './TagsInput'
import { SelectField, TextArea, TextInput, Toggle } from './inputs'

function emptyArticle(isRecommendation: boolean): Partial<Article> {
  return {
    slug: '',
    title: '',
    kicker: '',
    category: isRecommendation ? 'Recommendation' : 'Essay',
    genre: '',
    author: '',
    coverImage: '',
    publishedAt: new Date().toISOString().slice(0, 10),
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
  const [form, setForm] = useState<Partial<Article>>(
    initial ?? emptyArticle(isRecommendation),
  )
  const basePath = isRecommendation
    ? '/admin/editorial/recommendations'
    : '/admin/editorial/articles'

  function set<K extends keyof Article>(k: K, v: Article[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    const payload = { ...form, isRecommendation }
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
        <Field label="Author" required>
          <TextInput
            required
            value={form.author ?? ''}
            onChange={e => set('author', e.target.value)}
          />
        </Field>
        <Field label="Published at" required>
          <TextInput
            type="date"
            required
            value={(form.publishedAt ?? '').slice(0, 10)}
            onChange={e => set('publishedAt', e.target.value)}
          />
        </Field>
      </div>

      <Field label="Cover image" required>
        <ImageUpload
          value={form.coverImage ?? ''}
          onChange={url => set('coverImage', url)}
        />
      </Field>

      <Field label="Body" required hint="Markdown supported">
        <TextArea
          rows={14}
          required
          value={form.body ?? ''}
          onChange={e => set('body', e.target.value)}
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
