import PageHeader from '@/components/admin/PageHeader'
import PatronForm from '@/components/admin/forms/PatronForm'

export default function NewPatronPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Patrons', href: '/admin/community/patrons' },
          { label: 'New' },
        ]}
        title="New patron"
      />
      <PatronForm />
    </>
  )
}
