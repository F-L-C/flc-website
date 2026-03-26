import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Article } from '@/lib/types'

export default function LatestArticles({ articles }: { articles: Article[] }) {
  return (
    <section className="bg-muted py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-heading text-4xl font-bold text-text-dark">Latest Articles</h2>
          <Link href="/articles" className="text-sm font-body text-primary hover:text-accent transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.slice(0, 3).map(article => (
            <Link
              key={article.id}
              href={`/articles/${article.slug}`}
              className="group bg-white rounded-2xl overflow-hidden border border-muted hover:border-primary transition-colors"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <Tag label={article.language} className="mb-3" />
                <h3 className="font-heading text-xl font-semibold text-text-dark group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 text-sm font-body text-text-dark/60 line-clamp-2">{article.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
