'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Patron } from '@/lib/admin/schemas'

const columns: Column<Patron>[] = [
  {
    key: 'name',
    header: 'Organisation',
    render: r => (
      <span className="flex items-center gap-3">
        {r.logo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.logo} alt="" className="w-8 h-8 object-contain bg-white border border-slate-200 rounded" />
        ) : (
          <span className="w-8 h-8 rounded bg-slate-200" />
        )}
        <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.name}</span>
      </span>
    ),
  },
  { key: 'startYear', header: 'Since', render: r => r.startYear, width: '6rem' },
  { key: 'website', header: 'Website', render: r => r.website ?? '—' },
]

export default function PatronListPage() {
  const [rows, setRows] = useState<Patron[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Patron>('patrons')
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: Patron) {
    if (!confirm(`Delete "${row.name}"?`)) return
    await api.remove('patrons', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Community' }, { label: 'Patrons' }]}
        title="Patrons & sponsors"
        description="Organisations featured on the Plinth Gallery."
        actions={
          <Link
            href="/admin/community/patrons/new"
            className="admin-btn admin-btn-primary"
          >
            + New patron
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
          editHref={r => `/admin/community/patrons/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No patrons yet."
        />
      )}
    </>
  )
}
