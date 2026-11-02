import Link from 'next/link'
import ArticleCard from '@/components/articles/ArticleCard'
import type { Article } from '@/lib/types'

export default function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <section className="bg-muted py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading text-4xl font-bold text-text-dark">Latest Articles</h2>
          <Link href="/editorial" className="text-sm font-body text-primary hover:text-accent transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </section>
  )
}
