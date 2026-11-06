'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import LanguageResourceForm from '@/components/admin/forms/LanguageResourceForm'
import { api } from '@/lib/admin/api'
import type { LanguageResource } from '@/lib/admin/schemas'

export default function EditResourcePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<LanguageResource | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<LanguageResource>('language-resources', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Resources', href: '/admin/languages/resources' },
          { label: item?.title ?? 'Loading' },
        ]}
        title={item?.title ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <LanguageResourceForm initial={item} />}
    </>
  )
}
