import PageHeader from '@/components/admin/PageHeader'
import MilestoneForm from '@/components/admin/forms/MilestoneForm'

export default function NewMilestonePage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Milestones', href: '/admin/community/milestones' },
          { label: 'New' },
        ]}
        title="New milestone"
      />
      <MilestoneForm />
    </>
  )
}
