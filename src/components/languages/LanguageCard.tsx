import Link from 'next/link'
import type { Language } from '@/lib/types'

export default function LanguageCard({ language }: { language: Language }) {
  return (
    <Link
      href={`/languages/${language.slug}`}
      className="group block rounded-2xl border border-muted bg-white p-6 hover:border-primary hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="text-5xl mb-4">{language.flag}</div>
      <h3 className="font-heading text-2xl font-bold text-text-dark group-hover:text-primary transition-colors">
        {language.name}
      </h3>
      <p className="font-heading text-lg text-text-dark/40 mt-1">{language.nativeScript}</p>
      <p className="mt-3 font-body text-sm text-text-dark/60">{language.tagline}</p>
      <span className="mt-4 inline-flex items-center text-sm font-semibold text-primary group-hover:gap-2 transition-all">
        Explore {language.name} →
      </span>
    </Link>
  )
}
