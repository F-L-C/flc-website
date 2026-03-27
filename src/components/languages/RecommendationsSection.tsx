'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import type { Recommendations, MusicItem, MovieItem } from '@/lib/types'

type Tab = 'food' | 'places' | 'music' | 'movies'

const TABS: { key: Tab; label: string; icon: string }[] = [
  { key: 'food', label: 'Food', icon: '🍜' },
  { key: 'places', label: 'Places', icon: '📍' },
  { key: 'music', label: 'Music', icon: '🎵' },
  { key: 'movies', label: 'Movies', icon: '🎬' },
]

interface Props {
  recommendations: Recommendations
}

export default function RecommendationsSection({ recommendations }: Props) {
  const [active, setActive] = useState<Tab>('food')

  const items = recommendations[active]

  return (
    <div>
      {/* Tab pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body font-medium transition-colors ${
              active === tab.key
                ? 'bg-primary text-white'
                : 'bg-muted text-text-dark hover:bg-primary/10'
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {items.map((item) => (
            <div key={item.name} className="bg-white border border-primary/20 rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-40">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <p className="font-body font-semibold text-text-dark text-sm">{item.name}</p>
                {'artist' in item && (
                  <p className="font-body text-text-dark/60 text-xs mt-0.5">{(item as MusicItem).artist}</p>
                )}
                {'year' in item && (
                  <p className="font-body text-text-dark/60 text-xs mt-0.5">{(item as MovieItem).year}</p>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
