'use client'

interface CountUpProps {
  target: number
  suffix?: string
  label: string
}

export default function CountUp({ target, suffix = '', label }: CountUpProps) {
  // GSAP animated in Phase 3 — shows static value for now
  return (
    <div className="text-center">
      <div className="font-heading text-5xl md:text-6xl font-bold text-primary">
        {target}{suffix}
      </div>
      <div className="mt-2 font-body text-sm uppercase tracking-widest text-text-dark/60">
        {label}
      </div>
    </div>
  )
}
