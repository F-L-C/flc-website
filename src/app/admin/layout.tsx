import type { Metadata } from 'next'
import AdminFrame from './AdminFrame'

export const metadata: Metadata = {
  title: 'FLC Admin',
  robots: { index: false, follow: false },
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AdminFrame>{children}</AdminFrame>
}
