'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { EventItem } from '@/lib/eventsContent'

gsap.registerPlugin(ScrollTrigger)

export default function EventReader({
  item, related,
}: { item: EventItem; related: EventItem[] }) {
  const sectionRef = useRef<HTMLElement>(null)
  const coverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      // Cover parallax
      if (coverRef.current) {
        gsap.to(coverRef.current, {
          yPercent: 18, ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1,
          },
        })
      }
      // Polaroid entrance
      const polaroids = sectionRef.current?.querySelectorAll<HTMLElement>('.polaroid')
      if (polaroids?.length) {
        gsap.fromTo(
          polaroids,
          { y: 60, opacity: 0, rotate: (i: number) => (Number(polaroids[i].dataset.rot) || 0) + 10 },
          {
            y: 0, opacity: 1,
            rotate: (i: number) => Number(polaroids[i].dataset.rot) || 0,
            duration: 0.9, ease: 'power3.out', stagger: 0.08,
            scrollTrigger: {
              trigger: polaroids[0],
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      }
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const date = new Date(item.date)
  const day   = date.toLocaleDateString('en-GB', { day: '2-digit' })
  const month = date.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()
  const year  = date.toLocaleDateString('en-GB', { year: 'numeric' })
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' }).toUpperCase()
  const gallery = item.gallery && item.gallery.length ? item.gallery : [item.image]

  return (
    <main
      ref={sectionRef}
      className="w-full"
      style={{ background: 'var(--t-bg)', color: 'var(--t-fg)' }}
    >
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative w-full h-screen overflow-hidden">
        <div
          ref={coverRef}
          className="absolute inset-x-0 top-0 bottom-[-18%] bg-center bg-cover"
          style={{ backgroundImage: `url(${item.image})` }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(9,19,20,0.5) 0%, rgba(9,19,20,0.2) 45%, rgba(9,19,20,0.92) 100%)',
          }}
        />
        {/* Nav backdrop for contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(9,19,20,0.95) 0%, rgba(9,19,20,0.5) 60%, transparent 100%)',
          }}
        />

        <div className="absolute inset-x-0 bottom-0 pb-16 lg:pb-24 z-20">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 text-[#F4F3EF]">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] opacity-80 hover:opacity-100 transition-opacity mb-6"
            >
              ← Back to events
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.3em] mb-4 opacity-85">
                  {weekday} · {item.type.toUpperCase()}
                </p>
                <h1
                  className="font-heading font-bold leading-[1]"
                  style={{
                    fontSize: 'clamp(2.6rem, 7vw, 6.4rem)',
                    letterSpacing: '-0.035em',
                    paddingBottom: '0.1em',
                    maxWidth: '18ch',
                  }}
                >
                  {item.title}
                </h1>
                <p
                  className="font-heading italic mt-6 max-w-2xl text-lg md:text-xl leading-snug"
                  style={{ color: 'rgba(244,243,239,0.9)' }}
                >
                  {item.overview}
                </p>
              </div>

              {/* Giant date tile */}
              <div className="lg:col-span-4 flex lg:justify-end">
                <div
                  className="inline-flex flex-col items-center justify-center text-center px-6 py-5 rounded-sm"
                  style={{
                    background: 'var(--color-primary)',
                    color: '#F4F3EF',
                    minWidth: '160px',
                  }}
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.3em] opacity-80">
                    {item.upcoming ? 'Coming up' : 'Took place'}
                  </span>
                  <span
                    className="font-heading font-bold leading-none mt-3"
                    style={{ fontSize: '3.6rem', letterSpacing: '-0.04em', paddingBottom: '0.08em' }}
                  >
                    {day}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.3em] mt-1">
                    {month} {year}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Program grid ──────────────────────────────────────── */}
      <section
        className="w-full py-20 border-y"
        style={{
          background: 'color-mix(in oklab, var(--t-fg) 3%, var(--t-bg))',
          borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-10"
            style={{ color: 'var(--color-primary)' }}
          >
            The Programme
          </p>
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-t pt-10"
            style={{ borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)' }}
          >
            <ProgramCell label="When">
              <p className="font-heading leading-[1.1]" style={{ fontSize: '1.4rem', paddingBottom: '0.08em' }}>
                {day} {month} {year}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] mt-2" style={{ color: 'var(--t-muted-fg)' }}>
                {weekday}
              </p>
            </ProgramCell>

            <ProgramCell label="Where">
              <p className="font-heading leading-[1.15]" style={{ fontSize: '1.4rem', paddingBottom: '0.08em' }}>
                {item.location}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] mt-2" style={{ color: 'var(--t-muted-fg)' }}>
                MIT Academy of Engineering · Alandi
              </p>
            </ProgramCell>

            <ProgramCell label="Featuring">
              <ul className="space-y-2">
                {item.chiefGuests.map(g => (
                  <li
                    key={g}
                    className="font-heading italic leading-[1.3]"
                    style={{
                      fontSize: '1.05rem',
                      color: 'var(--color-primary)',
                      paddingBottom: '0.04em',
                    }}
                  >
                    {g}
                  </li>
                ))}
              </ul>
            </ProgramCell>

            <ProgramCell label={item.collab?.tag ?? 'Collaboration'}>
              {item.collab ? (
                <a
                  href={item.collab.link ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <p className="font-heading leading-[1.15] transition-colors group-hover:text-[color:var(--color-primary)]" style={{ fontSize: '1.3rem', paddingBottom: '0.08em' }}>
                    {item.collab.name}
                  </p>
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] mt-2" style={{ color: 'var(--t-muted-fg)' }}>
                    Visit <span>↗</span>
                  </span>
                </a>
              ) : (
                <p className="font-mono text-[11px] uppercase tracking-[0.25em]" style={{ color: 'var(--t-muted-fg)' }}>
                  Hosted independently by FLC
                </p>
              )}
            </ProgramCell>
          </div>
        </div>
      </section>

      {/* ── Long writeup ─────────────────────────────────────── */}
      <section className="w-full py-24">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <aside className="lg:col-span-3">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-5"
              style={{ color: 'var(--color-primary)' }}
            >
              The Record
            </p>
            <p
              className="font-mono text-[10px] uppercase tracking-[0.25em] leading-relaxed"
              style={{ color: 'var(--t-muted-fg)' }}
            >
              Filed under {item.type.toLowerCase()}
              <br />
              {year} · {gallery.length} photographs
              <br />
              FLC MITAOE
            </p>
          </aside>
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
                {(item.longDescription ?? item.overview).charAt(0)}
              </span>
              {(item.longDescription ?? item.overview).slice(1)}
            </p>
          </div>
        </div>
      </section>

      {/* ── Polaroid gallery ─────────────────────────────────── */}
      <section
        className="w-full py-28 border-t"
        style={{
          background: 'color-mix(in oklab, var(--t-fg) 5%, var(--t-bg))',
          borderColor: 'color-mix(in oklab, var(--t-fg) 14%, transparent)',
        }}
      >
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <p
            className="font-body text-[11px] uppercase tracking-[0.35em] mb-4"
            style={{ color: 'var(--color-primary)' }}
          >
            From the night
          </p>
          <h2
            className="font-heading font-bold leading-[1]"
            style={{
              fontSize: 'clamp(1.8rem, 3.2vw, 2.6rem)',
              letterSpacing: '-0.03em',
              paddingBottom: '0.08em',
              maxWidth: '20ch',
            }}
          >
            {gallery.length} photographs,{' '}
            <span className="italic font-normal" style={{ color: 'var(--color-primary)' }}>
              pinned up.
            </span>
          </h2>

          <div
            className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-x-10 gap-y-14"
            style={{ perspective: '1200px' }}
          >
            {gallery.map((src, i) => (
              <Polaroid
                key={src + i}
                src={src}
                caption={`${item.title} · ${String(i + 1).padStart(2, '0')} / ${String(gallery.length).padStart(2, '0')}`}
                rot={((i * 37) % 11) - 5}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Related events ───────────────────────────────────── */}
      {related.length > 0 && (
        <section className="w-full py-20">
          <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
            <p
              className="font-body text-[11px] uppercase tracking-[0.35em] mb-8"
              style={{ color: 'var(--color-primary)' }}
            >
              Next on the shelf
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.slice(0, 3).map(r => (
                <Link
                  key={r.slug}
                  href={`/events/${r.slug}`}
                  className="group block"
                >
                  <div className="overflow-hidden mb-5" style={{ aspectRatio: '4/3' }}>
                    <div
                      className="w-full h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url(${r.image})`,
                        filter: 'grayscale(55%)',
                      }}
                    />
                  </div>
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.22em] mb-2"
                    style={{ color: 'var(--t-muted-fg)' }}
                  >
                    {new Date(r.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase()} · {r.type}
                  </p>
                  <h3
                    className="font-heading font-bold leading-[1.1] mb-2 transition-colors duration-500 group-hover:text-[color:var(--color-primary)]"
                    style={{
                      fontSize: '1.3rem',
                      letterSpacing: '-0.02em',
                      color: 'var(--t-fg)',
                      paddingBottom: '0.08em',
                    }}
                  >
                    {r.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

/* ─── small bits ──────────────────────────────────────────────── */

function ProgramCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p
        className="font-mono text-[10px] uppercase tracking-[0.3em] mb-3"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        {label}
      </p>
      {children}
    </div>
  )
}

function Polaroid({
  src, caption, rot, index,
}: { src: string; caption: string; rot: number; index: number }) {
  return (
    <figure
      className="polaroid relative mx-auto"
      data-rot={rot}
      style={{
        transform: `rotate(${rot}deg)`,
        background: '#F7F3EA',
        padding: '14px 14px 48px',
        borderRadius: '2px',
        boxShadow: '0 18px 36px rgba(0,0,0,0.3), 0 4px 10px rgba(0,0,0,0.2)',
        maxWidth: 320,
        width: '100%',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.6s cubic-bezier(0.22,1,0.36,1), box-shadow 0.6s',
        willChange: 'transform',
      }}
    >
      <style>{`
        .polaroid:hover {
          transform: rotate(0deg) translateY(-10px) !important;
          box-shadow: 0 28px 50px rgba(0,0,0,0.4), 0 8px 16px rgba(0,0,0,0.25);
        }
      `}</style>
      {/* Masking tape */}
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm"
        style={{
          background: 'color-mix(in oklab, #F4F3EF 85%, #17474E)',
          opacity: 0.6,
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          transform: `translateX(-50%) rotate(${(index * 29) % 7 - 3}deg)`,
        }}
      />
      <div
        className="w-full"
        style={{ aspectRatio: '4/3', background: '#121D1E' }}
      >
        <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
      </div>
      <figcaption
        className="font-mono text-[10px] uppercase tracking-[0.25em] mt-3"
        style={{ color: '#17474E' }}
      >
        {caption}
      </figcaption>
    </figure>
  )
}
