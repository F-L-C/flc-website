import type { Metadata } from 'next'
import { getClasses } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import ClassCard from '@/components/classes/ClassCard'

export const metadata: Metadata = {
  title: 'Classes — FLC MITAOE',
  description: 'Join our weekly language classes in Spanish, French, Japanese, German, and Italian.',
}

export default function ClassesPage() {
  const classes = getClasses()

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <SectionHeading
        title="Learn With Us"
        subtitle="Join our language classes and start speaking today."
        center
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        {classes.map(c => (
          <ClassCard key={c.languageId} classInfo={c} />
        ))}
      </div>
    </div>
  )
}
