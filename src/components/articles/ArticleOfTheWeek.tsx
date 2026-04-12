import Image from 'next/image'
import type { Article, Member } from '@/lib/types'
import Tag from '@/components/ui/Tag'
import Button from '@/components/ui/Button'

interface ArticleOfTheWeekProps {
  article?: Article
  author?: Member
}

function getAuthorInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .map(part => part[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('')
}

function getEstimatedReadTime(content: string): string {
  return `${Math.ceil(content.split(' ').length / 200)} min read`
}

export default function ArticleOfTheWeek({ article, author }: ArticleOfTheWeekProps) {
  if (!article) return null

  const authorName = author?.name ?? 'FLC Member'
  const authorInitials = getAuthorInitials(authorName)
  const readTime = getEstimatedReadTime(article.content)

  return (
    <section className="mt-12 mb-12">
      <div className="relative mb-8">
        <div className="absolute inset-x-0 top-1/2 h-px bg-primary/20 -translate-y-1/2" aria-hidden />
        <h2 className="relative mx-auto w-fit bg-white px-6 tracking-widest uppercase text-primary text-base font-bold font-body">
          ✦ ARTICLE OF THE WEEK
        </h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-primary/20 bg-muted">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[260px] md:min-h-[340px]">
            <Image src={article.coverImage} alt={article.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            <span className="absolute top-4 right-4 rounded-full bg-primary px-3 py-1 text-xs font-body font-semibold uppercase tracking-wider text-white">
              THIS WEEK
            </span>
          </div>

          <div className="p-6 md:p-8 flex flex-col">
            <div className="mb-4 flex flex-wrap gap-2">
              <Tag label={article.language} />
              {article.tags.filter(tag => tag !== article.language).map(tag => (
                <Tag key={tag} label={tag} />
              ))}
            </div>

            <h3 className="font-heading text-3xl md:text-4xl font-bold text-primary">{article.title}</h3>
            <p className="mt-4 font-body text-text-dark/80 leading-relaxed">{article.excerpt}</p>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-primary text-white font-body text-sm font-semibold flex items-center justify-center">
                {authorInitials}
              </div>
              <div className="font-body text-sm text-text-dark/70">
                <p className="font-semibold text-text-dark">{authorName}</p>
                <p>
                  {article.date} · {readTime}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <Button href={`/articles/${article.slug}`} aria-label={`Read article ${article.title}`}>
                Read article →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
