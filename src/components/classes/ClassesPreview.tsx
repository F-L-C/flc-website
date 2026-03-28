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
              className={`flex items-center gap-4 px-6 py-4${i > 0 ? ' border-t border-primary/10' : ''}`}
            >
              <span className="text-2xl w-8 shrink-0">{c.flag}</span>
              <span className="font-heading text-lg text-primary w-28 shrink-0">{c.name}</span>
              <span className="text-sm text-text-dark flex-1">
                {first.day} · {first.time}
              </span>
              <span className="bg-muted text-primary text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap">
                {c.level}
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
