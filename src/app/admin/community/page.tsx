import { redirect } from 'next/navigation'

export default function CommunityIndex() {
  redirect('/admin/community/members')
}
