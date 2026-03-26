'use client'
import Image from 'next/image'
import type { TimelineEntry as TEntry } from '@/lib/types'

interface Props {
  entry: TEntry
  index: number
}

export default function TimelineEntry({ entry, index }: Props) {
  const isLeft = index % 2 === 0

  return (
    <div className={`relative flex items-start gap-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Content */}
      <div className={`flex-1 pb-12 ${isLeft ? 'text-right' : 'text-left'}`}>
        <div className="inline-block px-3 py-1 rounded-full bg-primary text-white text-xs font-body font-semibold mb-3">
          {entry.month} {entry.year}
        </div>
        <h3 className="font-heading text-2xl font-bold text-text-dark">{entry.title}</h3>
        <p className="mt-2 font-body text-text-dark/60">{entry.description}</p>
        {entry.image && (
          <div className="relative h-40 mt-4 rounded-xl overflow-hidden">
            <Image src={entry.image} alt={entry.title} fill className="object-cover" />
          </div>
        )}
      </div>

      {/* Center dot */}
      <div className="relative flex flex-col items-center shrink-0">
        <div className="w-4 h-4 rounded-full bg-primary border-4 border-white shadow-md z-10" />
      </div>

      {/* Spacer for opposite side */}
      <div className="flex-1" />
    </div>
  )
}
