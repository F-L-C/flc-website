import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-muted">
      {/* ScriptParticles (Three.js) mounted here in Phase 3 */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="font-body text-sm uppercase tracking-[0.3em] text-primary mb-4">
          MIT Academy of Engineering, Alandi
        </p>
        <h1 className="font-heading text-6xl md:text-8xl font-bold text-text-dark leading-tight">
          Foreign<br />Language<br />Club
        </h1>
        <p className="mt-6 font-body text-xl text-text-dark/70">
          Life Long Language Learning
        </p>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Button href="/languages">Explore Languages</Button>
          <Button href="/members" variant="outline">Meet the Club</Button>
        </div>
      </div>
    </section>
  )
}
