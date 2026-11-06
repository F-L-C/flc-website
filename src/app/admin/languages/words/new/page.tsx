import PageHeader from '@/components/admin/PageHeader'
import WordForm from '@/components/admin/forms/WordForm'

export default function NewWordPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Languages' },
          { label: 'Untranslatable words', href: '/admin/languages/words' },
          { label: 'New' },
        ]}
        title="New word"
      />
      <WordForm />
    </>
  )
}
