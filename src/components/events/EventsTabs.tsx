'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EventCard from './EventCard'
import type { Event, Gallery } from '@/lib/types'

interface Props {
  upcoming: Event[]
  past: Event[]
  galleries: Gallery[]
}

export default function EventsTabs({ upcoming, past, galleries }: Props) {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming')

  const events = tab === 'upcoming' ? upcoming : past

  return (
    <div>
      {/* Tabs */}
      <div className="flex gap-2 mb-10 border-b border-muted">
        {(['upcoming', 'past'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-selected={tab === t}
            className={`px-6 py-3 font-body text-sm font-semibold capitalize border-b-2 -mb-px transition-colors ${
              tab === t ? 'border-primary text-primary' : 'border-transparent text-text-dark/50 hover:text-text-dark'
            }`}
          >
            {t} Events
          </button>
        ))}
      </div>

      {/* Content with crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.length === 0 ? (
              <p className="col-span-3 text-center font-body text-text-dark/50 py-16">No {tab} events.</p>
            ) : (
              events.map(event => (
                <EventCard
                  key={event.id}
                  event={event}
                  gallery={galleries.find(g => g.event === event.id)}
                  upcoming={tab === 'upcoming'}
                />
              ))
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
