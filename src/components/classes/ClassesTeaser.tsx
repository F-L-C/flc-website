import Link from 'next/link'

export default function ClassesTeaser() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="bg-muted rounded-2xl px-8 py-12 text-center">
        <h2 className="font-heading text-3xl text-primary mb-3">
          Ready to start speaking?
        </h2>
        <p className="text-text-dark/70 mb-8">
          Join our language classes — free for all college students.
        </p>
        <Link
          href="/classes"
          className="inline-block bg-primary text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-accent transition-colors"
        >
          Explore Classes →
        </Link>
      </div>
    </section>
  )
}
