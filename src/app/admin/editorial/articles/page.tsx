'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'

const columns: Column<Article>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
  { key: 'author', header: 'Author', render: r => r.author },
  { key: 'category', header: 'Category', render: r => r.category },
  {
    key: 'publishedAt',
    header: 'Published',
    render: r => r.publishedAt ? new Date(r.publishedAt).toLocaleDateString() : '—',
    width: '7rem',
  },
  {
    key: 'priority',
    header: 'Priority',
    render: r => (r.priority ?? 0) > 0 ? <span className="inline-block px-2 py-0.5 rounded-md bg-slate-900 text-white text-xs">{r.priority}</span> : <span className="text-slate-400">—</span>,
    width: '6rem',
  },
]

export default function ArticleListPage() {
  const [rows, setRows] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Article>('articles', { isRecommendation: false })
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
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Articles' }]}
        title="Articles"
        description="Editorial pieces shown on /editorial and the home strip."
        actions={
          <Link
            href="/admin/editorial/articles/new"
            className="admin-btn admin-btn-primary"
          >
            + New article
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
          editHref={r => `/admin/editorial/articles/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No articles yet. Create the first one."
        />
      )}
    </>
  )
}
