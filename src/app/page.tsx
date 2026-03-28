import { getLanguages, getArticles, getMembers, getActiveAnnouncements, getUpcomingEvents } from '@/lib/data'
import HeroSection from '@/components/home/HeroSection'
import AnnouncementTicker from '@/components/home/AnnouncementTicker'
import HighlightsGrid from '@/components/home/HighlightsGrid'
import LanguageSpotlight from '@/components/home/LanguageSpotlight'
import UpcomingEvents from '@/components/home/UpcomingEvents'
import LatestArticles from '@/components/home/LatestArticles'
import LanguageQuiz from '@/components/home/LanguageQuiz'
import ClassesTeaser from '@/components/classes/ClassesTeaser'
import StatsBar from '@/components/home/StatsBar'

export default function HomePage() {
  const languages = getLanguages()
  const announcements = getActiveAnnouncements()
  const allEvents = getUpcomingEvents()
  const articles = getArticles()
  const members = getMembers()
  const president = members.find(m => m.role === 'President') ?? members[0]
  const recentEvents = allEvents.slice(0, 2)

  return (
    <>
      <HeroSection />
      <AnnouncementTicker announcements={announcements} />
      <HighlightsGrid events={recentEvents} articles={articles} featuredMember={president} />
      <LanguageSpotlight languages={languages} />
      <UpcomingEvents events={allEvents} />
      <LatestArticles articles={articles} />
      <LanguageQuiz languages={languages} />
      <ClassesTeaser />
      <StatsBar />
    </>
  )
}
