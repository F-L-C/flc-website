'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { SelectField } from '@/components/admin/forms/inputs'
import { api } from '@/lib/admin/api'
import type { LanguageRecommendation } from '@/lib/admin/schemas'

const columns: Column<LanguageRecommendation>[] = [
  {
    key: 'title',
    header: 'Title',
    render: r => (
      <span className="flex items-center gap-3">
        {r.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.image} alt="" className="w-8 h-8 rounded object-cover" />
        ) : (
          <span className="w-8 h-8 rounded bg-slate-200" />
        )}
        <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span>
      </span>
    ),
  },
  { key: 'language', header: 'Language', render: r => r.language, width: '8rem' },
  { key: 'category', header: 'Category', render: r => r.category, width: '8rem' },
  { key: 'description', header: 'Description', render: r => <span className="line-clamp-1" style={{ color: 'var(--ad-fg-muted)' }}>{r.description}</span> },
]

export default function LanguageRecommendationListPage() {
  const [rows, setRows] = useState<LanguageRecommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [lang, setLang] = useState<string>('all')

  useEffect(() => { load() }, [lang])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const query = lang === 'all' ? undefined : { language: lang }
      const data = await api.list<LanguageRecommendation>('language-recommendations', query)
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: LanguageRecommendation) {
    if (!confirm(`Delete "${row.title}"?`)) return
    await api.remove('language-recommendations', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Languages' }, { label: 'Recommendations' }]}
        title="Language recommendations"
        description="Movies, food, places shown on each language sub-page."
        actions={
          <Link
            href="/admin/languages/recommendations/new"
            className="admin-btn admin-btn-primary"
          >
            + New recommendation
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
          editHref={r => `/admin/languages/recommendations/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No recommendations yet."
        />
      )}
    </>
  )
}
