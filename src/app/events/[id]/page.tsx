import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fetchAllEvents, fetchEvent, fetchRelated } from '@/lib/eventsContent'
import EventReader from '@/components/events-detail/EventReader'

export async function generateStaticParams() {
  const all = await fetchAllEvents()
  return all.map(e => ({ id: e.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const event = await fetchEvent(id)
  return { title: event ? `${event.title} — FLC Events` : 'Not Found' }
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await fetchEvent(id)
  if (!event) notFound()
  const related = await fetchRelated(id, 3)
  return <EventReader item={event} related={related} />
}
