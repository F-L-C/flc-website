import type { Metadata } from 'next'
import { getTimeline } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import TimelineList from '@/components/timeline/TimelineList'

export const metadata: Metadata = { title: 'Timeline — FLC MITAOE' }

export default function TimelinePage() {
  const entries = getTimeline()

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading title="Our Story" subtitle="From a small group of 12 to a thriving multilingual community." center />
      <TimelineList entries={entries} />
    </div>
  )
}
