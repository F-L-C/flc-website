import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchEditorialItems } from '@/lib/editorialContent'

export const metadata: Metadata = {
  title: 'Articles — FLC Editorial',
  description: 'Every article published by the Foreign Language Club.',
}

export default async function ArticlesArchivePage() {
  const items = (await fetchEditorialItems()).filter(i => i.type === 'article')

  return (
    <main className="w-full max-w-5xl mx-auto px-6 md:px-12 lg:px-20 pt-32 pb-20">
      <Link
        href="/editorial"
        className="font-mono text-[10px] uppercase tracking-[0.3em] hover:opacity-80"
        style={{ color: 'var(--color-primary)' }}
      >
        ← Back to Editorial
      </Link>

      <h1
        className="font-heading font-bold leading-[1.05] mt-6"
        style={{
          fontSize: 'clamp(2.4rem, 5vw, 4rem)',
          letterSpacing: '-0.03em',
          color: 'var(--t-fg)',
        }}
      >
        Articles
      </h1>
      <p
        className="font-body mt-4 max-w-2xl"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        Every piece in the archive — {items.length} {items.length === 1 ? 'article' : 'articles'}.
      </p>

      <ol className="mt-14 space-y-8">
        {items.map((item, i) => (
          <li
            key={item.slug}
            className="pb-8"
            style={{ borderBottom: '1px solid color-mix(in oklab, var(--t-fg) 10%, transparent)' }}
          >
            <Link href={`/editorial/${item.slug}`} className="group block">
              <div className="flex gap-6 items-start">
                <div
                  className="font-mono text-xs uppercase tracking-[0.3em] pt-1"
                  style={{ color: 'var(--t-muted-fg)', minWidth: 32 }}
                >
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className="flex-1">
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.3em] mb-2"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {item.category} · {item.date}
                  </p>
                  <h2
                    className="font-heading font-bold leading-tight group-hover:opacity-70 transition-opacity"
                    style={{
                      fontSize: 'clamp(1.3rem, 2.4vw, 1.9rem)',
                      letterSpacing: '-0.02em',
                      color: 'var(--t-fg)',
                    }}
                  >
                    {item.title}
                  </h2>
                  <p
                    className="font-body mt-2 text-base leading-relaxed"
                    style={{ color: 'var(--t-muted-fg)' }}
                  >
                    {item.excerpt}
                  </p>
                  {item.author && (
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.25em] mt-3"
                      style={{ color: 'var(--t-muted-fg)' }}
                    >
                      by {item.author}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-center py-16" style={{ color: 'var(--t-muted-fg)' }}>
            No articles yet.
          </li>
        )}
      </ol>
    </main>
  )
}
