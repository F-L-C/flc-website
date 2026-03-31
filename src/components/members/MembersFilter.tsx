'use client'
import { useState } from 'react'
import HiveGrid from './HiveGrid'
import type { Member } from '@/lib/types'

interface Props {
  members: Member[]
  joinedYears: number[]
}

export default function MembersFilter({ members, joinedYears }: Props) {
  const [activeYear, setActiveYear] = useState<number | null>(null)

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter by batch year">
        <button
          onClick={() => setActiveYear(null)}
          className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${!activeYear ? 'bg-primary text-white border-primary' : 'border border-muted text-muted hover:border-primary'}`}
        >
          All
        </button>
        {joinedYears.map(year => (
          <button
            key={year}
            onClick={() => setActiveYear(activeYear === year ? null : year)}
            aria-pressed={activeYear === year}
            className={`px-4 py-2 rounded-full text-sm font-body border transition-colors ${activeYear === year ? 'bg-primary text-white border-primary' : 'border border-muted text-muted hover:border-primary'}`}
          >
            {year}
          </button>
        ))}
      </div>
      <HiveGrid members={members} activeYear={activeYear} />
    </div>
  )
}
