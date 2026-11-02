'use client'

import { useMemo, useState } from 'react'
import type { EditorialItem } from '@/lib/editorialContent'
import EditorialMasthead from './EditorialMasthead'
import EditorialFilterBar, { type SortOrder, type Category } from './EditorialFilterBar'
import VolumeSpinesHero from './VolumeSpinesHero'
import EditorsDesk from './EditorsDesk'
import MagazineRack from './MagazineRack'
import EditorialIndex from './EditorialIndex'
import VinylWall from './VinylWall'

export default function EditorialPage({ items }: { items: EditorialItem[] }) {
  const [sort, setSort] = useState<SortOrder>('newest')
  const [category, setCategory] = useState<Category>('all')

  const sorted = useMemo(() => {
    const arr = [...items]
    arr.sort((a, b) => {
      const d = new Date(b.date).getTime() - new Date(a.date).getTime()
      return sort === 'newest' ? d : -d
    })
    return arr
  }, [items, sort])

  const show = (t: Category) => category === 'all' || category === t

  const corner = items
    .filter(i => i.cornerOfTheWeek)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const newsletters = sorted.filter(i => i.type === 'newsletter')
  const articles    = sorted.filter(i => i.type === 'article')
  const recs        = sorted.filter(i => i.type === 'recommendation')
  // Spines include everything, chronological ASC so oldest ← newest
  const allChrono = [...items].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

  // Primary issue number for masthead
  const headlineIssue = corner.find(i => i.issueNumber)?.issueNumber ?? 7

  return (
    <main style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}>
      <EditorialMasthead issueNo={headlineIssue} />

      {/* Add top padding equal to nav(72) + masthead(~34) so content clears both */}
      <div style={{ paddingTop: '34px' }}>
        <VolumeSpinesHero issues={allChrono} />

        {corner.length > 0 && <EditorsDesk items={corner} />}

        {/* Filter + Newsletters packed into one viewport */}
        <div className="w-full h-screen flex flex-col overflow-hidden">
          <EditorialFilterBar
            sort={sort}
            onSort={setSort}
            category={category}
            onCategory={setCategory}
          />
          {show('newsletters') && newsletters.length > 0 && (
            <div className="flex-1 min-h-0">
              <MagazineRack items={newsletters} />
            </div>
          )}
        </div>

        {/* Articles — its own viewport, TOC layout */}
        {show('articles') && articles.length > 0 && (
          <div className="w-full h-screen overflow-hidden">
            <EditorialIndex items={articles} />
          </div>
        )}

        {/* Recommendations — its own viewport, Vinyl Wall */}
        {show('recommendations') && recs.length > 0 && (
          <div className="w-full h-screen overflow-hidden">
            <VinylWall items={recs} />
          </div>
        )}
      </div>
    </main>
  )
}
