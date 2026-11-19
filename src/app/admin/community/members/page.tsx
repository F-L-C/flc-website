'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { Member } from '@/lib/admin/schemas'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

const columns: Column<Member>[] = [
  {
    key: 'name',
    header: 'Name',
    render: r => (
      <span className="flex items-center gap-3">
        {r.image ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={r.image} alt="" className="w-7 h-7 rounded-full object-cover" />
        ) : (
          <span className="w-7 h-7 rounded-full" style={{ background: 'rgba(13,41,42,0.08)' }} />
        )}
        <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.name}</span>
      </span>
    ),
  },
  { key: 'designation', header: 'Designation', render: r => r.designation },
  { key: 'department', header: 'Dept', render: r => r.department },
  { key: 'year', header: 'Year', render: r => r.year, width: '5rem' },
]

export default function MemberListPage() {
  const [rows, setRows] = useState<Member[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<Member>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Member>('members')
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.name} ${r.designation} ${r.department}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Community' }, { label: 'Members' }]}
        title="Members"
        description="Signature wall + yearbook collage sources."
        actions={
          <Link href="/admin/community/members/new" className="admin-btn admin-btn-primary">
            + New member
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search name, role, department…" />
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
          editHref={r => `/admin/community/members/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No members match your search.' : 'No members yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Remove member?"
        message={`"${confirmDelete.target?.name ?? ''}" will be removed from the roster. This cannot be undone.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('members', row.id)
          load()
        })}
      />
    </>
  )
}
