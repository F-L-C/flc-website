'use client'

import { useMemo, useState } from 'react'
import type { LangResource, ResourceKind } from '@/lib/languageResources'

type FilterKey = 'weekly' | 'all' | 'Book' | 'App' | 'Website' | 'Podcast' | 'YouTube' | 'Film' | 'Paper'

export default function LangResourceLibrary({
  resources,
}: {
  resources: LangResource[]
}) {
  const [filter, setFilter] = useState<FilterKey>('weekly')

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      weekly: resources.filter(r => r.newThisWeek).length,
      all:    resources.length,
    }
    const kinds: ResourceKind[] = ['Book', 'App', 'Website', 'Podcast', 'YouTube', 'Film', 'Paper']
    for (const k of kinds) map[k] = resources.filter(r => r.kind === k).length
    return map
  }, [resources])

  const filtered = useMemo(() => {
    if (filter === 'weekly') return resources.filter(r => r.newThisWeek)
    if (filter === 'all')    return resources
    return resources.filter(r => r.kind === filter)
  }, [resources, filter])

  const chips: { key: FilterKey; label: string }[] = [
    { key: 'weekly',   label: 'Weekly picks' },
    { key: 'all',      label: 'All' },
    { key: 'Book',     label: 'Books' },
    { key: 'App',      label: 'Apps' },
    { key: 'Website',  label: 'Websites' },
    { key: 'Podcast',  label: 'Podcasts' },
    { key: 'YouTube',  label: 'YouTube' },
    { key: 'Film',     label: 'Films' },
    { key: 'Paper',    label: 'Papers' },
  ]

  return (
    <section
      className="w-full py-28"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-10">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            Section 03 · The Library
          </p>
          <h2
            className="font-heading font-bold leading-[1.02]"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 3.4rem)',
              letterSpacing: '-0.025em',
              paddingBottom: '0.1em',
              maxWidth: '20ch',
            }}
          >
            Resources,{' '}
            <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
              on the shelves.
            </span>
          </h2>
          <p
            className="font-body mt-4 max-w-xl text-base"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            The club adds new resources every week — the latest show up under <em>Weekly picks</em>. Everything else lives in the usual catalogue by kind.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* LHS — filter rail (sticky on lg+) */}
          <nav className="lg:col-span-3">
            <ol className="lg:sticky lg:top-28 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
              {chips.map(c => {
                const isActive = filter === c.key
                const count = counts[c.key] ?? 0
                return (
                  <li key={c.key}>
                    <button
                      onClick={() => setFilter(c.key)}
                      className="w-full flex items-baseline justify-between gap-6 font-mono text-xs uppercase tracking-[0.22em] px-3 py-2 rounded-sm transition-colors text-left whitespace-nowrap"
                      style={{
                        background: isActive ? 'color-mix(in oklab, var(--color-primary) 100%, transparent)' : 'transparent',
                        color: isActive ? 'var(--t-bg)' : 'var(--t-fg)',
                        opacity: isActive ? 1 : count ? 0.75 : 0.35,
                      }}
                      disabled={count === 0}
                    >
                      <span>{c.label}</span>
                      <span className="opacity-70">{String(count).padStart(2, '0')}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </nav>

          {/* RHS — resource list */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <p className="font-body text-sm py-20" style={{ color: 'var(--t-muted-fg)' }}>
                Nothing filed under this yet.
              </p>
            ) : (
              <ol className="divide-y" style={{ borderColor: 'var(--t-border)' }}>
                {filtered.map((r, i) => (
                  <ResourceRow key={r.title + i} resource={r} index={i + 1} />
                ))}
              </ol>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function ResourceRow({ resource: r, index }: { resource: LangResource; index: number }) {
  return (
    <li>
      <a
        href={r.link}
        target="_blank"
        rel="noopener noreferrer"
        className="lib-row group grid gap-4 items-start py-6 transition-opacity duration-300"
        style={{
          gridTemplateColumns: 'auto 1fr auto',
          borderBottom: '1px solid color-mix(in oklab, var(--t-fg) 12%, transparent)',
        }}
      >
        {/* Index numeral */}
        <span
          className="font-mono text-[10px] uppercase tracking-[0.22em] pt-1 shrink-0"
          style={{ color: 'var(--t-muted-fg)', minWidth: '3ch' }}
        >
          {String(index).padStart(2, '0')}
        </span>

        {/* Main block */}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {r.newThisWeek && (
              <span
                className="font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-0.5 rounded-sm"
                style={{
                  background: 'var(--color-primary)',
                  color: 'var(--t-bg)',
                }}
              >
                New
              </span>
            )}
            <span
              className="font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-0.5 rounded-sm"
              style={{
                border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
                color: 'var(--t-muted-fg)',
              }}
            >
              {r.kind}
            </span>
            <span
              className="font-mono text-[9px] uppercase tracking-[0.3em] px-2 py-0.5 rounded-sm"
              style={{
                border: '1px solid color-mix(in oklab, var(--color-primary) 50%, transparent)',
                color: 'var(--color-primary)',
              }}
            >
              {r.level}
            </span>
          </div>

          <h3
            className="font-heading font-bold leading-[1.1] mb-2 transition-colors duration-300 group-hover:text-[color:var(--color-primary)]"
            style={{
              fontSize: 'clamp(1.1rem, 1.5vw, 1.4rem)',
              letterSpacing: '-0.02em',
              color: 'var(--t-fg)',
              paddingBottom: '0.08em',
            }}
          >
            {r.title}
          </h3>
          <p
            className="font-body text-sm leading-relaxed max-w-prose"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            {r.blurb}
          </p>
          {r.curator && (
            <p
              className="font-body italic text-xs mt-2"
              style={{ color: 'var(--t-fg)', opacity: 0.65 }}
            >
              Picked by {r.curator}
              {r.added && (
                <>
                  {' · '}
                  {new Date(r.added).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }).toUpperCase()}
                </>
              )}
            </p>
          )}
        </div>

        {/* Open-link arrow */}
        <span
          className="font-body text-xl transition-transform duration-500 group-hover:translate-x-1 shrink-0"
          style={{ color: 'var(--color-primary)' }}
          aria-hidden="true"
        >
          ↗
        </span>
      </a>
    </li>
  )
}
