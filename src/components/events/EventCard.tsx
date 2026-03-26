import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event, Gallery } from '@/lib/types'

interface Props {
  event: Event
  gallery?: Gallery
  upcoming?: boolean
}

export default function EventCard({ event, gallery, upcoming }: Props) {
  return (
    <div className="rounded-2xl border border-muted bg-white overflow-hidden hover:border-primary transition-colors">
      <div className="relative h-48">
        <Image src={event.coverImage} alt={event.title} fill className="object-cover" />
        <div className="absolute top-3 left-3">
          <Tag label={event.type} className="bg-white/90 backdrop-blur-sm" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
        <div className="mt-2 space-y-1 text-sm font-body text-text-dark/60">
          <p>📅 {event.date}{event.time ? ` · ${event.time}` : ''}</p>
          <p>📍 {event.location}</p>
        </div>
        <p className="mt-3 font-body text-sm text-text-dark/70 line-clamp-2">{event.description}</p>
        {!upcoming && gallery && (
          <Link
            href={`/events/${event.id}/gallery`}
            className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
          >
            View Gallery →
          </Link>
        )}
      </div>
    </div>
  )
}
