'use client'
import { useState } from 'react'
import type { QuizQuestion } from '@/lib/types'

export default function QuizWidget({ questions }: { questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const q = questions[current]

  function handleAnswer(option: string) {
    if (selected) return
    setSelected(option)
    if (option === q.answer) setScore(s => s + 1)
  }

  function handleNext() {
    if (current + 1 < questions.length) {
      setCurrent(c => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  function handleRestart() {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="bg-muted rounded-2xl p-8 text-center">
        <p className="font-heading text-4xl font-bold text-primary">{score}/{questions.length}</p>
        <p className="mt-2 font-body text-text-dark/60">
          {score === questions.length ? '🎉 Perfect score!' : score >= questions.length / 2 ? '👍 Good effort!' : '📚 Keep studying!'}
        </p>
        <button onClick={handleRestart} className="mt-6 px-6 py-3 bg-primary text-white rounded-md font-body font-semibold hover:bg-accent transition-colors">
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="bg-muted rounded-2xl p-8">
      <p className="font-body text-sm text-text-dark/50 mb-2">Question {current + 1} of {questions.length}</p>
      <p className="font-heading text-xl font-semibold text-text-dark mb-6">{q.question}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {q.options.map(option => {
          let cls = 'w-full text-left px-4 py-3 rounded-lg border font-body text-sm transition-colors '
          if (!selected) {
            cls += 'border-muted bg-white hover:border-primary hover:text-primary'
          } else if (option === q.answer) {
            cls += 'border-green-500 bg-green-50 text-green-700 font-semibold'
          } else if (option === selected) {
            cls += 'border-red-400 bg-red-50 text-red-600'
          } else {
            cls += 'border-muted bg-white text-text-dark/40'
          }
          return (
            <button key={option} onClick={() => handleAnswer(option)} className={cls} aria-label={option} disabled={!!selected}>
              {option}
            </button>
          )
        })}
      </div>
      {selected && (
        <button onClick={handleNext} className="mt-6 px-6 py-3 bg-primary text-white rounded-md font-body font-semibold hover:bg-accent transition-colors">
          {current + 1 < questions.length ? 'Next →' : 'See Results'}
        </button>
      )}
    </div>
  )
}
