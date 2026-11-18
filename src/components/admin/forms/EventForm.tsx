'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Event } from '@/lib/admin/schemas'
import { reconcileStatus, STATUS_OPTIONS } from '@/lib/admin/scheduling'
import Field from './Field'
import FormShell from './FormShell'
import ImageUpload from './ImageUpload'
import MarkdownField from './MarkdownField'
import MultiImageUpload from './MultiImageUpload'
import { SelectField, TextInput } from './inputs'

function empty(): Partial<Event> {
  return {
    slug: '',
    title: '',
    shortDescription: '',
    overview: '',
    date: new Date().toISOString().slice(0, 16),
    phase: 'upcoming',
    publishedAt: new Date().toISOString().slice(0, 16),
    status: 'DRAFT',
    coverImage: '',
    qrImage: '',
    gallery: [],
    collab: undefined,
  }
}

export default function EventForm({ initial }: { initial?: Event }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<Event>>(initial ?? empty())
  const [withCollab, setWithCollab] = useState(!!initial?.collab)
  const base = '/admin/events'

  function set<K extends keyof Event>(k: K, v: Event[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  function setCollab<K extends keyof NonNullable<Event['collab']>>(
    k: K,
    v: NonNullable<Event['collab']>[K],
  ) {
    setForm(f => ({
      ...f,
      collab: { ...(f.collab ?? { name: '', logo: '' }), [k]: v },
    }))
  }

  async function onSubmit() {
    const status = reconcileStatus(form.status, form.publishedAt)
    // Phase derives from the event date (upcoming vs past); admin can still override.
    const phase: 'upcoming' | 'past' =
      form.phase ??
      (form.date && new Date(form.date).getTime() < Date.now() ? 'past' : 'upcoming')
    const payload: Partial<Event> = {
      ...form,
      status,
      phase,
      collab: withCollab ? form.collab : undefined,
    }
    if (initial) await api.update<Event>('events', initial.id, payload)
    else await api.create<Event>('events', payload)
    router.push(base)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('events', initial.id)
    router.push(base)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={base}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <Field label="Title" required>
        <TextInput
          required
          value={form.title ?? ''}
          onChange={e => set('title', e.target.value)}
        />
      </Field>

      <Field label="Slug" required>
        <TextInput
          required
          value={form.slug ?? ''}
          onChange={e => set('slug', e.target.value)}
        />
      </Field>

      <Field label="Short description" required hint="Shown on the ticket + departure board">
        <TextInput
          required
          maxLength={200}
          value={form.shortDescription ?? ''}
          onChange={e => set('shortDescription', e.target.value)}
        />
      </Field>

      <div className="grid grid-cols-2 gap-5">
        <Field label="Event date & time" required hint="When the event itself takes place.">
          <TextInput
            type="datetime-local"
            required
            value={(form.date ?? '').slice(0, 16)}
            onChange={e => set('date', e.target.value)}
          />
        </Field>
        <Field label="Phase" required hint="Upcoming goes on tickets, past goes to the archive.">
          <SelectField
            value={form.phase ?? 'upcoming'}
            onChange={e => set('phase', e.target.value as Event['phase'])}
            options={[
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'past', label: 'Past' },
            ]}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <Field
          label="Announce on"
          required
          hint="When the event appears on the public site. Future date = scheduled."
        >
          <TextInput
            type="datetime-local"
            required
            value={(form.publishedAt ?? '').slice(0, 16)}
            onChange={e => set('publishedAt', e.target.value)}
          />
        </Field>
        <Field label="Publication status">
          <SelectField
            value={form.status ?? 'DRAFT'}
            onChange={e => set('status', e.target.value as Event['status'])}
            options={STATUS_OPTIONS}
          />
        </Field>
      </div>

      <Field label="Overview" required hint="Markdown — full write-up shown on the detail page.">
        <MarkdownField
          rows={10}
          required
          value={form.overview ?? ''}
          onChange={v => set('overview', v)}
        />
      </Field>

      <Field label="Cover image" required>
        <ImageUpload
          value={form.coverImage ?? ''}
          onChange={url => set('coverImage', url)}
        />
      </Field>

      <Field label="QR image" hint="Upload the QR as an image (link, RSVP, etc)">
        <ImageUpload
          value={form.qrImage ?? ''}
          onChange={url => set('qrImage', url)}
          purpose="qr"
        />
      </Field>

      <Field label="Gallery" hint="Add photos after the event happens">
        <MultiImageUpload
          value={form.gallery ?? []}
          onChange={gallery => set('gallery', gallery)}
        />
      </Field>

      <div className="mt-8 pt-6 border-t border-slate-200">
        <label className="inline-flex items-center gap-2 mb-3 cursor-pointer">
          <input
            type="checkbox"
            checked={withCollab}
            onChange={e => setWithCollab(e.target.checked)}
          />
          <span className="text-sm text-slate-800 font-medium">
            In collaboration with another organisation
          </span>
        </label>

        {withCollab && (
          <div className="pl-6 border-l-2 border-slate-200">
            <div className="grid grid-cols-2 gap-5">
              <Field label="Partner name" required>
                <TextInput
                  required
                  value={form.collab?.name ?? ''}
                  onChange={e => setCollab('name', e.target.value)}
                />
              </Field>
              <Field label="Tag" hint="Short label, e.g. Alliance Française">
                <TextInput
                  value={form.collab?.tag ?? ''}
                  onChange={e => setCollab('tag', e.target.value)}
                />
              </Field>
            </div>
            <Field label="Partner logo" required>
              <ImageUpload
                value={form.collab?.logo ?? ''}
                onChange={url => setCollab('logo', url)}
              />
            </Field>
            <Field label="Partner website">
              <TextInput
                type="url"
                value={form.collab?.link ?? ''}
                onChange={e => setCollab('link', e.target.value)}
                placeholder="https://…"
              />
            </Field>
          </div>
        )}
      </div>
    </FormShell>
  )
}
