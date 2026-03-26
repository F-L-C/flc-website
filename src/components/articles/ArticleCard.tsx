import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Article, Member } from '@/lib/types'

interface Props {
  article: Article
  author?: Member
}

export default function ArticleCard({ article, author }: Props) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-muted hover:border-primary transition-colors"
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
        <h3 className="font-heading text-xl font-semibold text-text-dark group-hover:text-primary transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="mt-2 font-body text-sm text-text-dark/60 line-clamp-2">{article.excerpt}</p>
        {author && (
          <div className="mt-4 flex items-center gap-2 text-xs font-body text-text-dark/50">
            <span>By {author.name}</span>
            <span>·</span>
            <span>{article.date}</span>
          </div>
        )}
      </div>
    </Link>
  )
}
