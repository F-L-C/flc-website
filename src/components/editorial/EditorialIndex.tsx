'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { EditorialItem } from '@/lib/editorialContent'

export default function EditorialIndex({ items }: { items: EditorialItem[] }) {
  const [active, setActive] = useState<string | null>(null)
  const shown = items.slice(0, 4)
  const activeItem = shown.find(i => i.slug === active) ?? shown[0]

  return (
    <section
      className="w-full h-full flex flex-col justify-center relative overflow-hidden py-10"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* LEFT — the TOC itself */}
        <div className="lg:col-span-8">
          <div className="mb-10">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
              style={{ color: 'var(--color-primary)' }}
            >
              Table of Contents
            </p>
            <h2
              className="font-heading font-bold leading-[1]"
              style={{
                fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
                letterSpacing: '-0.02em',
                paddingBottom: '0.08em',
              }}
            >
              Longer pieces,{' '}
              <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
                indexed.
              </span>
            </h2>
          </div>

          <ol className="flex flex-col">
            {shown.map((a, i) => (
              <IndexRow
                key={a.slug}
                article={a}
                idx={i + 1}
                active={active === a.slug}
                onHover={() => setActive(a.slug)}
              />
            ))}
          </ol>

          {items.length > 4 && (
            <Link
              href="/editorial/articles"
              className="mt-10 inline-block font-mono text-xs uppercase tracking-[0.3em] hover:opacity-80 transition-opacity"
              style={{ color: 'var(--color-primary)' }}
            >
              {items.length - 4} more in the archive →
            </Link>
          )}
        </div>

        {/* RIGHT — reserved preview slot */}
        <aside className="lg:col-span-4 hidden lg:block">
          <div
            className="relative w-full overflow-hidden rounded-sm"
            style={{
              aspectRatio: '3/4',
              background: 'color-mix(in oklab, var(--t-fg) 5%, var(--t-bg))',
            }}
          >
            {shown.map(a => (
              <div
                key={a.slug}
                className="absolute inset-0 bg-center bg-cover transition-opacity duration-700"
                style={{
                  backgroundImage: `url(${a.image})`,
                  opacity: active === a.slug ? 1 : (!active && a.slug === shown[0].slug ? 1 : 0),
                  transform: active === a.slug ? 'scale(1.02)' : 'scale(1)',
                  transition: 'opacity 500ms ease, transform 1200ms ease',
                }}
              />
            ))}
            {/* Caption at the bottom */}
            <div
              className="absolute inset-x-0 bottom-0 p-5 pt-10"
              style={{
                background: 'linear-gradient(to top, rgba(9,19,20,0.9) 0%, rgba(9,19,20,0.3) 60%, transparent 100%)',
              }}
            >
              <p
                className="font-mono text-[10px] uppercase tracking-[0.3em] mb-2"
                style={{ color: '#D9E8E5' }}
              >
                {formatDate(activeItem.date)} · {activeItem.category}
              </p>
              <p
                className="font-heading italic font-normal leading-[1.1]"
                style={{
                  fontSize: '1.1rem',
                  color: '#F4F3EF',
                  paddingBottom: '0.08em',
                }}
              >
                {activeItem.title}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

function IndexRow({
  article: a, idx, active, onHover,
}: {
  article: EditorialItem; idx: number; active: boolean; onHover: () => void
}) {
  return (
    <li>
      <Link
        href={`/editorial/${a.slug}`}
        onPointerEnter={onHover}
        className="toc-row group grid items-baseline py-5 transition-opacity duration-500"
        style={{
          gridTemplateColumns: 'auto 1fr auto',
          gap: '1rem',
          borderBottom: '1px solid color-mix(in oklab, var(--t-fg) 15%, transparent)',
          opacity: active ? 1 : 0.72,
        }}
      >
        {/* Swelling numeral */}
        <span
          className="font-heading font-bold leading-none transition-all duration-500 shrink-0 tabular-nums"
          style={{
            fontSize: active ? 'clamp(2.6rem, 4vw, 3.6rem)' : 'clamp(1rem, 1.4vw, 1.4rem)',
            color: active ? 'var(--color-primary)' : 'var(--t-muted-fg)',
            letterSpacing: '-0.02em',
            minWidth: '2.6ch',
            lineHeight: 1,
            paddingBottom: '0.08em',
          }}
        >
          {String(idx).padStart(2, '0')}
        </span>

        {/* Title + leaders + author (one line with dotted fill) */}
        <span
          className="relative overflow-hidden min-w-0"
          style={{ height: '1.6em' }}
        >
          <span
            className="font-heading font-bold whitespace-nowrap transition-transform duration-500 inline-block"
            style={{
              fontSize: active ? 'clamp(1.3rem, 1.8vw, 1.8rem)' : 'clamp(1.1rem, 1.4vw, 1.4rem)',
              letterSpacing: '-0.02em',
              transform: active ? 'translateX(6px)' : 'translateX(0)',
              paddingBottom: '0.08em',
            }}
          >
            {a.title}
          </span>
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-[0.55em] opacity-40 overflow-hidden pointer-events-none"
            style={{
              borderBottom: '1px dotted color-mix(in oklab, var(--t-fg) 50%, transparent)',
              zIndex: -1,
            }}
          />
        </span>

        {/* Author (right-aligned) */}
        <span
          className="font-body italic text-sm shrink-0 whitespace-nowrap transition-opacity duration-500"
          style={{ color: 'var(--t-fg)', opacity: 0.8 }}
        >
          {a.author}
        </span>
      </Link>
    </li>
  )
}

function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}
