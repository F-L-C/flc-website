import type { Metadata } from 'next'
import { getTimeline } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import TimelineEntry from '@/components/timeline/TimelineEntry'

export const metadata: Metadata = { title: 'Timeline — FLC MITAOE' }

export default function TimelinePage() {
  const entries = getTimeline()

  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading title="Our Story" subtitle="From a small group of 12 to a thriving multilingual community." center />
      <div className="relative mt-16">
        {/* Vertical line — left on mobile, center on desktop */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-muted md:left-1/2 md:-translate-x-1/2" />
        {entries.map((entry, i) => (
          <TimelineEntry key={entry.id} entry={entry} index={i} />
        ))}
      </div>
    </div>
  )
}
