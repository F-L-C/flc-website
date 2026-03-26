import Image from 'next/image'
import Link from 'next/link'
import Tag from '@/components/ui/Tag'
import type { Event, Article, Member } from '@/lib/types'

interface Props {
  events: Event[]
  articles: Article[]
  featuredMember: Member
}

export default function HighlightsGrid({ events, articles, featuredMember }: Props) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Recent Events — span 1 col each */}
        {events.slice(0, 2).map(event => (
          <Link
            key={event.id}
            href="/events"
            className="group relative overflow-hidden rounded-2xl bg-muted border border-muted hover:border-primary transition-colors"
          >
            <div className="relative h-48">
              <Image src={event.coverImage} alt={event.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <Tag label={event.type} className="mb-3" />
              <h3 className="font-heading text-xl font-semibold text-text-dark">{event.title}</h3>
              <p className="mt-1 text-sm font-body text-text-dark/60">{event.date}</p>
            </div>
          </Link>
        ))}

        {/* Featured Member */}
        <div className="rounded-2xl bg-primary text-white p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60 mb-2">Featured Member</p>
            <h3 className="font-heading text-2xl font-bold">{featuredMember.name}</h3>
            <p className="mt-1 text-sm text-white/70">{featuredMember.role}</p>
          </div>
          <div className="relative w-20 h-20 rounded-full overflow-hidden mt-4 border-2 border-white/30">
            <Image src={featuredMember.photo} alt={featuredMember.name} fill className="object-cover" />
          </div>
          <p className="mt-4 text-sm text-white/80 italic">"{featuredMember.funFact}"</p>
          <Link href="/members" className="mt-4 text-sm font-semibold underline underline-offset-2 hover:text-white/80 transition-colors">
            Meet all members →
          </Link>
        </div>

        {/* Recent Articles */}
        {articles.slice(0, 3).map(article => (
          <Link
            key={article.id}
            href={`/articles/${article.slug}`}
            className="group rounded-2xl bg-white border border-muted hover:border-primary transition-colors p-5"
          >
            <Tag label={article.language} className="mb-3" />
            <h3 className="font-heading text-lg font-semibold text-text-dark group-hover:text-primary transition-colors">
              {article.title}
            </h3>
            <p className="mt-2 text-sm font-body text-text-dark/60 line-clamp-2">{article.excerpt}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
