import PageHeader from '@/components/admin/PageHeader'
import LanguageResourceForm from '@/components/admin/forms/LanguageResourceForm'

export default function NewResourcePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Resources', href: '/admin/languages/resources' },
          { label: 'New' },
        ]}
        title="New resource"
      />
      <LanguageResourceForm />
    </>
  )
}
