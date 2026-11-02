import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getLanguages, getLanguageBySlug } from '@/lib/data'
import { LANG_PAGE_CONTENT } from '@/lib/languagePageContent'
import { LANG_RESOURCES } from '@/lib/languageResources'
import { LANG_SIGNATURE } from '@/lib/languageSignature'
import LangHero from '@/components/languages-detail/LangHero'
import LangHeritage from '@/components/languages-detail/LangHeritage'
import LangExamReceipt from '@/components/languages-detail/LangExamReceipt'
import LangRecommendations from '@/components/languages-detail/LangRecommendations'
import LangResourceLibrary from '@/components/languages-detail/LangResourceLibrary'
import LangQuirk from '@/components/languages-detail/LangQuirk'
import NativePullQuote from '@/components/languages-detail/NativePullQuote'
import LangSignature from '@/components/languages-detail/LangSignature'

export async function generateStaticParams() {
  return getLanguages().map(l => ({ slug: l.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const lang = getLanguageBySlug(slug)
  return { title: lang ? `${lang.name} — FLC MITAOE` : 'Language Not Found' }
}

export default async function LanguagePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const language = getLanguageBySlug(slug)
  if (!language) notFound()
  const extra = LANG_PAGE_CONTENT[slug]
  if (!extra) notFound()
  const resources = LANG_RESOURCES[slug]?.picks ?? []
  const sig = LANG_SIGNATURE[slug]

  return (
    <main>
      <LangHero
        name={language.name}
        hook={extra.hook}
        nativeScript={language.nativeScript}
        sig={sig}
      />
      <LangHeritage
        title={extra.heritage.title}
        summary={extra.heritage.summary}
        passages={extra.heritage.passages}
      />
      {sig && (
        <NativePullQuote
          native={sig.pullquote.native}
          translit={sig.pullquote.translit}
          english={sig.pullquote.english}
          attribution={sig.pullquote.attribution}
          accent={sig.accent}
        />
      )}
      <LangSignature slug={slug} />
      <LangQuirk quirk={extra.quirk} />
      <LangResourceLibrary resources={resources} />
      <LangExamReceipt exams={extra.exams} />
      <LangRecommendations recs={language.recommendations} />
    </main>
  )
}
