'use client'
import { useState } from 'react'
import Link from 'next/link'
import type { Language } from '@/lib/types'

export default function LanguageSpotlight({ languages }: { languages: Language[] }) {
  const [current, setCurrent] = useState(0)
  const lang = languages[current]

  return (
    <section className="bg-primary text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs uppercase tracking-[0.3em] text-white/50 mb-2">Language of the Month</p>
        <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="flex-1">
            <div className="text-8xl mb-4">{lang.flag}</div>
            <h2 className="font-heading text-5xl md:text-7xl font-bold">{lang.nativeScript}</h2>
            <p className="mt-2 font-body text-xl text-white/70">{lang.name}</p>
            <p className="mt-4 font-body text-white/80 max-w-lg">{lang.facts[0]}</p>
            <Link
              href={`/languages/${lang.slug}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold border-b border-white/40 pb-1 hover:border-white transition-colors"
            >
              Explore {lang.name} →
            </Link>
          </div>

          {/* Language selector */}
          <div className="flex md:flex-col gap-3 flex-wrap">
            {languages.map((l, i) => (
              <button
                key={l.id}
                onClick={() => setCurrent(i)}
                aria-label={`Show ${l.name}`}
                className={`w-12 h-12 rounded-full text-2xl flex items-center justify-center transition-all ${
                  i === current ? 'bg-white scale-110' : 'bg-white/20 hover:bg-white/40'
                }`}
              >
                {l.flag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
