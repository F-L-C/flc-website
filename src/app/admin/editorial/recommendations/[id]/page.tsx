'use client'

import { use, useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import ArticleForm from '@/components/admin/forms/ArticleForm'
import { api } from '@/lib/admin/api'
import type { Article } from '@/lib/admin/schemas'

export default function EditRecommendationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [article, setArticle] = useState<Article | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .get<Article>('articles', id)
      .then(setArticle)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load'))
  }, [id])

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Editorial' },
          { label: 'Recommendations', href: '/admin/editorial/recommendations' },
          { label: article?.title ?? 'Loading' },
        ]}
        title={article?.title ?? 'Loading…'}
      />
      {err && (
        <div className="text-sm px-3 py-2 rounded-md" style={{ background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)', color: 'var(--ad-danger)', border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)' }}>
          {err}
        </div>
      )}
      {article && <ArticleForm initial={article} recommendation />}
    </>
  )
}
