'use client'
import type { Announcement } from '@/lib/types'

export default function AnnouncementTicker({ announcements }: { announcements: Announcement[] }) {
  if (!announcements.length) return null

  const items = [...announcements, ...announcements] // duplicate for seamless loop

  return (
    <div className="bg-primary text-white overflow-hidden py-3 group">
      <div className="flex animate-[ticker_30s_linear_infinite] group-hover:[animation-play-state:paused] whitespace-nowrap">
        {items.map((ann, i) => (
          <span key={`${ann.id}-${i}`} className="flex items-center gap-2 px-8 text-sm font-body shrink-0">
            <span>{ann.text}</span>
            {ann.link && (
              <a
                href={ann.link}
                className="underline underline-offset-2 font-semibold hover:text-white/80 transition-colors"
              >
                {ann.linkLabel} →
              </a>
            )}
            <span className="mx-6 opacity-40">|</span>
          </span>
        ))}
      </div>
    </div>
  )
}
