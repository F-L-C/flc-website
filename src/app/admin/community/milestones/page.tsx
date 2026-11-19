'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { Milestone } from '@/lib/admin/schemas'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

const columns: Column<Milestone>[] = [
  { key: 'year', header: 'When', render: r => `${r.month} ${r.year}`, width: '8rem' },
  { key: 'kind', header: 'Kind', render: r => r.kind, width: '8rem' },
  { key: 'title', header: 'Title', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.title}</span> },
]

export default function MilestoneListPage() {
  const [rows, setRows] = useState<Milestone[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<Milestone>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Milestone>('milestones')
      const items = data
      items.sort((a, b) => a.year - b.year)
      setRows(items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.title} ${r.kind} ${r.year}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Community' }, { label: 'Milestones' }]}
        title="Milestones"
        description="Club history timeline."
        actions={
          <Link href="/admin/community/milestones/new" className="admin-btn admin-btn-primary">
            + New milestone
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search title, kind, year…" />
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
          editHref={r => `/admin/community/milestones/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No milestones match your search.' : 'No milestones yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete milestone?"
        message={`"${confirmDelete.target?.title ?? ''}" will be permanently removed from the timeline.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('milestones', row.id)
          load()
        })}
      />
    </>
  )
}
