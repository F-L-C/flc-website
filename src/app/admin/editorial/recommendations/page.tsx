'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'
import { statusBadgeStyle } from '@/lib/admin/scheduling'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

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
  {
    key: 'status',
    header: 'Status',
    render: r => (
      <span className="inline-block px-2 py-0.5 rounded-md text-xs" style={statusBadgeStyle(r.status)}>
        {(r.status ?? 'draft').toString().toLowerCase()}
      </span>
    ),
    width: '7rem',
  },
]

export default function RecommendationListPage() {
  const [rows, setRows] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<Article>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Article>('articles', { isRecommendation: true })
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.title} ${r.author} ${r.recKind ?? ''}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Recommendations' }]}
        title="Recommendations"
        description="Books, films and albums shown on the Vinyl Wall."
        actions={
          <Link href="/admin/editorial/recommendations/new" className="admin-btn admin-btn-primary">
            + New recommendation
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search title, recommender, kind…" />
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
          rows={filtered}
          editHref={r => `/admin/editorial/recommendations/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No recommendations match your search.' : 'No recommendations yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete recommendation?"
        message={`"${confirmDelete.target?.title ?? ''}" will be permanently removed. This cannot be undone.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('articles', row.id)
          load()
        })}
      />
    </>
  )
}
