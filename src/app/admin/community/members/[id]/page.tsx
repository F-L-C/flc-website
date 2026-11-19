'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import MemberForm from '@/components/admin/forms/MemberForm'
import { api } from '@/lib/admin/api'
import type { Member } from '@/lib/admin/schemas'

export default function EditMemberPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<Member | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<Member>('members', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Members', href: '/admin/community/members' },
          { label: item?.name ?? 'Loading' },
        ]}
        title={item?.name ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <MemberForm initial={item} />}
    </>
  )
}
