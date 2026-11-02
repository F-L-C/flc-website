import type { Metadata } from 'next'
import { EDITORIAL_ITEMS } from '@/lib/editorialContent'
import EditorialPage from '@/components/editorial/EditorialPage'

export const metadata: Metadata = {
  title: 'Editorial — FLC MITAOE',
  description: 'Articles, newsletters, and recommendations from the Foreign Language Club.',
}

export default function Page() {
  return <EditorialPage items={EDITORIAL_ITEMS} />
}
