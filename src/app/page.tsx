import { getLanguages, getArticles, getMembers, getEvents, getAbout } from '@/lib/data'
import { fetchArticles, fetchEvents, fetchMembers, imageOrPlaceholder } from '@/lib/publicApi'
import type { Article, Event, Member } from '@/lib/types'
import Hero from '@/components/experiment/Hero'
import ClubIntro from '@/components/experiment/ClubIntro'
import WhatWeDo from '@/components/experiment/WhatWeDo'
import Languages from '@/components/experiment/Languages'
import Editorial from '@/components/experiment/Editorial'
import Events from '@/components/experiment/Events'
import Community from '@/components/experiment/Community'

export default async function HomePage() {
  // Languages + about stay static (closed set + marketing copy — no backend
  // model). Articles / events / members are backend-backed with fallback.
  const languages = getLanguages()
  const about = getAbout()

  const [backendArticles, backendEvents, backendMembers] = await Promise.all([
    fetchArticles(12),
    fetchEvents(undefined, 12),
    fetchMembers(),
  ])

  const articles: Article[] = backendArticles.length
    ? backendArticles.map(a => ({
        id: a.slug,
        slug: a.slug,
        title: a.title,
        excerpt: a.description ?? '',
        content: a.body ?? '',
        author: a.authors?.[0]?.name ?? '',
        date: (a.publishedAt ?? '').slice(0, 10),
        language: a.category ?? a.tags?.[0]?.name ?? '',
        coverImage: imageOrPlaceholder(a.coverAsset?.storageKey),
        tags: a.tags?.map(t => t.name) ?? [],
      }))
    : getArticles()

  const events: Event[] = backendEvents.length
    ? backendEvents.map(e => ({
        id: e.slug,
        title: e.title,
        date: (e.date ?? '').slice(0, 10),
        time: '',
        location: '',
        description: e.overview ?? e.shortDescription ?? '',
        type: 'Other' as const,
        coverImage: imageOrPlaceholder(e.coverImage),
        gallery: e.gallery ?? [],
      }))
    : getEvents()

  const members: Member[] = backendMembers.length
    ? backendMembers.map(m => ({
        id: String(m.id),
        name: m.name,
        photo: imageOrPlaceholder(m.image),
        gifPhoto: '',
        role: 'General Member' as const,
        languages: [],
        bio: m.designation + ' · ' + m.department,
        funFact: '',
        joinedYear: m.year,
      }))
    : getMembers()

  return (
    <>
      <Hero />
      <ClubIntro about={about} />
      <WhatWeDo about={about} />
      <Languages languages={languages} />
      <Editorial articles={articles} />
      <Events events={events} />
      <Community members={members} />
    </>
  )
}
