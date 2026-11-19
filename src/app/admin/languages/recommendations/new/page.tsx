import PageHeader from '@/components/admin/PageHeader'
import LanguageRecommendationForm from '@/components/admin/forms/LanguageRecommendationForm'

export default function NewRecommendationPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Recommendations', href: '/admin/languages/recommendations' },
          { label: 'New' },
        ]}
        title="New recommendation"
      />
      <LanguageRecommendationForm />
    </>
  )
}
