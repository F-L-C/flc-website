'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import WordForm from '@/components/admin/forms/WordForm'
import { api } from '@/lib/admin/api'
import type { UntranslatableWord } from '@/lib/admin/schemas'

export default function EditWordPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<UntranslatableWord | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<UntranslatableWord>('untranslatable-words', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Untranslatable words', href: '/admin/languages/words' },
          { label: item?.word ?? 'Loading' },
        ]}
        title={item?.word ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <WordForm initial={item} />}
    </>
  )
}
