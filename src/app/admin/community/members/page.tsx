'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { Member } from '@/lib/admin/schemas'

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
          <span className="w-7 h-7 rounded-full bg-slate-200" />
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

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<Member>('members')
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: Member) {
    if (!confirm(`Delete "${row.name}"?`)) return
    await api.remove('members', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Community' }, { label: 'Members' }]}
        title="Members"
        description="Signature wall + yearbook collage sources."
        actions={
          <Link
            href="/admin/community/members/new"
            className="admin-btn admin-btn-primary"
          >
            + New member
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
          editHref={r => `/admin/community/members/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No members yet."
        />
      )}
    </>
  )
}
