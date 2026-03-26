import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import ReactMarkdown from 'react-markdown'
import { getArticles, getArticleBySlug, getMemberById, getArticlesByLanguage } from '@/lib/data'
import Tag from '@/components/ui/Tag'
import ArticleCard from '@/components/articles/ArticleCard'
import ReadingProgress from '@/components/articles/ReadingProgress'

export async function generateStaticParams() {
  return getArticles().map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  return { title: article ? `${article.title} — FLC MITAOE` : 'Article Not Found' }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticleBySlug(slug)
  if (!article) notFound()

  const author = getMemberById(article.author)
  const related = getArticlesByLanguage(article.language).filter(a => a.slug !== slug).slice(0, 3)

  return (
    <>
      <ReadingProgress />
      <article className="max-w-3xl mx-auto px-6 py-20">
        {/* Header */}
        <div className="mb-8">
          <Tag label={article.language} className="mb-4" />
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-text-dark">{article.title}</h1>
          {author && (
            <div className="mt-4 flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image src={author.photo} alt={author.name} fill className="object-cover" />
              </div>
              <div>
                <p className="font-body text-sm font-semibold text-text-dark">{author.name}</p>
                <p className="font-body text-xs text-text-dark/50">{article.date}</p>
              </div>
            </div>
          )}
        </div>

        {/* Cover Image */}
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-10">
          <Image src={article.coverImage} alt={article.title} fill className="object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none font-body prose-headings:font-heading prose-a:text-primary">
          <ReactMarkdown>{article.content}</ReactMarkdown>
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap gap-2">
          {article.tags.map(tag => <Tag key={tag} label={tag} />)}
        </div>

        {/* Author Card */}
        {author && (
          <div className="mt-12 p-6 rounded-2xl bg-muted border border-muted">
            <p className="font-body text-xs uppercase tracking-widest text-text-dark/50 mb-3">About the Author</p>
            <div className="flex items-start gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0">
                <Image src={author.photo} alt={author.name} fill className="object-cover" />
              </div>
              <div>
                <h3 className="font-heading text-xl font-semibold text-text-dark">{author.name}</h3>
                <p className="font-body text-sm text-text-dark/60">{author.role}</p>
                <p className="mt-2 font-body text-sm text-text-dark/70">{author.bio}</p>
              </div>
            </div>
          </div>
        )}
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="bg-muted py-16">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-heading text-3xl font-bold text-text-dark mb-8">More in {article.language}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map(a => <ArticleCard key={a.id} article={a} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
