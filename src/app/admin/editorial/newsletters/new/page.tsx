import PageHeader from '@/components/admin/PageHeader'
import NewsletterForm from '@/components/admin/forms/NewsletterForm'

export default function NewNewsletterPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Editorial' },
          { label: 'Newsletters', href: '/admin/editorial/newsletters' },
          { label: 'New' },
        ]}
        title="New newsletter"
      />
      <NewsletterForm />
    </>
  )
}
