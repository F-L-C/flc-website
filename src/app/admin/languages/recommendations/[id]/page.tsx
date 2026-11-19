'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import LanguageRecommendationForm from '@/components/admin/forms/LanguageRecommendationForm'
import { api } from '@/lib/admin/api'
import type { LanguageRecommendation } from '@/lib/admin/schemas'

export default function EditLanguageRecommendationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [item, setItem] = useState<LanguageRecommendation | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<LanguageRecommendation>('language-recommendations', id)
      .then(setItem)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Recommendations', href: '/admin/languages/recommendations' },
          { label: item?.title ?? 'Loading' },
        ]}
        title={item?.title ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {item && <LanguageRecommendationForm initial={item} />}
    </>
  )
}
