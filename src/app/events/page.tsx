import type { Metadata } from 'next'
import { fetchUpcoming, fetchPast, fetchPastYears } from '@/lib/eventsContent'
import DepartureBoardHero from '@/components/events-detail/DepartureBoardHero'
import TicketStubs from '@/components/events-detail/TicketStubs'
import RubberStampArchive from '@/components/events-detail/RubberStampArchive'

export const metadata: Metadata = {
  title: 'Events — FLC MITAOE',
  description: 'The Foreign Language Club events timetable, from the founding in 2019 to the next date on the calendar.',
}

export default async function EventsPage() {
  const [upcoming, past, years] = await Promise.all([
    fetchUpcoming(),
    fetchPast(),
    fetchPastYears(),
  ])
  return (
    <main style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}>
      <DepartureBoardHero upcoming={upcoming} />
      <TicketStubs items={upcoming} />
      <RubberStampArchive items={past} years={years} />
    </main>
  )
}
