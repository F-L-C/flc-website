import PageHeader from '@/components/admin/PageHeader'
import ArticleForm from '@/components/admin/forms/ArticleForm'

export default function NewArticlePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Editorial' },
          { label: 'Articles', href: '/admin/editorial/articles' },
          { label: 'New' },
        ]}
        title="New article"
      />
      <ArticleForm />
    </>
  )
}
