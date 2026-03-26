import type { Metadata } from 'next'
import { getUpcomingEvents, getPastEvents, getGalleries } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import EventsTabs from '@/components/events/EventsTabs'

export const metadata: Metadata = { title: 'Events — FLC MITAOE' }

export default function EventsPage() {
  const upcoming = getUpcomingEvents()
  const past = getPastEvents()
  const galleries = getGalleries()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Events" subtitle="Past gatherings and upcoming happenings." />
      <EventsTabs upcoming={upcoming} past={past} galleries={galleries} />
    </div>
  )
}
