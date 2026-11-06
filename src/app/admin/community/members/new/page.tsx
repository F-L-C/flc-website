import PageHeader from '@/components/admin/PageHeader'
import MemberForm from '@/components/admin/forms/MemberForm'

export default function NewMemberPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Community' },
          { label: 'Members', href: '/admin/community/members' },
          { label: 'New' },
        ]}
        title="New member"
      />
      <MemberForm />
    </>
  )
}
