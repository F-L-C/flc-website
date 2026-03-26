import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event } from '@/lib/types'

export default function UpcomingEvents({ events }: { events: Event[] }) {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading text-4xl font-bold text-text-dark">Upcoming Events</h2>
          <Link href="/events" className="text-sm font-body text-primary hover:text-accent transition-colors">
            View all →
          </Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory">
          {events.slice(0, 4).map(event => (
            <div
              key={event.id}
              className="min-w-72 flex-shrink-0 snap-start rounded-2xl border border-muted bg-muted p-6 hover:border-primary transition-colors"
            >
              <Tag label={event.type} className="mb-3" />
              <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
              <div className="mt-3 space-y-1 text-sm font-body text-text-dark/60">
                <p>📅 {event.date}</p>
                <p>🕐 {event.time}</p>
                <p>📍 {event.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
