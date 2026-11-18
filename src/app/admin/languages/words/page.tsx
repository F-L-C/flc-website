'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import DataTable, { type Column } from '@/components/admin/DataTable'
import SearchBar, { filterRows } from '@/components/admin/SearchBar'
import ConfirmDialog from '@/components/admin/ConfirmDialog'
import { api } from '@/lib/admin/api'
import type { UntranslatableWord } from '@/lib/admin/schemas'
import { useConfirmDelete } from '@/lib/admin/useConfirmDelete'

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
  const [q, setQ] = useState('')
  const confirmDelete = useConfirmDelete<UntranslatableWord>()

  useEffect(() => { load() }, [])

  async function load() {
    setLoading(true)
    setErr(null)
    try {
      const data = await api.list<UntranslatableWord>('untranslatable-words')
      setRows(data)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load')
    } finally {
      setLoading(false)
    }
  }

  const filtered = useMemo(
    () => filterRows(rows, q, r => `${r.word} ${r.language} ${r.translation}`),
    [rows, q],
  )

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: 'Languages' }, { label: 'Untranslatable words' }]}
        title="Untranslatable words"
        description="The marquee on /languages."
        actions={
          <Link href="/admin/languages/words/new" className="admin-btn admin-btn-primary">
            + New word
          </Link>
        }
      />
      <SearchBar value={q} onChange={setQ} placeholder="Search word, language, meaning…" />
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
          editHref={r => `/admin/languages/words/${r.id}`}
          onDelete={confirmDelete.ask}
          emptyMessage={q ? 'No words match your search.' : 'No words yet.'}
        />
      )}

      <ConfirmDialog
        open={!!confirmDelete.target}
        title="Delete word?"
        message={`"${confirmDelete.target?.word ?? ''}" will be removed from the marquee.`}
        onCancel={confirmDelete.cancel}
        onConfirm={() => confirmDelete.run(async row => {
          await api.remove('untranslatable-words', row.id)
          load()
        })}
      />
    </>
  )
}
