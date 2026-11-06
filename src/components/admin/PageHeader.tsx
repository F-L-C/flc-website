import Link from 'next/link'
import type { ReactNode } from 'react'

export default function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
}: {
  title: string
  description?: string
  breadcrumbs?: Array<{ label: string; href?: string }>
  actions?: ReactNode
}) {
  return (
    <div className="mb-8">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          className="text-xs mb-2 flex items-center gap-1.5 flex-wrap"
          style={{ color: 'var(--ad-fg-muted)' }}
        >
          {breadcrumbs.map((bc, i) => (
            <span key={i} className="flex items-center gap-1.5">
              {bc.href ? (
                <Link href={bc.href} className="hover:underline underline-offset-2" style={{ color: 'var(--ad-fg-muted)' }}>
                  {bc.label}
                </Link>
              ) : (
                <span>{bc.label}</span>
              )}
              {i < breadcrumbs.length - 1 && <span style={{ opacity: 0.4 }}>/</span>}
            </span>
          ))}
        </nav>
      )}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-heading leading-tight" style={{ fontSize: '2rem', color: 'var(--ad-fg)' }}>
            {title}
          </h1>
          {description && (
            <p className="text-sm mt-1" style={{ color: 'var(--ad-fg-muted)' }}>
              {description}
            </p>
          )}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  )
}
