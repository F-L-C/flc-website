import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fetchEditorialItems, fetchEditorialItem } from '@/lib/editorialContent'
import NewsletterReader from '@/components/editorial/NewsletterReader'

export async function generateStaticParams() {
  const items = await fetchEditorialItems()
  return items.filter(i => i.type === 'newsletter').map(i => ({ slug: i.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = await fetchEditorialItem(slug)
  return { title: item ? `${item.title} — FLC Newsletter` : 'Not Found' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await fetchEditorialItem(slug)
  if (!item || item.type !== 'newsletter') notFound()
  return <NewsletterReader item={item} />
}
