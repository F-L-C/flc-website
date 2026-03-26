import CountUp from '@/components/ui/CountUp'

const stats = [
  { target: 5, suffix: '', label: 'Languages' },
  { target: 8, suffix: '+', label: 'Members' },
  { target: 5, suffix: '', label: 'Articles' },
  { target: 6, suffix: '+', label: 'Events Held' },
]

export default function StatsBar() {
  return (
    <section className="py-16 border-y border-muted">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(stat => (
          <CountUp key={stat.label} {...stat} />
        ))}
      </div>
    </section>
  )
}
