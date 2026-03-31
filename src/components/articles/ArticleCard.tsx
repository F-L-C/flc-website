import Image from 'next/image'
import Link from 'next/link'
import type { Article, Member } from '@/lib/types'

interface Props {
  article: Article
  author?: Member
}

function parseDateBadge(dateStr: string) {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return { day: '', month: '', year: '' }
  return {
    day: d.getDate().toString(),
    month: d.toLocaleString('en', { month: 'short' }),
    year: d.getFullYear().toString(),
  }
}

export default function ArticleCard({ article, author }: Props) {
  const { day, month, year } = parseDateBadge(article.date)

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group relative block bg-white min-w-[270px] h-[470px] shadow-md hover:shadow-2xl transition-shadow duration-300 overflow-hidden"
    >
      {/* Thumbnail — full card, darkens and zooms on hover */}
      <div className="absolute inset-0 bg-black overflow-hidden">
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-110 group-hover:opacity-60"
          sizes="400px"
        />
      </div>

      {/* Date badge */}
      {day && (
        <div className="absolute top-5 right-5 z-10 w-[55px] h-[55px] rounded-full bg-primary flex flex-col items-center justify-center text-white font-bold">
          <span className="text-[17px] leading-none">{day}</span>
          <span className="text-[10px] uppercase leading-none mt-0.5">{month}</span>
          <span className="text-[9px] leading-none mt-0.5 opacity-80">{year}</span>
        </div>
      )}

      {/* Content panel — anchored to bottom */}
      <div className="absolute bottom-0 left-0 right-0 bg-white p-7">
        {/* Language label — floats above the panel */}
        <span className="absolute -top-[34px] left-0 bg-primary text-white text-[13px] font-semibold uppercase px-4 py-2.5 font-body tracking-wide">
          {article.language}
        </span>

        <h3 className="font-heading text-[22px] font-bold text-text-dark leading-tight">
          {article.title}
        </h3>

        {/* Description — hidden by default, reveals on hover */}
        <p className="font-body text-sm text-text-dark/60 leading-relaxed mt-3 max-h-0 overflow-hidden opacity-0 group-hover:max-h-40 group-hover:opacity-100 transition-all duration-300">
          {article.excerpt}
        </p>

        {/* Meta */}
        <div className="mt-6 flex items-center gap-3 text-xs font-body text-text-dark/40">
          {author && (
            <>
              <span>By {author.name}</span>
              <span>·</span>
            </>
          )}
          <span>{article.date}</span>
        </div>
      </div>
    </Link>
  )
}
