import type { Metadata } from 'next'
import { fetchRoster, fetchPatrons } from '@/lib/communityContent'
import { fetchMilestones } from '@/lib/milestonesContent'
import YearbookHero from '@/components/community/YearbookHero'
import DecadeScrubber from '@/components/community/DecadeScrubber'
import SignatureWall from '@/components/community/SignatureWall'
import PlinthGallery from '@/components/community/PlinthGallery'

export const metadata: Metadata = {
  title: 'Community — FLC MITAOE',
  description: 'The people, year by year, who built the Foreign Language Club. Plus the milestones, partnerships and patrons that got us here.',
}

export default async function CommunityPage() {
  const [roster, patrons, milestones] = await Promise.all([
    fetchRoster(),
    fetchPatrons(),
    fetchMilestones(),
  ])
  const years = Object.keys(roster).map(Number).sort((a, b) => a - b)
  const allPeople = Object.values(roster).flat()

  return (
    <main>
      <YearbookHero people={allPeople} />
      <DecadeScrubber items={milestones} />
      <SignatureWall years={years} roster={roster} />
      <PlinthGallery patrons={patrons} />
    </main>
  )
}
