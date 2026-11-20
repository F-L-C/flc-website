import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { fetchEditorialItems, fetchEditorialItem } from '@/lib/editorialContent'
import ArticleReader from '@/components/editorial/ArticleReader'

export async function generateStaticParams() {
  const items = await fetchEditorialItems()
  return items.filter(i => i.type !== 'newsletter').map(i => ({ slug: i.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = await fetchEditorialItem(slug)
  return { title: item ? `${item.title} — FLC Editorial` : 'Not Found' }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const item = await fetchEditorialItem(slug)
  if (!item || item.type === 'newsletter') notFound()

  // Pick 3 related — same category first, else just the next 3 non-self.
  const items = await fetchEditorialItems()
  const sameCategory = items.filter(
    i => i.slug !== item.slug && i.category === item.category,
  )
  const otherwise = items.filter(
    i => i.slug !== item.slug && !sameCategory.some(s => s.slug === i.slug),
  )
  const related = [...sameCategory, ...otherwise].slice(0, 3)

  return <ArticleReader item={item} related={related} />
}
