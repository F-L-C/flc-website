import type { Metadata } from 'next'
import { getLanguages } from '@/lib/data'
import { fetchUntranslatableWords } from '@/lib/publicApi'
import LanguageStarMap from '@/components/languages-page/LanguageStarMap'
import LanguageBento from '@/components/languages-page/LanguageBento'
import LanguageQuiz from '@/components/languages-page/LanguageQuiz'
import UntranslatableMarquee from '@/components/languages-page/UntranslatableMarquee'

export const metadata: Metadata = {
  title: 'Languages — FLC MITAOE',
  description: 'Explore the five languages taught by the Foreign Language Club.',
}

// Languages themselves are a closed set (Spanish / French / Japanese /
// German / Italian) with rich per-language metadata the backend doesn't
// track (nativeScript, flag, tagline, facts, studyMaterial, scholarships,
// etc.), so the list stays sourced from src/lib/data.ts. Only the
// Untranslatable Marquee is backend-driven when there are entries.
export default async function LanguagesPage() {
  const languages = getLanguages()
  const backendWords = await fetchUntranslatableWords()
  const words = backendWords.length
    ? backendWords.map(w => ({
        word: w.word,
        lang: w.language,
        translation: w.translation,
        pronounce: w.pronunciation ?? '',
      }))
    : undefined

  return (
    <div>
      <LanguageStarMap />
      <LanguageBento languages={languages} />
      <LanguageQuiz />
      <UntranslatableMarquee words={words} />
    </div>
  )
}
