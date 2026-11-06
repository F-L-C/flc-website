'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import { api } from '@/lib/admin/api'
import type { UntranslatableWord } from '@/lib/admin/schemas'

const columns: Column<UntranslatableWord>[] = [
  { key: 'word', header: 'Word', render: r => <span className="font-medium" style={{ color: 'var(--ad-fg)' }}>{r.word}</span> },
  { key: 'language', header: 'Language', render: r => r.language },
  { key: 'pronunciation', header: 'Pronunciation', render: r => <span className="font-mono text-xs" style={{ color: 'var(--ad-fg-muted)' }}>{r.pronunciation}</span> },
  { key: 'translation', header: 'Translation', render: r => r.translation },
]

export default function WordListPage() {
  const [rows, setRows] = useState<UntranslatableWord[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<UntranslatableWord>('untranslatable-words')
      setRows(Array.isArray(data) ? data : data.items)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  async function onDelete(row: UntranslatableWord) {
    if (!confirm(`Delete "${row.word}"?`)) return
    await api.remove('untranslatable-words', row.id)
    load()
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Languages' }, { label: 'Untranslatable words' }]}
        title="Untranslatable words"
        description="The marquee on /languages."
        actions={
          <Link
            href="/admin/languages/words/new"
            className="admin-btn admin-btn-primary"
          >
            + New word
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
          editHref={r => `/admin/languages/words/${r.id}`}
          onDelete={onDelete}
          emptyMessage="No words yet."
        />
      )}
    </>
  )
}
