import type { Scholarship } from '@/lib/types'

export default function ScholarshipCard({ scholarship }: { scholarship: Scholarship }) {
  return (
    <div className="rounded-xl border border-muted bg-white p-5 hover:border-primary transition-colors">
      <div className="flex items-start justify-between gap-4">
        <h4 className="font-heading text-lg font-semibold text-text-dark flex-1">{scholarship.title}</h4>
        <span className="shrink-0 px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
          {scholarship.deadline}
        </span>
      </div>
      <p className="mt-2 font-body text-sm text-text-dark/60">{scholarship.description}</p>
      <a
        href={scholarship.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
        aria-label={`Apply for ${scholarship.title} (opens in new tab)`}
      >
        Apply now →
      </a>
    </div>
  )
}
