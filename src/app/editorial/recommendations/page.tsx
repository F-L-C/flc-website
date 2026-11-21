import type { Metadata } from 'next'
import Link from 'next/link'
import { fetchEditorialItems } from '@/lib/editorialContent'
import { imageOrPlaceholder } from '@/lib/publicApi'

export const metadata: Metadata = {
  title: 'Recommendations — FLC Editorial',
  description: 'Every book and film the Foreign Language Club has recommended.',
}

export default async function RecommendationsArchivePage() {
  const items = (await fetchEditorialItems()).filter(i => i.type === 'recommendation')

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
        Recommendations
      </h1>
      <p
        className="font-body mt-4 max-w-2xl"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        Every book and film we've recommended — {items.length} {items.length === 1 ? 'pick' : 'picks'}.
      </p>

      <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map(item => (
          <Link
            key={item.slug}
            href={`/editorial/${item.slug}`}
            className="group block"
          >
            <div
              className="relative overflow-hidden mb-4"
              style={{ aspectRatio: '2/3', borderRadius: 4 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageOrPlaceholder(item.image)}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute top-3 left-3 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.25em] rounded"
                style={{
                  background: 'rgba(9,19,20,0.78)',
                  color: '#F4F3EF',
                }}
              >
                {item.recKind ?? 'pick'}
              </div>
            </div>
            <h2
              className="font-heading font-bold leading-tight group-hover:opacity-70 transition-opacity"
              style={{
                fontSize: 'clamp(1.05rem, 1.6vw, 1.3rem)',
                letterSpacing: '-0.015em',
                color: 'var(--t-fg)',
              }}
            >
              {item.title}
            </h2>
            {item.author && (
              <p
                className="font-mono text-[10px] uppercase tracking-[0.25em] mt-1"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                by {item.author} · {item.date}
              </p>
            )}
            <p
              className="font-body mt-2 text-sm leading-relaxed"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              {item.excerpt}
            </p>
          </Link>
        ))}
        {items.length === 0 && (
          <p className="col-span-full text-center py-16" style={{ color: 'var(--t-muted-fg)' }}>
            No recommendations yet.
          </p>
        )}
      </div>
    </main>
  )
}
