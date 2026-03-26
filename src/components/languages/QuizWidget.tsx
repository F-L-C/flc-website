'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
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
        {q.options.map(option => (
          <motion.button
            key={option}
            onClick={() => handleAnswer(option)}
            disabled={!!selected}
            whileTap={{ scale: 0.97 }}
            animate={
              selected === null
                ? {}
                : option === q.answer
                ? { scale: [1, 1.04, 1], backgroundColor: '#dcfce7' }
                : option === selected
                ? { scale: [1, 0.97, 1], backgroundColor: '#fee2e2' }
                : {}
            }
            transition={{ duration: 0.3 }}
            className={`w-full text-left px-4 py-3 rounded-lg border font-body text-sm transition-colors ${
              selected === null
                ? 'border-muted bg-white hover:border-primary hover:text-primary'
                : option === q.answer
                ? 'border-green-500 bg-green-50 text-green-700 font-semibold'
                : option === selected
                ? 'border-red-400 bg-red-50 text-red-600'
                : 'border-muted bg-white text-text-dark/40'
            }`}
            aria-label={option}
          >
            {option}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={`mt-3 text-sm font-body font-medium ${
              selected === q.answer ? 'text-green-700' : 'text-red-700'
            }`}
          >
            {selected === q.answer ? '✓ Correct!' : `✗ The answer is: ${q.answer}`}
          </motion.p>
        )}
      </AnimatePresence>

      {selected && (
        <button onClick={handleNext} className="mt-6 px-6 py-3 bg-primary text-white rounded-md font-body font-semibold hover:bg-accent transition-colors">
          {current + 1 < questions.length ? 'Next →' : 'See Results'}
        </button>
      )}
    </div>
  )
}
