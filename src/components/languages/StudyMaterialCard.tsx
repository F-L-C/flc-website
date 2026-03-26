import type { StudyMaterial } from '@/lib/types'
import Tag from '@/components/ui/Tag'

export default function StudyMaterialCard({ material }: { material: StudyMaterial }) {
  return (
    <div className="rounded-xl border border-muted bg-white p-5 hover:border-primary transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <Tag label={material.type} className="mb-2" />
          <h4 className="font-heading text-lg font-semibold text-text-dark">{material.title}</h4>
          <p className="mt-1 font-body text-sm text-text-dark/60">{material.description}</p>
        </div>
      </div>
      <a
        href={material.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center text-sm font-semibold text-primary hover:text-accent transition-colors"
        aria-label={`Open ${material.title} (opens in new tab)`}
      >
        Open resource →
      </a>
    </div>
  )
}
