'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { SelectField } from '@/components/admin/forms/inputs'
import { api } from '@/lib/admin/api'
import type { LanguageResource } from '@/lib/admin/schemas'

const columns: Column<LanguageResource>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
  { key: 'language', header: 'Language', render: r => r.language, width: '8rem' },
  { key: 'type', header: 'Type', render: r => r.type, width: '6rem' },
  {
    key: 'url',
    header: 'URL',
    render: r => (
      <a href={r.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 truncate max-w-xs inline-block" style={{ color: 'var(--ad-accent)' }}>
        {r.url}
      </a>
    ),
  },
]

export default function LanguageResourceListPage() {
  const [rows, setRows] = useState<LanguageResource[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [lang, setLang] = useState<string>('all')

  useEffect(() => { load() }, [lang])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const query = lang === 'all' ? undefined : { language: lang }
      const data = await api.list<LanguageResource>('language-resources', query)
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: LanguageResource) {
    if (!confirm(`Delete "${row.title}"?`)) return
    await api.remove('language-resources', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Languages' }, { label: 'Resources' }]}
        title="Language resources"
        description="Weekly resource drops shown on each /languages/[slug] page."
        actions={
          <Link
            href="/admin/languages/resources/new"
            className="admin-btn admin-btn-primary"
          >
            + New resource
          </Link>
        }
      />
      <div className="mb-4 flex items-center gap-2">
        <label className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>Filter:</label>
        <div className="w-48">
          <SelectField
            value={lang}
            onChange={e => setLang(e.target.value)}
            options={[
              { value: 'all', label: 'All languages' },
              { value: 'spanish', label: 'Spanish' },
              { value: 'french', label: 'French' },
              { value: 'japanese', label: 'Japanese' },
              { value: 'german', label: 'German' },
              { value: 'italian', label: 'Italian' },
            ]}
          />
        </div>
      </div>
      {err && (
        <div className="mb-4 text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {loading ? (
        <div className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>Loading…</div>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          editHref={r => `/admin/languages/resources/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No resources yet."
        />
      )}
    </>
  )
}
