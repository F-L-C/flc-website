import type { Metadata } from 'next'
import { getArticles, getMembers, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import SearchFilter from '@/components/articles/SearchFilter'

export const metadata: Metadata = {
  title: 'Articles — FLC MITAOE',
  description: 'Read articles written by FLC members on language, culture, and linguistics.',
}

export default function ArticlesPage() {
  const articles = getArticles()
  const members = getMembers()
  const languages = getLanguages().map(l => l.slug)

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Articles" subtitle="Language insights, tips, and cultural stories from our members." />
      <SearchFilter articles={articles} members={members} languages={languages} />
    </div>
  )
}
