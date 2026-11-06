import PageHeader from '@/components/admin/PageHeader'
import ArticleForm from '@/components/admin/forms/ArticleForm'

export default function NewRecommendationPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Editorial' },
          { label: 'Recommendations', href: '/admin/editorial/recommendations' },
          { label: 'New' },
        ]}
        title="New recommendation"
      />
      <ArticleForm recommendation />
    </>
  )
}
