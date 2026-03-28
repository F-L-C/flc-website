import type { ClassInfo } from '@/lib/types'

interface Props {
  classInfo: ClassInfo
}

export default function ClassCard({ classInfo }: Props) {
  const { flag, name, sessions, level, signUpUrl } = classInfo
  const languageName = name

  return (
    <div className="bg-white border border-primary/20 rounded-2xl shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span className="text-4xl">{flag}</span>
        <h3 className="font-heading text-2xl text-primary">{languageName}</h3>
      </div>

      <div className="flex flex-col gap-3">
        {sessions.map((session, i) => (
          <div
            key={`${session.day}-${session.time}`}
            className={i > 0 ? 'pt-3 border-t border-primary/10' : ''}
          >
            <p className="font-semibold text-text-dark">
              {session.day} · {session.time}
            </p>
            <p className="text-sm text-text-dark/60">{session.location}</p>
          </div>
        ))}
      </div>

      <span className="bg-muted text-primary text-xs font-medium px-3 py-1 rounded-full w-fit">
        {level}
      </span>

      <a
        href={signUpUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Sign up for ${languageName} classes (opens in new tab)`}
        className="mt-auto bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-accent transition-colors text-center"
      >
        Sign Up →
      </a>
    </div>
  )
}
