import type { Metadata } from 'next'
import { fetchEditorialItems } from '@/lib/editorialContent'
import EditorialPage from '@/components/editorial/EditorialPage'

export const metadata: Metadata = {
  title: 'Editorial — FLC MITAOE',
  description: 'Articles, newsletters, and recommendations from the Foreign Language Club.',
}

export default async function Page() {
  const items = await fetchEditorialItems()
  return <EditorialPage items={items} />
}
