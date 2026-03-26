import CountUp from '@/components/ui/CountUp'

const stats = [
  { end: 5, suffix: '', label: 'Languages' },
  { end: 8, suffix: '+', label: 'Members' },
  { end: 5, suffix: '', label: 'Articles' },
  { end: 6, suffix: '+', label: 'Events Held' },
]

export default function StatsBar() {
  return (
    <section className="py-16 border-y border-muted">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(stat => (
          <div key={stat.label} className="text-center">
            <div className="font-heading text-5xl md:text-6xl font-bold text-primary">
              <CountUp end={stat.end} suffix={stat.suffix} />
            </div>
            <p className="mt-2 font-body text-sm uppercase tracking-widest text-text-dark/60">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
