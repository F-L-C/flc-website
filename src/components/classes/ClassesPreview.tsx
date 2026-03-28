import Link from 'next/link'
import type { ClassInfo } from '@/lib/types'
import SectionHeading from '@/components/ui/SectionHeading'

interface Props {
  classes: ClassInfo[]
}

export default function ClassesPreview({ classes }: Props) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <SectionHeading
        title="Join Our Classes"
        subtitle="We run weekly sessions for all five languages."
        center
      />
      <div className="mt-10 bg-white border border-primary/20 rounded-2xl shadow-sm overflow-hidden">
        {classes.map((c, i) => {
          const first = c.sessions[0]
          return (
            <div
              key={c.languageId}
              className={`grid grid-cols-[2rem_1fr_auto] items-center gap-x-3 px-4 py-3 sm:px-6 sm:py-4${i > 0 ? ' border-t border-primary/10' : ''}`}
            >
              <span className="text-2xl row-span-2 self-center">{c.flag}</span>
              <span className="font-heading text-base sm:text-lg text-primary">{c.name}</span>
              <span className="row-span-2 self-center bg-muted text-primary text-xs font-medium px-2 py-1 rounded-full text-center">
                {c.level}
              </span>
              <span className="text-xs sm:text-sm text-text-dark/60">
                {first.day} · {first.time}
              </span>
            </div>
          )
        })}
      </div>
      <div className="mt-8 text-center">
        <Link
          href="/classes"
          className="inline-block bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-accent transition-colors"
        >
          See all classes & sign up →
        </Link>
      </div>
    </section>
  )
}
