import type { Metadata } from 'next'
import { getLanguages } from '@/lib/data'
import LanguageStarMap from '@/components/languages-page/LanguageStarMap'
import LanguageBento from '@/components/languages-page/LanguageBento'
import LanguageQuiz from '@/components/languages-page/LanguageQuiz'
import UntranslatableMarquee from '@/components/languages-page/UntranslatableMarquee'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

export default function LanguagesPage() {
  const languages = getLanguages()

  return (
    <div>
      <LanguageStarMap />
      <LanguageBento languages={languages} />
      <LanguageQuiz />
      <UntranslatableMarquee />
    </div>
  )
}
