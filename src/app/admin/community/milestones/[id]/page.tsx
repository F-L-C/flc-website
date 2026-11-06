'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import MilestoneForm from '@/components/admin/forms/MilestoneForm'
import { api } from '@/lib/admin/api'
import type { Milestone } from '@/lib/admin/schemas'

export default function EditMilestonePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<Milestone | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<Milestone>('milestones', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Milestones', href: '/admin/community/milestones' },
          { label: item?.title ?? 'Loading' },
        ]}
        title={item?.title ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <MilestoneForm initial={item} />}
    </>
  )
}
