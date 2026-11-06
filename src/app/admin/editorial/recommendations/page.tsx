'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'

const columns: Column<Article>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
  { key: 'recKind', header: 'Kind', render: r => r.recKind ?? '—' },
  { key: 'author', header: 'Recommended by', render: r => r.author },
  {
    key: 'authorRating',
    header: 'Rating',
    render: r => r.authorRating ? `${r.authorRating} / 5` : '—',
    width: '6rem',
  },
]

export default function RecommendationListPage() {
  const [rows, setRows] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Article>('articles', { isRecommendation: true })
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: Article) {
    if (!confirm(`Delete "${row.title}"?`)) return
    await api.remove('articles', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Recommendations' }]}
        title="Recommendations"
        description="Books, films and albums shown on the Vinyl Wall."
        actions={
          <Link
            href="/admin/editorial/recommendations/new"
            className="admin-btn admin-btn-primary"
          >
            + New recommendation
          </Link>
        }
      />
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
          editHref={r => `/admin/editorial/recommendations/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No recommendations yet."
        />
      )}
    </>
  )
}
