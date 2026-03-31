import type { Metadata } from 'next'
import { getMembers } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import MembersFilter from '@/components/members/MembersFilter'
import MembersBanner from '@/components/members/MembersBanner'

export const metadata: Metadata = { title: 'Members — FLC MITAOE' }

export default function MembersPage() {
  const members = getMembers()
  const joinedYears = [...new Set(members.map(m => m.joinedYear))].sort((a, b) => a - b)

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <MembersBanner />
      <SectionHeading title="Meet the Club" subtitle="Hover over a card to flip it." />
      <MembersFilter members={members} joinedYears={joinedYears} />
    </div>
  )
}
