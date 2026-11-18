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
  { key: 'author', header: 'Author', render: r => r.author },
  { key: 'category', header: 'Category', render: r => r.category },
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
  {
    key: 'publishedAt',
    header: 'Publish date',
    render: r => r.publishedAt ? new Date(r.publishedAt).toLocaleString() : '—',
    width: '10rem',
  },
  {
    key: 'priority',
    header: 'Priority',
    render: r => (r.priority ?? 0) > 0
      ? <span className="inline-block px-2 py-0.5 rounded-md text-xs" style={{ background: 'var(--ad-accent)', color: 'var(--ad-accent-fg)' }}>{r.priority}</span>
      : <span style={{ color: 'var(--ad-fg-subtle)' }}>—</span>,
    width: '6rem',
  },
]

export default function ArticleListPage() {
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
      const data = await api.list<Article>('articles', { isRecommendation: false })
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.title} ${r.author} ${r.category}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Articles' }]}
        title="Articles"
        description="Editorial pieces shown on /editorial and the home strip."
        actions={
          <Link href="/admin/editorial/articles/new" className="admin-btn admin-btn-primary">
            + New article
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search title, author, category…" />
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
          editHref={r => `/admin/editorial/articles/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No articles match your search.' : 'No articles yet. Create the first one.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete article?"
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
