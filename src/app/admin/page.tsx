'use client'

import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import { api } from '@/lib/admin/api'
import { useAuth } from '@/lib/admin/auth-context'
import type { AdminStats } from '@/lib/admin/types'

function StatCard({
  label,
  value,
  sub,
}: {
  label: string
  value: number | string
  sub?: string
}) {
  return (
    <div className="admin-surface p-5">
      <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ad-fg-muted)' }}>
        {label}
      </p>
      <p className="font-heading mt-1" style={{ fontSize: '2.25rem', color: 'var(--ad-fg)', lineHeight: 1 }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs mt-1" style={{ color: 'var(--ad-fg-muted)' }}>
          {sub}
        </p>
      )}
    </div>
  )
}

export default function DashboardHome() {
  const { user } = useAuth()
  const [stats, setStats] = useState<AdminStats | null>(null)
  const [err, setErr] = useState<string | null>(null)

  useEffect(() => {
    api
      .stats()
      .then(setStats)
      .catch(ex => setErr(ex instanceof Error ? ex.message : 'Failed to load stats'))
  }, [])

  const c = stats?.counts

  return (
    <>
      <PageHeader
        title={`Welcome${user?.name ? `, ${user.name}` : ''}`}
        description="Content overview and recent activity."
      />

      {err && (
        <div
          className="mb-6 text-sm px-3 py-2 rounded-md"
          style={{
            background: 'var(--ad-warn-bg)',
            color: 'var(--ad-warn-fg)',
            border: '1px solid color-mix(in oklab, var(--ad-warn-fg) 20%, transparent)',
          }}
        >
          Stats unavailable: {err}. The backend may not be up yet.
        </div>
      )}

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {c?.articles !== undefined && <StatCard label="Articles" value={c.articles} />}
        {c?.newsletters !== undefined && <StatCard label="Newsletters" value={c.newsletters} />}
        {c?.events && (
          <StatCard
            label="Events"
            value={c.events.upcoming + c.events.past}
            sub={`${c.events.upcoming} upcoming · ${c.events.past} past`}
          />
        )}
        {c?.members !== undefined && <StatCard label="Members" value={c.members} />}
        {c?.patrons !== undefined && <StatCard label="Patrons" value={c.patrons} />}
        {c?.milestones !== undefined && <StatCard label="Milestones" value={c.milestones} />}
        {c?.untranslatableWords !== undefined && (
          <StatCard label="Untranslatable words" value={c.untranslatableWords} />
        )}
        {c?.languageResources !== undefined && (
          <StatCard label="Language resources" value={c.languageResources} />
        )}
        {c?.languageRecommendations !== undefined && (
          <StatCard label="Language recommendations" value={c.languageRecommendations} />
        )}
        {!c && !err && <StatCard label="Loading…" value="—" />}
      </section>

      <section className="mt-10">
        <h2 className="font-heading mb-3" style={{ fontSize: '1.25rem', color: 'var(--ad-fg)' }}>
          Recent edits
        </h2>
        <div className="admin-surface">
          {!stats || stats.recentEdits.length === 0 ? (
            <div className="px-5 py-10 text-center text-sm" style={{ color: 'var(--ad-fg-muted)' }}>
              No recent activity.
            </div>
          ) : (
            <ul>
              {stats.recentEdits.map((r, i) => (
                <li
                  key={`${r.type}-${r.id}-${i}`}
                  className="px-5 py-3 flex items-center justify-between gap-4"
                  style={{
                    borderBottom:
                      i === stats.recentEdits.length - 1
                        ? 'none'
                        : '1px solid var(--ad-border-soft)',
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-sm truncate" style={{ color: 'var(--ad-fg)', fontWeight: 500 }}>
                      {r.title}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--ad-fg-muted)' }}>
                      {r.type} · by {r.editedBy}
                    </p>
                  </div>
                  <p className="text-xs whitespace-nowrap" style={{ color: 'var(--ad-fg-muted)' }}>
                    {new Date(r.editedAt).toLocaleString()}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  )
}
