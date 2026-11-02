'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { EditorialItem } from '@/lib/editorialContent'

export default function ArticlesGrid({ items }: { items: EditorialItem[] }) {
  return (
    <section className="w-full h-full flex flex-col justify-center py-10 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="mb-12">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-3"
            style={{ color: 'var(--color-primary)' }}
          >
            Articles
          </p>
          <h2
            className="font-heading font-bold leading-[1.05]"
            style={{
              fontSize: 'clamp(2rem, 3.4vw, 3rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.1em',
            }}
          >
            Longer pieces from the club.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {items.slice(0, 3).map(a => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
        {items.length > 3 && (
          <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em]" style={{ color: 'var(--t-muted-fg)' }}>
            {items.length - 3} more in the archive →
          </p>
        )}
      </div>
    </section>
  )
}

function ArticleCard({ article: a }: { article: EditorialItem }) {
  const [hover, setHover] = useState(false)
  const words = a.title.split(' ')

  return (
    <Link
      href={`/editorial/${a.slug}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group block"
    >
      {/* Thumbnail + diagonal marquee overlay */}
      <div className="relative overflow-hidden mb-5" style={{ aspectRatio: '4/3' }}>
        <div
          className="absolute inset-0 bg-center bg-cover transition-all duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${a.image})`,
            filter: hover ? 'brightness(0.55)' : 'brightness(1)',
          }}
        />
        {/* Diagonal infinite marquee */}
        <div
          className="absolute inset-0 overflow-hidden transition-opacity duration-500 pointer-events-none"
          style={{ opacity: hover ? 1 : 0 }}
        >
          <div
            className="absolute whitespace-nowrap"
            style={{
              top: '50%',
              left: '-50%',
              width: '200%',
              transform: 'translateY(-50%) rotate(-18deg)',
              transformOrigin: 'center',
            }}
          >
            <div className="marquee-slide flex gap-10 font-heading font-bold" style={{
              color: '#F4F3EF',
              fontSize: 'clamp(1.6rem, 2.4vw, 2.4rem)',
              letterSpacing: '-0.02em',
              paddingBottom: '0.1em',
            }}>
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} className="opacity-90">READ ARTICLE —</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mono date/category */}
      <p
        className="font-mono text-[10px] uppercase tracking-[0.22em] mb-3"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {formatDate(a.date)} · {a.category}
      </p>

      {/* Split-text title — base layer clips up, replacement slides from bottom */}
      <h3
        className="font-heading font-bold leading-[1.1] mb-3 relative overflow-hidden"
        style={{
          fontSize: 'clamp(1.3rem, 1.8vw, 1.8rem)',
          letterSpacing: '-0.02em',
          color: 'var(--t-fg)',
          paddingBottom: '0.08em',
        }}
      >
        {/* Base title */}
        <span className="flex flex-wrap gap-x-[0.3em]">
          {words.map((w, i) => (
            <motion.span
              key={`base-${i}`}
              className="inline-block"
              initial={false}
              animate={hover ? { y: '-110%' } : { y: '0%' }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: i * 0.03 }}
            >
              {w}
            </motion.span>
          ))}
        </span>
        {/* Replacement — same text, slides up from below in teal */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex flex-wrap gap-x-[0.3em]"
          style={{ color: 'var(--color-primary)' }}
        >
          {words.map((w, i) => (
            <motion.span
              key={`copy-${i}`}
              className="inline-block"
              initial={false}
              animate={hover ? { y: '0%' } : { y: '110%' }}
              transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1], delay: i * 0.03 }}
            >
              {w}
            </motion.span>
          ))}
        </span>
      </h3>

      <p
        className="font-body text-sm leading-relaxed mb-3"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {a.excerpt}
      </p>
      <p
        className="font-body italic text-xs"
        style={{ color: 'var(--t-fg)', opacity: 0.7 }}
      >
        By {a.author}
      </p>

      <style>{`
        @keyframes mq-slide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-18%); }
        }
        .marquee-slide {
          animation: mq-slide 8s linear infinite;
        }
      `}</style>
    </Link>
  )
}

function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}
