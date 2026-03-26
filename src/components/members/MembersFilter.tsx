'use client'
import { useState, useMemo } from 'react'
import MemberCard from './MemberCard'
import type { Member, Language } from '@/lib/types'

interface Props {
  members: Member[]
  languages: Language[]
}

export default function MembersFilter({ members, languages }: Props) {
  const [activeLanguage, setActiveLanguage] = useState<string | null>(null)

  const filtered = useMemo(() => {
    if (!activeLanguage) return members
    return members.filter(m => m.languages.includes(activeLanguage))
  }, [members, activeLanguage])

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter by language">
        <button
          onClick={() => setActiveLanguage(null)}
          className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${!activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
        >
          All
        </button>
        {languages.map(lang => (
          <button
            key={lang.id}
            onClick={() => setActiveLanguage(lang.slug === activeLanguage ? null : lang.slug)}
            aria-pressed={lang.slug === activeLanguage}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${lang.slug === activeLanguage ? 'bg-primary text-white border-primary' : 'border-muted text-text-dark hover:border-primary'}`}
          >
            {lang.flag} {lang.name}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map(m => <MemberCard key={m.id} member={m} />)}
      </div>
    </div>
  )
}
