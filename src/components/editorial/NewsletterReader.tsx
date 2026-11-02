'use client'

import type { EditorialItem } from '@/lib/editorialContent'
import CountryFlagSvg from './CountryFlagSvg'
import NewsletterQuiz from './NewsletterQuiz'

export default function NewsletterReader({ item }: { item: EditorialItem }) {
  const reader = item.fullImage ?? item.image
  return (
    <main
      className="w-full lg:h-screen lg:overflow-hidden flex flex-col lg:flex-row"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* LEFT — meta + quiz, fits viewport, aligned with FLC logo column */}
      <aside className="w-full lg:w-1/2 lg:h-screen">
        <div
          className="w-full h-full flex flex-col justify-start px-6 md:px-12 lg:px-20 pt-20 pb-6 lg:pt-24 lg:pb-8 overflow-y-auto"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          <style>{`aside > div::-webkit-scrollbar { display: none; }`}</style>
          <p
            className="font-mono text-[11px] uppercase tracking-[0.3em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            FLC · Newsletter
          </p>
          <h1
            className="font-heading font-bold leading-[0.95] mb-3"
            style={{
              fontSize: 'clamp(2rem, 3.6vw, 3.4rem)',
              letterSpacing: '-0.03em',
              paddingBottom: '0.08em',
            }}
          >
            {item.country ?? item.title}.
          </h1>

          <div className="flex items-center gap-3 mb-4">
            {item.countryCode && (
              <div
                className="w-11 h-8 overflow-hidden shrink-0"
                style={{ border: '1px solid var(--t-border)' }}
              >
                <CountryFlagSvg code={item.countryCode} className="w-full h-full" />
              </div>
            )}
            <div>
              <p
                className="font-mono text-[11px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                Issue #{String(item.issueNumber ?? 0).padStart(2, '0')}
                {'  ·  '}
                {new Date(item.date)
                  .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
                  .toUpperCase()}
              </p>
              <p
                className="font-body italic text-[11px] mt-0.5"
                style={{ color: 'var(--t-fg)', opacity: 0.75 }}
              >
                Edited by {item.author}
              </p>
            </div>
          </div>

          {item.quiz && item.quiz.length > 0 && (
            <NewsletterQuiz questions={item.quiz} countryCode={item.countryCode} />
          )}
        </div>
      </aside>

      {/* RIGHT — the infographic scaled to fit viewport, NO scroll.
          Tight padding so the newsletter is as big as possible while still
          clearing the 72px navbar. */}
      <section
        className="w-full lg:w-1/2 lg:h-screen flex items-center justify-center px-4 pt-20 pb-4 lg:px-6 lg:pt-24 lg:pb-6"
        style={{ background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))' }}
      >
        <img
          src={reader}
          alt={`${item.title} infographic`}
          loading="eager"
          className="max-h-full max-w-full w-auto h-auto object-contain shadow-2xl"
          style={{
            filter: `
              drop-shadow(0 2px 4px rgba(0,0,0,0.18))
              drop-shadow(0 24px 48px rgba(0,0,0,0.32))
            `,
          }}
        />
      </section>
    </main>
  )
}
