import type { Metadata } from 'next'
import { getLanguages, getClasses } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'
import LanguageFamilyTree from '@/components/languages/LanguageFamilyTree'
import ClassesPreview from '@/components/classes/ClassesPreview'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()
  const classes = getClasses()

  return (
    <div>
      <LanguageFamilyTree />

      <div className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeading
          title="Our Languages"
          subtitle="Explore Spanish, French, Japanese, German, and Italian — with study materials, scholarships, and interactive quizzes."
          center
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {languages.map(language => (
            <LanguageCard key={language.id} language={language} />
          ))}
        </div>
      </div>

      <ClassesPreview classes={classes} />
    </div>
  )
}
