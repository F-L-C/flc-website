'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { api } from '@/lib/admin/api'
import type { Milestone } from '@/lib/admin/schemas'
import Field from './Field'
import FormShell from './FormShell'
import { SelectField, TextArea, TextInput } from './inputs'

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

function empty(): Partial<Milestone> {
  return {
    year: new Date().getFullYear(),
    month: 'Jan',
    kind: 'first',
    title: '',
    body: '',
  }
}

export default function MilestoneForm({ initial }: { initial?: Milestone }) {
  const router = useRouter()
  const [form, setForm] = useState<Partial<Milestone>>(initial ?? empty())
  const base = '/admin/community/milestones'

  function set<K extends keyof Milestone>(k: K, v: Milestone[K] | undefined) {
    setForm(f => ({ ...f, [k]: v }))
  }

  async function onSubmit() {
    if (initial) await api.update<Milestone>('milestones', initial.id, form)
    else await api.create<Milestone>('milestones', form)
    router.push(base)
  }

  async function onDelete() {
    if (!initial) return
    await api.remove('milestones', initial.id)
    router.push(base)
  }

  return (
    <FormShell
      onSubmit={onSubmit}
      onDelete={initial ? onDelete : undefined}
      cancelHref={base}
      submitLabel={initial ? 'Save changes' : 'Create'}
    >
      <div className="grid grid-cols-3 gap-5">
        <Field label="Year" required>
          <TextInput
            type="number"
            required
            value={form.year ?? new Date().getFullYear()}
            onChange={e => set('year', Number(e.target.value))}
          />
        </Field>
        <Field label="Month" required>
          <SelectField
            value={form.month ?? 'Jan'}
            onChange={e => set('month', e.target.value)}
            options={MONTHS.map(m => ({ value: m, label: m }))}
          />
        </Field>
        <Field label="Kind" required>
          <SelectField
            value={form.kind ?? 'first'}
            onChange={e => set('kind', e.target.value as Milestone['kind'])}
            options={[
              { value: 'founding', label: 'Founding' },
              { value: 'partnership', label: 'Partnership' },
              { value: 'collab', label: 'Collaboration' },
              { value: 'growth', label: 'Growth' },
              { value: 'first', label: 'First' },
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

      <Field label="Body" required>
        <TextArea
          rows={6}
          required
          value={form.body ?? ''}
          onChange={e => set('body', e.target.value)}
        />
      </Field>
    </FormShell>
  )
}
