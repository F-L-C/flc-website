'use client'

import Link from 'next/link'
import Reveal from './Reveal'

export default function LanguageCTA() {
  return (
    <section className="bg-ivory py-32 md:py-44">
      <div className="max-w-4xl mx-auto px-6 md:px-12 lg:px-20 text-center">
        <Reveal>
          <p className="font-body text-[11px] uppercase tracking-[0.35em] text-primary/40 mb-6">
            Not sure where to begin?
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2 className="font-heading text-[clamp(2.2rem,5vw,4rem)] font-bold text-deep leading-[1.1]">
            Discover the language<br />
            <span className="italic text-primary">that suits you.</span>
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="font-body text-[15px] leading-[1.8] text-deep/40 mt-6 max-w-lg mx-auto">
            Take our quick quiz to find a language that matches your interests,
            travel dreams, and cultural curiosity.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <Link
            href="/languages"
            className="inline-flex items-center gap-2 mt-10 px-8 py-4 bg-deep text-ivory font-body text-sm font-medium rounded-full hover:bg-primary transition-colors"
          >
            Take the Quiz &rarr;
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
