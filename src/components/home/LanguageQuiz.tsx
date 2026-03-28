'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import SectionHeading from '@/components/ui/SectionHeading'
import { QUIZ_QUESTIONS, WHY_BLURBS, computeQuizResult } from '@/lib/quiz'
import type { Language } from '@/lib/types'

const STORAGE_KEY = 'flc_quiz_result'

interface Props {
  languages: Language[]
}

export default function LanguageQuiz({ languages }: Props) {
  const [step, setStep]         = useState<'quiz' | 'result'>('quiz')
  const [current, setCurrent]   = useState(0)
  const [answers, setAnswers]   = useState<Record<string, string>>({})
  const [result, setResult]     = useState<Language | null>(null)
  const [revealed, setRevealed] = useState(false)
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // On mount: restore saved result from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return
    const lang = languages.find(l => l.id === saved)
    if (lang) {
      setResult(lang)
      setStep('result')
      setRevealed(true)
    }
  }, [languages])

  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) clearTimeout(revealTimerRef.current)
    }
  }, [])

  function handleAnswer(questionId: string, languageId: string) {
    const newAnswers = { ...answers, [questionId]: languageId }
    setAnswers(newAnswers)

    if (current < QUIZ_QUESTIONS.length - 1) {
      setCurrent(current + 1)
      return
    }

    // Last question answered — compute and show result
    const winnerId = computeQuizResult(
      newAnswers,
      QUIZ_QUESTIONS.map(q => q.id),
    )
    const winner = languages.find(l => l.id === winnerId) ?? languages[0]
    setResult(winner)
    localStorage.setItem(STORAGE_KEY, winner.id)
    setStep('result')
    // Small delay so the opacity/scale transition is visible
    revealTimerRef.current = setTimeout(() => setRevealed(true), 50)
  }

  function handleRetake() {
    localStorage.removeItem(STORAGE_KEY)
    setStep('quiz')
    setCurrent(0)
    setAnswers({})
    setResult(null)
    setRevealed(false)
  }

  const question = QUIZ_QUESTIONS[current]

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="What Language Suits You?"
          subtitle="Four quick questions to find your perfect match."
          center
        />

        <div className="max-w-xl mx-auto mt-12">

          {/* ── Quiz view ── */}
          {step === 'quiz' && (
            <div className="bg-white border border-primary/20 rounded-2xl shadow-sm p-8">
              {/* Progress */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-body text-text-dark/40 uppercase tracking-widest">
                  Question {current + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <div className="h-1.5 w-32 bg-primary/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${((current + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <p className="font-heading text-xl font-semibold text-text-dark mb-6">
                {question.text}
              </p>

              <div className="flex flex-col gap-2">
                {question.options.map(option => (
                  <button
                    key={option.language}
                    onClick={() => handleAnswer(question.id, option.language)}
                    className="w-full text-left px-4 py-3 rounded-xl border border-primary/10 font-body text-sm text-text-dark hover:bg-primary/10 hover:text-primary hover:border-primary/30 transition-colors"
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-text-dark/30 text-center mt-5">
                Click an answer to continue →
              </p>
            </div>
          )}

          {/* ── Result view ── */}
          {step === 'result' && result && (
            <div
              className="bg-white border border-primary/20 rounded-2xl shadow-sm p-8 text-center transition-all duration-500"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'scale(1)' : 'scale(0.95)',
              }}
            >
              <div className="text-5xl mb-3">{result.flag}</div>
              <p className="text-xs font-body uppercase tracking-widest text-text-dark/40 mb-1">
                Your language match
              </p>
              <h3 className="font-heading text-3xl font-bold text-primary mb-3">
                {result.name}
              </h3>
              <p className="font-body text-text-dark/70 text-sm mb-6 max-w-xs mx-auto">
                {WHY_BLURBS[result.id] ?? result.tagline}
              </p>

              {/* Cultural highlights */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { emoji: '🍽️', label: result.recommendations.food[0]?.name ?? '' },
                  { emoji: '📍', label: result.recommendations.places[0]?.name ?? '' },
                  { emoji: '🎵', label: result.recommendations.music[0]?.name ?? '' },
                ].map(item => (
                  <div key={item.emoji} className="bg-muted rounded-xl p-3">
                    <div className="text-xl mb-1">{item.emoji}</div>
                    <p className="text-xs font-body text-text-dark/70 leading-tight">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href={`/languages/${result.slug}`}
                className="inline-block w-full py-3 px-6 bg-primary text-white font-body text-sm font-medium rounded-xl hover:bg-accent transition-colors mb-3"
              >
                Explore {result.name} →
              </Link>
              <button
                onClick={handleRetake}
                className="text-xs font-body text-text-dark/40 hover:text-primary transition-colors"
              >
                ↩ Retake quiz
              </button>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
