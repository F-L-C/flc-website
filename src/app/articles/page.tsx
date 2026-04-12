import type { Metadata } from 'next'
import { getArticles, getArticleOfTheWeek, getMembers, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import SearchFilter from '@/components/articles/SearchFilter'
import ArticleOfTheWeek from '@/components/articles/ArticleOfTheWeek'

export const metadata: Metadata = {
  title: 'Articles — FLC MITAOE',
  description: 'Read articles written by FLC members on language, culture, and linguistics.',
}

export default function ArticlesPage() {
  const articles = getArticles()
  const articleOfTheWeek = getArticleOfTheWeek()
  const members = getMembers()
  const languages = getLanguages().map(l => l.slug)
  const featuredAuthor = articleOfTheWeek ? members.find(member => member.id === articleOfTheWeek.author) : undefined

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <SectionHeading title="Articles" subtitle="Language insights, tips, and cultural stories from our members." />
      <ArticleOfTheWeek article={articleOfTheWeek} author={featuredAuthor} />
      <SearchFilter articles={articles} members={members} languages={languages} />
    </div>
  )
}
