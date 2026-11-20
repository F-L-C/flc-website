import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchAllEvents, fetchEvent } from '@/lib/eventsContent'
import GalleryGrid from '@/components/events/GalleryGrid'
import SectionHeading from '@/components/ui/SectionHeading'

export async function generateStaticParams() {
  const all = await fetchAllEvents()
  return all
    .filter(e => e.gallery && e.gallery.length > 0)
    .map(e => ({ id: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const event = await fetchEvent(id)
  return { title: event ? `${event.title} — Gallery — FLC MITAOE` : 'Gallery Not Found' }
}

export default async function GalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const event = await fetchEvent(id)
  if (!event || !event.gallery || event.gallery.length === 0) notFound()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <Link href="/events" className="text-sm font-body text-primary hover:text-accent mb-8 inline-block">
        ← Back to Events
      </Link>
      <SectionHeading title={event.title} subtitle={event.date} />
      <GalleryGrid images={event.gallery.filter(Boolean).map(src => ({ src, caption: '' }))} />
    </div>
  )
}
