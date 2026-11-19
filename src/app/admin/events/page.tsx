'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { Event } from '@/lib/admin/schemas'
import { statusBadgeStyle } from '@/lib/admin/scheduling'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

const columns: Column<Event>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
  { key: 'date', header: 'Event date', render: r => new Date(r.date).toLocaleString() },
  {
    key: 'phase',
    header: 'Phase',
    render: r => (
      <span className={`inline-block px-2 py-0.5 rounded-md text-xs ${r.phase === 'upcoming' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}>
        {r.phase}
      </span>
    ),
    width: '6rem',
  },
  {
    key: 'status',
    header: 'Status',
    render: r => (
      <span className="inline-block px-2 py-0.5 rounded-md text-xs" style={statusBadgeStyle(r.status)}>
        {r.status.toLowerCase()}
      </span>
    ),
    width: '7rem',
  },
  { key: 'collab', header: 'Collab', render: r => r.collab?.name ?? <span style={{ color: 'var(--ad-fg-subtle)' }}>—</span> },
  { key: 'gallery', header: 'Photos', render: r => r.gallery?.length ?? 0, width: '5rem' },
]

export default function EventListPage() {
  const [rows, setRows] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<Event>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Event>('events')
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.title} ${r.collab?.name ?? ''} ${r.phase ?? ''}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Events' }]}
        title="Events"
        description="Upcoming and past events."
        actions={
          <Link href="/admin/events/new" className="admin-btn admin-btn-primary">
            + New event
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search title, collab, phase…" />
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
          editHref={r => `/admin/events/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No events match your search.' : 'No events yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete event?"
        message={`"${confirmDelete.target?.title ?? ''}" will be permanently removed. This cannot be undone.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('events', row.id)
          load()
        })}
      />
    </>
  )
}
