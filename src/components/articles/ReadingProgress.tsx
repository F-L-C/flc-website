'use client'

export default function ReadingProgress() {
  // GSAP ScrollTrigger scrub added in Phase 3
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-muted">
      <div id="reading-progress-bar" className="h-full bg-primary w-0 transition-none" />
    </div>
  )
}
