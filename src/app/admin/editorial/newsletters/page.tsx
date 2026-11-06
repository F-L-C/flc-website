'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Newsletter } from '@/lib/admin/schemas'

const columns: Column<Newsletter>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>N°{r.issueNumber} — {r.title}</span> },
  { key: 'country', header: 'Country', render: r => `${r.country} (${r.countryCode})` },
  { key: 'questions', header: 'Quiz', render: r => `${r.quiz?.questions?.length ?? 0} questions` },
  {
    key: 'publishedAt',
    header: 'Published',
    render: r => r.publishedAt ? new Date(r.publishedAt).toLocaleDateString() : '—',
    width: '7rem',
  },
]

export default function NewsletterListPage() {
  const [rows, setRows] = useState<Newsletter[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Newsletter>('newsletters')
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: Newsletter) {
    if (!confirm(`Delete "${row.title}"?`)) return
    await api.remove('newsletters', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Editorial' }, { label: 'Newsletters' }]}
        title="Newsletters"
        description="Issues with embedded quiz."
        actions={
          <Link
            href="/admin/editorial/newsletters/new"
            className="admin-btn admin-btn-primary"
          >
            + New newsletter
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
          editHref={r => `/admin/editorial/newsletters/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No newsletters yet."
        />
      )}
    </>
  )
}
