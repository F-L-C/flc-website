'use client'
import { useState } from 'react'

export default function FactsCarousel({ facts }: { facts: string[] }) {
  const [current, setCurrent] = useState(0)
  const prev = () => setCurrent(i => (i - 1 + facts.length) % facts.length)
  const next = () => setCurrent(i => (i + 1) % facts.length)

  return (
    <div className="bg-muted rounded-2xl p-8 text-center">
      <p className="font-body text-sm uppercase tracking-widest text-primary mb-6">Fun Facts</p>
      <p className="font-heading text-2xl md:text-3xl text-text-dark min-h-[80px] flex items-center justify-center">
        {facts[current]}
      </p>
      <div className="flex items-center justify-center gap-4 mt-8">
        <button onClick={prev} aria-label="Previous fact" className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
          ←
        </button>
        <span className="font-body text-sm text-text-dark/50">{current + 1} / {facts.length}</span>
        <button onClick={next} aria-label="Next fact" className="w-10 h-10 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-colors">
          →
        </button>
      </div>
    </div>
  )
}
