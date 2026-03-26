'use client'
import { useState, useMemo } from 'react'
import ArticleCard from './ArticleCard'
import type { Article, Member } from '@/lib/types'

interface Props {
  articles: Article[]
  members: Member[]
  languages: string[]
}

export default function SearchFilter({ articles, members, languages }: Props) {
  const [query, setQuery] = useState('')
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null)

  const filtered = useMemo(() => {
    return articles.filter(a => {
      const matchesLanguage = !activeLanguage || a.language === activeLanguage
      const q = query.toLowerCase()
      const matchesSearch = !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q) || a.tags.some(t => t.toLowerCase().includes(q))
      return matchesLanguage && matchesSearch
    })
  }, [articles, query, activeLanguage])

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        <input
          type="search"
          placeholder="Search articles..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          aria-label="Search articles"
          className="flex-1 px-4 py-3 rounded-lg border border-muted bg-white font-body text-sm focus:outline-none focus:border-primary transition-colors"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by language">
          <button
            onClick={() => setActiveLanguage(null)}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${!activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
          >
            All
          </button>
          {languages.map(lang => (
            <button
              key={lang}
              onClick={() => setActiveLanguage(lang === activeLanguage ? null : lang)}
              aria-pressed={lang === activeLanguage}
              className={`px-4 py-2 rounded-full text-sm font-body border transition-colors capitalize ${lang === activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-center font-body text-text-dark/50 py-16">No articles found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              author={members.find(m => m.id === article.author)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
