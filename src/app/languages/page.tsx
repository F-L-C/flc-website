import type { Metadata } from 'next'
import { getLanguages, getClasses, getCountries } from '@/lib/data'
import LanguageCard from '@/components/languages/LanguageCard'
import SectionHeading from '@/components/ui/SectionHeading'
import LanguageFamilyTree from '@/components/languages/LanguageFamilyTree'
import ClassesPreview from '@/components/classes/ClassesPreview'
import WorldLanguageMap from '@/components/languages/WorldLanguageMap'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()
  const classes = getClasses()
  const countries = getCountries()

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

      <WorldLanguageMap countries={countries} />

      <section className="bg-white py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span
            className="block font-heading text-7xl leading-none select-none mb-4"
            style={{ color: '#145a62', opacity: 0.18 }}
            aria-hidden="true"
          >
            &ldquo;
          </span>
          <blockquote
            className="font-heading text-2xl md:text-3xl lg:text-4xl leading-snug"
            style={{ color: '#0f1f21' }}
          >
            Even if we speak different languages,<br className="hidden sm:block" /> there is always one language between us all.
          </blockquote>
          <p className="mt-6 font-body text-sm tracking-widest uppercase" style={{ color: '#145a62' }}>
            Foreign Language Club
          </p>
        </div>
      </section>
    </div>
  )
}
