'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

/**
 * Renders the public-site chrome (Nav, smooth scroll, easter eggs, etc.) only
 * when NOT on an admin route. The admin dashboard supplies its own layout.
 */
export default function PublicChrome({
  children,
  adminChildren,
}: {
  children: ReactNode
  adminChildren?: ReactNode
}) {
  const pathname = usePathname()
  if (pathname.startsWith('/admin')) {
    return <>{adminChildren}</>
  }
  return <>{children}</>
}
