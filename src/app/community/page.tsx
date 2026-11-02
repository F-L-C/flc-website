import type { Metadata } from 'next'
import { ROSTER, ROSTER_YEARS, PATRONS } from '@/lib/communityContent'
import { MILESTONES } from '@/lib/milestonesContent'
import YearbookHero from '@/components/community/YearbookHero'
import DecadeScrubber from '@/components/community/DecadeScrubber'
import SignatureWall from '@/components/community/SignatureWall'
import PlinthGallery from '@/components/community/PlinthGallery'

export const metadata: Metadata = {
  title: 'Community — FLC MITAOE',
  description: 'The people, year by year, who built the Foreign Language Club. Plus the milestones, partnerships and patrons that got us here.',
}

export default function CommunityPage() {
  // Flatten all rosters to one list for the yearbook montage.
  const allPeople = Object.values(ROSTER).flat()

  return (
    <main>
      <YearbookHero people={allPeople} />
      <DecadeScrubber items={MILESTONES} />
      <SignatureWall years={ROSTER_YEARS} roster={ROSTER} />
      <PlinthGallery patrons={PATRONS} />
    </main>
  )
}
