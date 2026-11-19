'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import PatronForm from '@/components/admin/forms/PatronForm'
import { api } from '@/lib/admin/api'
import type { Patron } from '@/lib/admin/schemas'

export default function EditPatronPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<Patron | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<Patron>('patrons', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Patrons', href: '/admin/community/patrons' },
          { label: item?.name ?? 'Loading' },
        ]}
        title={item?.name ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <PatronForm initial={item} />}
    </>
  )
}
