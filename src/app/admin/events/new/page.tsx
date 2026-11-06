import PageHeader from '@/components/admin/PageHeader'
import EventForm from '@/components/admin/forms/EventForm'

export default function NewEventPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: 'Events', href: '/admin/events' },
          { label: 'New' },
        ]}
        title="New event"
      />
      <EventForm />
    </>
  )
}
