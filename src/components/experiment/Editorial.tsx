'use client'

import { useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Reveal from './Reveal'
import type { Article } from '@/lib/types'

function formatDate(d: string) {
  const date = new Date(d)
  if (isNaN(date.getTime())) return ''
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

const PLACEHOLDER = '/sample-image.png'
function hasRealImage(src: string) { return src && src !== PLACEHOLDER }

function KineticHeadline({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  const onMove = useCallback((e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dist = Math.sqrt(Math.pow(e.clientX - cx, 2) + Math.pow(e.clientY - cy, 2))
    const maxDist = 300
    const proximity = Math.max(0, 1 - dist / maxDist)
    el.style.fontWeight = String(Math.round(400 + proximity * 500))
    el.style.fontStretch = `${100 + proximity * 25}%`
  }, [])

  const onLeave = useCallback(() => {
    const el = ref.current
    if (el) {
      el.style.fontWeight = '600'
      el.style.fontStretch = '100%'
    }
  }, [])

  return (
    <h4
      ref={ref}
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ transition: 'font-weight 0.15s ease, font-stretch 0.15s ease', fontWeight: 600, fontStretch: '100%' }}
    >
      {text}
    </h4>
  )
}

export default function Editorial({ articles }: { articles: Article[] }) {
  if (articles.length === 0) return null

  const featured = articles.find(a => a.articleOfTheWeek) || articles[0]
  const supporting = articles.filter(a => a.id !== featured.id).slice(0, 3)

  return (
    <section id="editorial" className="py-24 md:py-32 overflow-hidden" style={{ background: 'var(--t-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="flex items-end justify-between mb-16">
          <div>
            <Reveal>
              <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--t-muted-fg)' }}>Editorial</p>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="font-heading text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.1]" style={{ color: 'var(--t-fg)' }}>
                Stories from<br />
                <span className="italic" style={{ color: 'var(--color-primary)' }}>our community.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200}>
            <Link href="/articles" className="hidden md:block font-body text-sm transition-colors hover:opacity-70" style={{ color: 'var(--t-muted-fg)' }}>
              All articles &rarr;
            </Link>
          </Reveal>
        </div>

        {/* 12-col asymmetrical grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6">

          {/* Featured — spans 7 cols */}
          <Reveal className="lg:col-span-7">
            <Link href={`/articles/${featured.slug}`} className="group block">
              {hasRealImage(featured.coverImage) ? (
                <div className="relative aspect-[16/10] overflow-hidden mb-6" style={{ borderRadius: 0 }}>
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ) : (
                <div
                  className="relative aspect-[16/10] overflow-hidden mb-6 flex items-end p-8"
                  style={{ background: `linear-gradient(135deg, var(--color-deep), var(--color-primary))`, borderRadius: 0 }}
                >
                  <span className="absolute top-6 right-8 font-heading text-[5rem] font-bold leading-none select-none" style={{ color: 'var(--t-fg)', opacity: 0.04 }}>
                    {featured.language?.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <p className="font-body text-[11px] uppercase tracking-[0.25em] mb-3" style={{ color: 'var(--t-muted-fg)' }}>
                {formatDate(featured.date)}
              </p>
              <KineticHeadline
                text={featured.title}
                className="font-heading text-2xl md:text-3xl leading-snug cursor-default"
              />
              <p className="font-body text-sm mt-3 leading-relaxed max-w-lg" style={{ color: 'var(--t-muted-fg)' }}>
                {featured.excerpt}
              </p>
            </Link>
          </Reveal>

          {/* Supporting — spans 5 cols */}
          <div className="lg:col-span-5 flex flex-col" style={{ borderLeft: '1px solid var(--t-border)' }}>
            {supporting.map((article, i) => (
              <Reveal key={article.id} delay={150 + i * 100}>
                <Link
                  href={`/articles/${article.slug}`}
                  className="group flex gap-5 py-7 px-6"
                  style={{ borderBottom: i < supporting.length - 1 ? '1px solid var(--t-border)' : 'none' }}
                >
                  {hasRealImage(article.coverImage) ? (
                    <div className="relative w-24 h-24 md:w-28 md:h-28 overflow-hidden flex-shrink-0" style={{ borderRadius: 0 }}>
                      <Image
                        src={article.coverImage}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="120px"
                      />
                    </div>
                  ) : (
                    <div
                      className="w-24 h-24 md:w-28 md:h-28 flex-shrink-0 flex items-center justify-center"
                      style={{ background: 'var(--t-muted)', borderRadius: 0 }}
                    >
                      <span className="font-heading text-2xl font-bold" style={{ color: 'var(--color-primary)', opacity: 0.2 }}>
                        {article.language?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-[10px] uppercase tracking-[0.25em] mb-2" style={{ color: 'var(--t-muted-fg)', opacity: 0.5 }}>
                      {article.language} &middot; {formatDate(article.date)}
                    </p>
                    <KineticHeadline
                      text={article.title}
                      className="font-heading text-lg leading-snug cursor-default"
                    />
                    <p className="font-body text-xs mt-2 line-clamp-2" style={{ color: 'var(--t-muted-fg)' }}>{article.excerpt}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
