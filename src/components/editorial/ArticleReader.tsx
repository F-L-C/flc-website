'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { EditorialItem } from '@/lib/editorialContent'

gsap.registerPlugin(ScrollTrigger)

export default function ArticleReader({
  item, related,
}: { item: EditorialItem; related: EditorialItem[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLQuoteElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [readPct, setReadPct] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const ctx = gsap.context(() => {
      // Cover parallax
      if (coverRef.current) {
        gsap.to(coverRef.current, {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
      // Pull-quote scale scrub
      if (quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { scale: 0.95, opacity: 0.6 },
          {
            scale: 1.04, opacity: 1, ease: 'none',
            scrollTrigger: {
              trigger: quoteRef.current,
              start: 'top 85%',
              end: 'bottom 20%',
              scrub: 1,
            },
          },
        )
      }
      // Live reading-progress bar
      const update = () => {
        const el = sectionRef.current
        if (!el) return
        const r = el.getBoundingClientRect()
        const total = el.offsetHeight - window.innerHeight
        const scrolled = Math.max(0, -r.top)
        const pct = Math.max(0, Math.min(1, scrolled / Math.max(1, total)))
        setReadPct(pct)
      }
      update()
      window.addEventListener('scroll', update, { passive: true })
      window.addEventListener('resize', update)
      return () => {
        window.removeEventListener('scroll', update)
        window.removeEventListener('resize', update)
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const words = (item.body + ' ' + item.excerpt).split(/\s+/).length
  const minsToRead = Math.max(1, Math.round(words / 220))
  // Split the body in half for the pull-quote insertion
  const bodySplit = splitBody(item.body)
  const initials = item.author.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()

  return (
    <main
      ref={sectionRef}
      className="relative w-full"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* Reader progress bar */}
      <div
        ref={progressRef}
        className="fixed top-[72px] left-0 right-0 h-[2px] z-40 origin-left"
        style={{
          background: 'var(--color-primary)',
          transform: `scaleX(${readPct})`,
          transition: 'transform 80ms linear',
        }}
        aria-hidden="true"
      />

      {/* ─── Full-bleed cover ────────────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden">
        <div
          ref={coverRef}
          className="absolute inset-x-0 top-0 bottom-[-18%] bg-center bg-cover"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(9,19,20,0.45) 0%, rgba(9,19,20,0.15) 50%, rgba(9,19,20,0.9) 100%)',
          }}
        />
        {/* Overlay meta — stays low on the cover */}
        <div className="absolute inset-x-0 bottom-0 pb-16 lg:pb-24">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-[#F4F3EF]">
            <Link
              href="/editorial"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] opacity-80 hover:opacity-100 transition-opacity mb-6"
            >
              ← Editorial
            </Link>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.3em] mb-4 opacity-85"
            >
              {formatDate(item.date)} · {item.category} · {minsToRead} MIN READ
            </p>
            <h1
              className="font-heading font-bold leading-[1]"
              style={{
                fontSize: 'clamp(2.6rem, 7vw, 6.2rem)',
                letterSpacing: '-0.035em',
                paddingBottom: '0.1em',
                maxWidth: '22ch',
              }}
            >
              {item.title}
            </h1>
            <p
              className="font-heading italic mt-6 max-w-2xl text-lg md:text-2xl leading-snug opacity-90"
            >
              {item.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* ─── Body spread ─────────────────────────────────────── */}
      <section className="w-full py-24 lg:py-32">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Author rail — sticky */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span
                  className="w-11 h-11 rounded-full inline-flex items-center justify-center font-heading font-bold"
                  style={{
                    background: 'var(--color-primary)',
                    color: 'var(--t-bg)',
                    fontSize: '14px',
                    letterSpacing: '0.04em',
                  }}
                >
                  {initials}
                </span>
                <div>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.25em]"
                    style={{ color: 'var(--t-muted-fg)' }}
                  >
                    Words by
                  </p>
                  <p
                    className="font-heading italic text-base"
                    style={{ color: 'var(--t-fg)' }}
                  >
                    {item.author}
                  </p>
                </div>
              </div>
              <div
                className="h-px"
                style={{ background: 'color-mix(in oklab, var(--t-fg) 15%, transparent)' }}
                aria-hidden="true"
              />
              <p
                className="font-mono text-[10px] uppercase tracking-[0.25em] leading-relaxed"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                FLC · {formatDate(item.date)}
                <br />
                {minsToRead} minute read · {words} words
                <br />
                Filed under {item.category.toLowerCase()}
              </p>
            </div>
          </aside>

          {/* Main body — 9 cols with drop-cap + pull-quote */}
          <div className="lg:col-span-9">
            <p
              className="first-letter:text-[5rem] first-letter:font-heading first-letter:font-bold first-letter:float-left first-letter:leading-[0.85] first-letter:mr-3 first-letter:pt-1"
              style={{
                fontSize: 'clamp(1.05rem, 1.15vw, 1.2rem)',
                lineHeight: 1.75,
                color: 'var(--t-fg)',
                opacity: 0.9,
              }}
            >
              <span style={{ color: 'var(--color-primary)' }}>
                {bodySplit.first.charAt(0)}
              </span>
              {bodySplit.first.slice(1)}
            </p>

            {bodySplit.second && (
              <>
                {/* Pull-quote — scrub scales as you read past */}
                <blockquote
                  ref={quoteRef}
                  className="my-16 relative"
                  style={{ textAlign: 'left' }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-4 -top-4 font-heading italic opacity-15"
                    style={{
                      fontSize: 'clamp(5rem, 9vw, 9rem)',
                      color: 'var(--color-primary)',
                      lineHeight: 0.8,
                    }}
                  >
                    &ldquo;
                  </span>
                  <p
                    className="relative font-heading italic font-normal leading-[1.08]"
                    style={{
                      fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)',
                      letterSpacing: '-0.02em',
                      color: 'var(--color-primary)',
                      paddingBottom: '0.1em',
                    }}
                  >
                    {item.excerpt}
                  </p>
                  <footer
                    className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em]"
                    style={{ color: 'var(--t-muted-fg)' }}
                  >
                    — From the piece
                  </footer>
                </blockquote>

                <p
                  style={{
                    fontSize: 'clamp(1.05rem, 1.15vw, 1.2rem)',
                    lineHeight: 1.75,
                    color: 'var(--t-fg)',
                    opacity: 0.9,
                  }}
                >
                  {bodySplit.second}
                </p>
              </>
            )}

            {/* Signed-off */}
            <div className="mt-20 flex items-center gap-4">
              <span
                className="h-px flex-1"
                style={{ background: 'color-mix(in oklab, var(--t-fg) 20%, transparent)' }}
                aria-hidden="true"
              />
              <span
                className="font-mono text-[11px] uppercase tracking-[0.35em]"
                style={{ color: 'var(--t-muted-fg)' }}
              >
                — {initials} · FLC
              </span>
              <span
                className="h-px flex-1"
                style={{ background: 'color-mix(in oklab, var(--t-fg) 20%, transparent)' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── Related reading — postcard shelf ────────────────── */}
      {related.length > 0 && (
        <section
          className="w-full py-20 border-t"
          style={{
            background: 'color-mix(in oklab, var(--t-fg) 4%, var(--t-bg))',
            borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-8"
              style={{ color: 'var(--color-primary)' }}
            >
              Keep reading
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.slice(0, 3).map(r => (
                <Link
                  key={r.slug}
                  href={r.type === 'newsletter' ? `/editorial/newsletter/${r.slug}` : `/editorial/${r.slug}`}
                  className="postcard group block"
                >
                  <div
                    className="overflow-hidden mb-5"
                    style={{ aspectRatio: '4/3' }}
                  >
                    <div
                      className="w-full h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ backgroundImage: `url(${r.image})` }}
                    />
                  </div>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
                    style={{ color: 'var(--t-muted-fg)' }}
                  >
                    {formatDate(r.date)} · {r.category}
                  </p>
                  <h3
                    className="font-heading font-bold leading-[1.1] mb-2 transition-colors duration-500 group-hover:text-[color:var(--color-primary)]"
                    style={{
                      fontSize: 'clamp(1.1rem, 1.4vw, 1.4rem)',
                      letterSpacing: '-0.02em',
                      color: 'var(--t-fg)',
                      paddingBottom: '0.08em',
                    }}
                  >
                    {r.title}
                  </h3>
                  <p
                    className="font-body italic text-xs"
                    style={{ color: 'var(--t-fg)', opacity: 0.7 }}
                  >
                    By {r.author}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

function splitBody(body: string) {
  const sentences = body.split(/(?<=\.)\s+/)
  if (sentences.length < 2) return { first: body, second: '' }
  const half = Math.ceil(sentences.length / 2)
  return {
    first: sentences.slice(0, half).join(' '),
    second: sentences.slice(half).join(' '),
  }
}

function formatDate(iso: string) {
  return new Date(iso)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
}
