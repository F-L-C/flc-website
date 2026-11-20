import type { Metadata } from 'next'
import { getTimeline } from '@/lib/data'
import { fetchMilestones } from '@/lib/milestonesContent'
import type { TimelineEntry } from '@/lib/types'
import SectionHeading from '@/components/ui/SectionHeading'
import TimelineList from '@/components/timeline/TimelineList'

export const metadata: Metadata = { title: 'Timeline — FLC MITAOE' }

export default async function TimelinePage() {
  const milestones = await fetchMilestones()
  const entries: TimelineEntry[] = milestones.length
    ? milestones.map((m, i) => ({
        id: String(i),
        year: m.year,
        month: m.month,
        title: m.title,
        description: m.body,
      }))
    : getTimeline()

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading title="Our Story" subtitle="From a small group of 12 to a thriving multilingual community." center />
      <TimelineList entries={entries} />
    </div>
  )
}
