'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import PageHeader from '@/components/admin/PageHeader'
import { api } from '@/lib/admin/api'
import type { Article, Newsletter, Event as FLCEvent, PublishStatus } from '@/lib/admin/schemas'
import { statusBadgeStyle } from '@/lib/admin/scheduling'
import { useAuth } from '@/lib/admin/auth-context'
import { canAccessSection } from '@/lib/admin/roles'

interface Row {
  id: string
  resource: 'articles' | 'newsletters' | 'events'
  type: 'Article' | 'Newsletter' | 'Recommendation' | 'Event'
  title: string
  publishedAt: string
  status: PublishStatus
  editHref: string
}

export default function ScheduledQueuePage() {
  const { user } = useAuth()
  const [rows, setRows] = useState<Row[]>([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState<string | null>(null)
  const [busyId, setBusyId] = useState<string | null>(null)

  useEffect(() => { load() }, [user])

  async function load() {
    if (!user) return
    setLoading(true)
    setErr(null)
    try {
      const canEditorial = canAccessSection(user.role, 'editorial')
      const canEvents = canAccessSection(user.role, 'events')
      const promises: Array<Promise<Row[]>> = []

      if (canEditorial) {
        promises.push(
          api.list<Article>('articles').then(items =>
            items
              .filter(a => a.status === 'SCHEDULED')
              .map(a => ({
                id: a.id,
                resource: 'articles' as const,
                type: a.isRecommendation ? 'Recommendation' : 'Article',
                title: a.title,
                publishedAt: a.publishedAt,
                status: a.status,
                editHref: a.isRecommendation
                  ? `/admin/editorial/recommendations/${a.id}`
                  : `/admin/editorial/articles/${a.id}`,
              })),
          ),
          api.list<Newsletter>('newsletters').then(items =>
            items
              .filter(n => n.status === 'SCHEDULED')
              .map(n => ({
                id: n.id,
                resource: 'newsletters' as const,
                type: 'Newsletter' as const,
                title: `N°${n.issueNumber} — ${n.title}`,
                publishedAt: n.publishedAt,
                status: n.status,
                editHref: `/admin/editorial/newsletters/${n.id}`,
              })),
          ),
        )
      }
      if (canEvents) {
        promises.push(
          api.list<FLCEvent>('events').then(items =>
            items
              .filter(e => e.status === 'SCHEDULED')
              .map(e => ({
                id: e.id,
                resource: 'events' as const,
                type: 'Event' as const,
                title: e.title,
                publishedAt: e.publishedAt,
                status: e.status,
                editHref: `/admin/events/${e.id}`,
              })),
          ),
        )
      }

      const batches = await Promise.all(promises)
      const all = batches.flat()
      all.sort((a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime())
      setRows(all)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Failed to load scheduled items')
    } finally {
      setLoading(false)
    }
  }

  async function publishNow(row: Row) {
    setBusyId(row.id)
    try {
      await api.update(row.resource, row.id, {
        status: 'PUBLISHED',
        publishedAt: new Date().toISOString(),
      })
      await load()
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Publish failed')
    } finally {
      setBusyId(null)
    }
  }

  async function unschedule(row: Row) {
    setBusyId(row.id)
    try {
      await api.update(row.resource, row.id, { status: 'DRAFT' })
      await load()
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Unschedule failed')
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <PageHeader
        title="Scheduled queue"
        description="Everything waiting to auto-publish. Use the row actions to publish now or move back to draft."
      />

      {err && (
        <div
          className="mb-4 text-sm px-3 py-2 rounded-md"
          style={{
            background: 'color-mix(in oklab, var(--ad-danger) 10%, #fff)',
            color: 'var(--ad-danger)',
            border: '1px solid color-mix(in oklab, var(--ad-danger) 25%, transparent)',
          }}
        >
          {err}
        </div>
      )}

      {loading ? (
        <div className="text-sm" style={{ color: 'var(--ad-fg-muted)' }}>Loading…</div>
      ) : rows.length === 0 ? (
        <div className="admin-surface px-6 py-16 text-center text-sm" style={{ color: 'var(--ad-fg-muted)' }}>
          Nothing scheduled.
        </div>
      ) : (
        <div className="admin-surface overflow-hidden">
          <table className="w-full text-sm">
            <thead style={{ background: 'rgba(13,41,42,0.03)', borderBottom: '1px solid var(--ad-border)' }}>
              <tr>
                <th className="text-left font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--ad-fg-muted)' }}>Type</th>
                <th className="text-left font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--ad-fg-muted)' }}>Title</th>
                <th className="text-left font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--ad-fg-muted)' }}>Goes live</th>
                <th className="text-left font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--ad-fg-muted)' }}>Status</th>
                <th className="w-64 text-right font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]" style={{ color: 'var(--ad-fg-muted)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr
                  key={r.type + r.id}
                  style={{
                    borderBottom: i === rows.length - 1 ? 'none' : '1px solid var(--ad-border-soft)',
                  }}
                >
                  <td className="px-4 py-3" style={{ color: 'var(--ad-fg-muted)', fontSize: '0.8125rem' }}>{r.type}</td>
                  <td className="px-4 py-3" style={{ color: 'var(--ad-fg)', fontWeight: 500 }}>{r.title}</td>
                  <td className="px-4 py-3 font-mono" style={{ color: 'var(--ad-fg)', fontSize: '0.8125rem' }}>
                    {new Date(r.publishedAt).toLocaleString()}
                    <span className="ml-2" style={{ color: 'var(--ad-fg-subtle)' }}>
                      ({relativeIn(r.publishedAt)})
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block px-2 py-0.5 rounded-md text-xs" style={statusBadgeStyle(r.status)}>
                      {r.status.toLowerCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <button
                      onClick={() => publishNow(r)}
                      disabled={busyId === r.id}
                      className="text-sm underline underline-offset-2 mr-3 disabled:opacity-50"
                      style={{ color: 'var(--ad-accent)' }}
                    >
                      {busyId === r.id ? '…' : 'Publish now'}
                    </button>
                    <button
                      onClick={() => unschedule(r)}
                      disabled={busyId === r.id}
                      className="text-sm underline underline-offset-2 mr-3 disabled:opacity-50"
                      style={{ color: 'var(--ad-fg-muted)' }}
                    >
                      Unschedule
                    </button>
                    <Link href={r.editHref} className="text-sm underline underline-offset-2" style={{ color: 'var(--ad-fg-muted)' }}>
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}

function relativeIn(iso: string): string {
  const diffMs = new Date(iso).getTime() - Date.now()
  if (diffMs < 0) return 'overdue'
  const mins = Math.round(diffMs / 60000)
  if (mins < 60) return `in ${mins} min`
  const hrs = Math.round(mins / 60)
  if (hrs < 48) return `in ${hrs} h`
  const days = Math.round(hrs / 24)
  return `in ${days} d`
}
