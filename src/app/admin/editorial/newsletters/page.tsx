'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { Newsletter } from '@/lib/admin/schemas'
import { statusBadgeStyle } from '@/lib/admin/scheduling'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

const columns: Column<Newsletter>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>N°{r.issueNumber} — {r.title}</span> },
  { key: 'country', header: 'Country', render: r => `${r.country} (${r.countryCode})` },
  { key: 'questions', header: 'Quiz', render: r => `${r.quiz?.questions?.length ?? 0} questions`, width: '6rem' },
  {
    key: 'status',
    header: 'Status',
    render: r => (
      <span className="inline-block px-2 py-0.5 rounded-md text-xs" style={statusBadgeStyle(r.status ?? 'DRAFT')}>
        {(r.status ?? 'DRAFT').toLowerCase()}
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
]

export default function NewsletterListPage() {
  const [rows, setRows] = useState<Newsletter[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<Newsletter>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Newsletter>('newsletters')
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.title} ${r.country} ${r.countryCode}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Newsletters' }]}
        title="Newsletters"
        description="Issues with embedded quiz."
        actions={
          <Link href="/admin/editorial/newsletters/new" className="admin-btn admin-btn-primary">
            + New newsletter
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search title, country…" />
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
          editHref={r => `/admin/editorial/newsletters/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No newsletters match your search.' : 'No newsletters yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete newsletter?"
        message={`"${confirmDelete.target?.title ?? ''}" will be permanently removed. This cannot be undone.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('newsletters', row.id)
          load()
        })}
      />
    </>
  )
}
