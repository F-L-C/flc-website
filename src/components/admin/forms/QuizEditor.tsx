'use client'

import type { QuizQuestion } from '@/lib/admin/schemas'

function emptyQuestion(): QuizQuestion {
  return {
    id: crypto.randomUUID(),
    prompt: '',
    options: ['', ''],
    correctIndex: 0,
    explanation: '',
  }
}

export default function QuizEditor({
  questions,
  onChange,
}: {
  questions: QuizQuestion[]
  onChange: (next: QuizQuestion[]) => void
}) {
  function updateQ(i: number, patch: Partial<QuizQuestion>) {
    onChange(questions.map((q, idx) => (idx === i ? { ...q, ...patch } : q)))
  }
  function removeQ(i: number) {
    onChange(questions.filter((_, idx) => idx !== i))
  }
  function moveQ(i: number, dir: -1 | 1) {
    const j = i + dir
    if (j < 0 || j >= questions.length) return
    const copy = [...questions]
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
    onChange(copy)
  }
  function updateOpt(qi: number, oi: number, v: string) {
    const q = questions[qi]
    const opts = q.options.map((o, idx) => (idx === oi ? v : o))
    updateQ(qi, { options: opts })
  }
  function addOpt(qi: number) {
    const q = questions[qi]
    if (q.options.length >= 6) return
    updateQ(qi, { options: [...q.options, ''] })
  }
  function removeOpt(qi: number, oi: number) {
    const q = questions[qi]
    if (q.options.length <= 2) return
    const opts = q.options.filter((_, idx) => idx !== oi)
    const correctIndex = q.correctIndex === oi
      ? 0
      : q.correctIndex > oi ? q.correctIndex - 1 : q.correctIndex
    updateQ(qi, { options: opts, correctIndex })
  }

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div
          key={q.id}
          className="p-4"
          style={{
            background: 'color-mix(in oklab, var(--ad-fg) 2%, var(--ad-surface))',
            border: '1px solid var(--ad-border)',
            borderRadius: '8px',
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-[10px] uppercase tracking-[0.18em] font-medium"
              style={{ color: 'var(--ad-fg-muted)' }}
            >
              Question {qi + 1}
            </span>
            <div className="flex gap-3 text-xs">
              <button
                type="button"
                onClick={() => moveQ(qi, -1)}
                disabled={qi === 0}
                style={{ color: 'var(--ad-fg-muted)', opacity: qi === 0 ? 0.3 : 1 }}
              >
                ↑ Up
              </button>
              <button
                type="button"
                onClick={() => moveQ(qi, 1)}
                disabled={qi === questions.length - 1}
                style={{ color: 'var(--ad-fg-muted)', opacity: qi === questions.length - 1 ? 0.3 : 1 }}
              >
                ↓ Down
              </button>
              <button type="button" onClick={() => removeQ(qi)} style={{ color: 'var(--ad-danger)' }}>
                Remove
              </button>
            </div>
          </div>

          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--ad-fg)' }}>
            Prompt
          </label>
          <input
            value={q.prompt}
            onChange={e => updateQ(qi, { prompt: e.target.value })}
            placeholder="What is the French word for…"
            className="admin-input mb-3"
            required
          />

          <label className="block text-xs font-medium mb-1" style={{ color: 'var(--ad-fg)' }}>
            Options · tick the correct one
          </label>
          <div className="space-y-2 mb-3">
            {q.options.map((opt, oi) => (
              <div key={oi} className="flex items-center gap-2">
                <input
                  type="radio"
                  name={`correct-${q.id}`}
                  checked={q.correctIndex === oi}
                  onChange={() => updateQ(qi, { correctIndex: oi })}
                  style={{ accentColor: 'var(--ad-accent)' }}
                />
                <input
                  value={opt}
                  onChange={e => updateOpt(qi, oi, e.target.value)}
                  placeholder={`Option ${oi + 1}`}
                  className="admin-input flex-1"
                  required
                />
                {q.options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOpt(qi, oi)}
                    style={{ color: 'var(--ad-fg-subtle)' }}
                    aria-label="Remove option"
                  >
                    ×
                  </button>
                )}
              </div>
            ))}
          </div>
          {q.options.length < 6 && (
            <button
              type="button"
              onClick={() => addOpt(qi)}
              className="text-xs underline underline-offset-2 mb-3"
              style={{ color: 'var(--ad-accent)' }}
            >
              + Add option
            </button>
          )}

          <label className="block text-xs font-medium mb-1 mt-3" style={{ color: 'var(--ad-fg)' }}>
            Explanation (optional)
          </label>
          <textarea
            rows={2}
            value={q.explanation ?? ''}
            onChange={e => updateQ(qi, { explanation: e.target.value })}
            placeholder="Shown after the user picks — adds context."
            className="admin-input"
            style={{ lineHeight: 1.55 }}
          />
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...questions, emptyQuestion()])}
        className="admin-btn admin-btn-secondary"
      >
        + Add question
      </button>
    </div>
  )
}
