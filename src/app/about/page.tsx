import type { Metadata } from 'next'
import Link from 'next/link'
import { getAbout, getLanguages } from '@/lib/data'
import SectionHeading from '@/components/ui/SectionHeading'
import Button from '@/components/ui/Button'

export const metadata: Metadata = { title: 'About — FLC MITAOE' }

export default function AboutPage() {
  const about = getAbout()
  const languages = getLanguages()

  return (
    <div>
      {/* Hero */}
      <div className="bg-muted py-24 px-6 text-center">
        <SectionHeading
          title="About Us"
          subtitle={about.tagline}
          center
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 space-y-24">

        {/* Who We Are */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary font-body mb-4">Who We Are</p>
            <p className="font-body text-lg text-text-dark/70 leading-relaxed">{about.whoWeAre}</p>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {about.stats.map(stat => (
              <div key={stat.label} className="text-center bg-white border border-primary/20 rounded-xl p-6">
                <p className="font-heading text-4xl font-bold text-primary">{stat.value}</p>
                <p className="font-body text-sm text-text-dark/60 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* What We Do */}
        <section>
          <SectionHeading title="What We Do" />
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            {about.whatWeDo.map(item => (
              <div key={item.title} className="bg-white border border-primary/20 rounded-xl p-6 shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-heading text-xl font-semibold text-text-dark mb-2">{item.title}</h3>
                <p className="font-body text-text-dark/70 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Our Languages */}
        <section>
          <SectionHeading title="Our Languages" />
          <div className="flex flex-wrap gap-3 mt-8">
            {languages.map(lang => (
              <Link
                key={lang.id}
                href={`/languages/${lang.slug}`}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-primary/20 rounded-full font-body text-sm text-text-dark hover:border-primary hover:text-primary transition-colors"
              >
                <span>{lang.flag}</span>
                <span>{lang.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Our Goals */}
        <section>
          <SectionHeading title="Our Goals" />
          <ol className="mt-8 space-y-4">
            {about.goals.map((goal, i) => (
              <li key={i} className="flex gap-4 items-start">
                <span className="font-heading text-2xl font-bold text-primary shrink-0 w-8">
                  {i + 1}.
                </span>
                <p className="font-body text-text-dark/80 text-lg leading-relaxed">{goal}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Join Us CTA */}
        <section className="text-center py-12 bg-muted rounded-2xl">
          <h2 className="font-heading text-4xl font-bold text-text-dark mb-4">Join the Club</h2>
          <p className="font-body text-text-dark/70 mb-8 max-w-md mx-auto">
            Dive into a new language, connect with fellow learners, and discover the world one word at a time.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button href="/languages">Explore Languages</Button>
            <Button href="/members" variant="outline">Meet Our Members</Button>
          </div>
        </section>

      </div>
    </div>
  )
}
