import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getLanguages, getLanguageBySlug } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import FactsCarousel from '@/components/languages/FactsCarousel'
import StudyMaterialCard from '@/components/languages/StudyMaterialCard'
import ScholarshipCard from '@/components/languages/ScholarshipCard'
import QuizWidget from '@/components/languages/QuizWidget'
import RecommendationsSection from '@/components/languages/RecommendationsSection'

export async function generateStaticParams() {
  return getLanguages().map(l => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const lang = getLanguageBySlug(slug)
  return { title: lang ? `${lang.name} — FLC MITAOE` : 'Language Not Found' }
}

export default async function LanguagePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const language = getLanguageBySlug(slug)
  if (!language) notFound()

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary to-accent text-white py-24 px-6 text-center">
        <div className="text-8xl mb-4">{language.flag}</div>
        <p className="font-body text-sm uppercase tracking-[0.3em] text-white/60 mb-2">{language.name}</p>
        <h1 className="font-heading text-6xl md:text-8xl font-bold">{language.nativeScript}</h1>
        <p className="mt-4 font-body text-lg text-white/70 max-w-xl mx-auto">{language.tagline}</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-20 space-y-20">
        {/* About */}
        <section>
          <SectionHeading title={`About ${language.name}`} />
          <p className="font-body text-lg text-text-dark/70 leading-relaxed">{language.about}</p>
        </section>

        {/* Facts */}
        <section>
          <SectionHeading title="Fun Facts" />
          <FactsCarousel facts={language.facts} />
        </section>

        {/* Study Materials */}
        <section>
          <SectionHeading title="Study Materials" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {language.studyMaterial.map((m, i) => (
              <StudyMaterialCard key={i} material={m} />
            ))}
          </div>
        </section>

        {/* Scholarships */}
        <section>
          <SectionHeading title="Scholarships & Opportunities" />
          <div className="space-y-4">
            {language.scholarships.map((s, i) => (
              <ScholarshipCard key={i} scholarship={s} />
            ))}
          </div>
        </section>

        {/* Quiz */}
        <section>
          <SectionHeading title="Test Your Knowledge" subtitle={`A quick ${language.name} quiz`} />
          <QuizWidget questions={language.quizzes} />
        </section>

        {/* Recommendations */}
        <section>
          <SectionHeading
            title="Discover More"
            subtitle={`Food, places, music & movies from the ${language.name}-speaking world`}
          />
          <RecommendationsSection recommendations={language.recommendations} />
        </section>
      </div>
    </div>
  )
}
