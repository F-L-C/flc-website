import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getLanguages, getLanguageBySlug } from '@/lib/data'
import { LANG_PAGE_CONTENT } from '@/lib/languagePageContent'
import { LANG_RESOURCES } from '@/lib/languageResources'
import { LANG_SIGNATURE } from '@/lib/languageSignature'
import {
  fetchLanguageResources,
  fetchLanguageRecommendations,
  imageOrPlaceholder,
} from '@/lib/publicApi'
import type { LangResource, ResourceKind } from '@/lib/languageResources'
import type { Recommendations, MusicItem, MovieItem } from '@/lib/types'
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

// Map the backend's lowercase type enum onto the frontend's ResourceKind.
function toResourceKind(type: string): ResourceKind {
  switch (type) {
    case 'video':    return 'YouTube'
    case 'article':  return 'Website'
    case 'podcast':  return 'Podcast'
    case 'pdf':      return 'Paper'
    case 'exercise':
    case 'app':      return 'App'
    case 'book':     return 'Book'
    case 'film':     return 'Film'
    default:         return 'Website'
  }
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
  const sig = LANG_SIGNATURE[slug]

  // Resources + recommendations may come from the backend when the
  // languages editor has filled them in; otherwise fall back to the
  // hardcoded per-language packs.
  const [backendResources, backendRecs] = await Promise.all([
    fetchLanguageResources(slug),
    fetchLanguageRecommendations(slug),
  ])

  const resources: LangResource[] = backendResources.length
    ? backendResources.map(r => ({
        title: r.title,
        kind: toResourceKind(r.type),
        level: 'All',
        blurb: r.description ?? '',
        link: r.url,
      }))
    : LANG_RESOURCES[slug]?.picks ?? []

  let recs: Recommendations = language.recommendations
  if (backendRecs.length) {
    const emptyBuckets: Recommendations = { food: [], places: [], music: [], movies: [] }
    for (const r of backendRecs) {
      const base = { name: r.title, image: imageOrPlaceholder(r.image) }
      if (r.category === 'food') emptyBuckets.food.push(base)
      else if (r.category === 'place') emptyBuckets.places.push(base)
      else if (r.category === 'music') emptyBuckets.music.push({ ...base, artist: '' } as MusicItem)
      else if (r.category === 'movie' || r.category === 'show') emptyBuckets.movies.push({ ...base, year: 0 } as MovieItem)
      // 'book' and 'other' have no bucket in the frontend; skipped.
    }
    recs = emptyBuckets
  }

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
      <LangRecommendations recs={recs} />
    </main>
  )
}
