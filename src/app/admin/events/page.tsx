'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Event } from '@/lib/admin/schemas'

const columns: Column<Event>[] = [
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
  { key: 'date', header: 'Date', render: r => new Date(r.date).toLocaleString() },
  {
    key: 'status',
    header: 'Status',
    render: r => (
      <span className={`inline-block px-2 py-0.5 rounded-md text-xs ${r.status === 'upcoming' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-700'}`}>
        {r.status}
      </span>
    ),
    width: '7rem',
  },
  {
    key: 'collab',
    header: 'Collab',
    render: r => r.collab?.name ?? <span className="text-slate-400">—</span>,
  },
  {
    key: 'gallery',
    header: 'Photos',
    render: r => r.gallery?.length ?? 0,
    width: '5rem',
  },
]

export default function EventListPage() {
  const [rows, setRows] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Event>('events')
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: Event) {
    if (!confirm(`Delete "${row.title}"?`)) return
    await api.remove('events', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Events' }]}
        title="Events"
        description="Upcoming and past events."
        actions={
          <Link
            href="/admin/events/new"
            className="admin-btn admin-btn-primary"
          >
            + New event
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
          editHref={r => `/admin/events/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No events yet."
        />
      )}
    </>
  )
}
