import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getEventById, getGalleries, getGalleryByEventId } from '@/lib/data'
import GalleryGrid from '@/components/events/GalleryGrid'
import SectionHeading from '@/components/ui/SectionHeading'

export async function generateStaticParams() {
  return getGalleries().map(g => ({ id: g.event }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const gallery = getGalleryByEventId(id)
  return { title: gallery ? `${gallery.title} — FLC MITAOE` : 'Gallery Not Found' }
}

export default async function GalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const gallery = getGalleryByEventId(id)
  if (!gallery) notFound()

  getEventById(id) // preload event data

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <Link href="/events" className="text-sm font-body text-primary hover:text-accent mb-8 inline-block">
        ← Back to Events
      </Link>
      <SectionHeading title={gallery.title} subtitle={gallery.date} />
      <GalleryGrid images={gallery.images} />
    </div>
  )
}
