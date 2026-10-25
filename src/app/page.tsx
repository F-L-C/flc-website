import { getLanguages, getArticles, getMembers, getEvents, getAbout } from '@/lib/data'
import Hero from '@/components/experiment/Hero'
import ClubIntro from '@/components/experiment/ClubIntro'
import WhatWeDo from '@/components/experiment/WhatWeDo'
import Languages from '@/components/experiment/Languages'
import Editorial from '@/components/experiment/Editorial'
import Events from '@/components/experiment/Events'
import Community from '@/components/experiment/Community'
import ClosingFooter from '@/components/experiment/ClosingFooter'

export default function HomePage() {
  const languages = getLanguages()
  const articles = getArticles()
  const members = getMembers()
  const events = getEvents()
  const about = getAbout()

  return (
    <>
      <Hero />
      <ClubIntro about={about} />
      <WhatWeDo about={about} />
      <Languages languages={languages} />
      <Editorial articles={articles} />
      <Events events={events} />
      <Community members={members} />
      <ClosingFooter />
    </>
  )
}
