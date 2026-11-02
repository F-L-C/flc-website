'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import type { QuizQuestion } from '@/lib/editorialContent'
import { flagPalette } from './CountryFlagSvg'

export default function NewsletterQuiz({
  questions,
  countryCode,
}: {
  questions: QuizQuestion[]
  countryCode?: string
}) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState<Record<number, string>>({})
  const [direction, setDirection] = useState(1)

  const finished = step >= questions.length
  const score = Object.entries(picked).filter(([i, v]) => questions[+i].answer === v).length

  function go(dir: 1 | -1) {
    setDirection(dir)
    setStep(s => Math.min(Math.max(0, s + dir), questions.length))
  }
  function pick(opt: string) {
    setPicked(prev => ({ ...prev, [step]: opt }))
  }

  const current = questions[step]
  const answered = picked[step] !== undefined

  return (
    <div className="pt-5 border-t" style={{ borderColor: 'var(--t-border)' }}>
      <div className="flex items-baseline justify-between mb-3">
        <p
          className="font-body text-[11px] uppercase tracking-[0.35em]"
          style={{ color: 'var(--color-primary)' }}
        >
          Knowledge Check
        </p>
        <p
          className="font-mono text-[10px] uppercase tracking-[0.3em]"
          style={{ color: 'var(--t-muted-fg)' }}
        >
          {finished ? 'Scorecard' : `${step + 1} / ${questions.length}`}
        </p>
      </div>

      {/* Tall enough to show the question + all 4 options + breathing room */}
      <div className="relative overflow-visible" style={{ minHeight: 280 }}>
        <AnimatePresence mode="wait" custom={direction}>
          {!finished ? (
            <motion.div
              key={`q-${step}`}
              custom={direction}
              initial={{ x: direction * 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction * -60, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p
                className="font-heading italic mb-5"
                style={{
                  fontSize: 'clamp(1.1rem, 1.4vw, 1.4rem)',
                  lineHeight: 1.3,
                  color: 'var(--t-fg)',
                  paddingBottom: '0.08em',
                }}
              >
                {current.question}
              </p>
              <div className="flex flex-col gap-2">
                {current.options.map(opt => {
                  const chosen = picked[step] === opt
                  const isCorrect = chosen && opt === current.answer
                  const isWrong = chosen && opt !== current.answer
                  return (
                    <button
                      key={opt}
                      onClick={() => pick(opt)}
                      disabled={answered}
                      className="qpill text-left font-body text-sm rounded-full px-4 py-2.5 transition-all duration-300"
                      style={{
                        border: `1px solid ${
                          isCorrect ? 'var(--color-primary)'
                          : isWrong ? '#C04D4D'
                          : 'var(--t-border)'
                        }`,
                        background: chosen
                          ? (isCorrect ? 'var(--color-primary)' : isWrong ? '#C04D4D' : 'transparent')
                          : 'transparent',
                        color: chosen ? 'var(--t-bg)' : 'var(--t-fg)',
                        opacity: answered && !chosen ? 0.45 : 1,
                        cursor: answered ? 'default' : 'pointer',
                      }}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>
            </motion.div>
          ) : (
            <Scorecard
              key="score"
              score={score}
              total={questions.length}
              countryCode={countryCode}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Stepper controls */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => go(-1)}
          disabled={step === 0}
          className="font-body text-sm transition-opacity"
          style={{
            color: 'var(--t-fg)',
            opacity: step === 0 ? 0.3 : 0.8,
            cursor: step === 0 ? 'default' : 'pointer',
          }}
        >
          ← Prev
        </button>
        {!finished ? (
          <button
            onClick={() => go(1)}
            disabled={!answered}
            className="font-body text-sm transition-opacity"
            style={{
              color: 'var(--color-primary)',
              opacity: answered ? 1 : 0.3,
              cursor: answered ? 'pointer' : 'default',
            }}
          >
            {step === questions.length - 1 ? 'See score →' : 'Next →'}
          </button>
        ) : (
          <button
            onClick={() => { setPicked({}); setStep(0); setDirection(-1) }}
            className="font-body text-sm"
            style={{ color: 'var(--color-primary)' }}
          >
            Reset ↻
          </button>
        )}
      </div>

      <style>{`
        .qpill:hover:not(:disabled) {
          background: var(--t-fg);
          color: var(--t-bg);
          border-color: var(--t-fg);
          transform: translateX(4px);
        }
      `}</style>
    </div>
  )
}

function Scorecard({
  score, total, countryCode,
}: { score: number; total: number; countryCode?: string }) {
  // Fire flag-coloured confetti on mount.
  const palette = flagPalette(countryCode)
  if (typeof window !== 'undefined') {
    requestAnimationFrame(() => {
      confetti({
        particleCount: 90,
        spread: 70,
        startVelocity: 42,
        origin: { x: 0.15, y: 0.6 },
        colors: palette,
        scalar: 1.1,
      })
      confetti({
        particleCount: 90,
        spread: 70,
        startVelocity: 42,
        origin: { x: 0.4, y: 0.6 },
        colors: palette,
        scalar: 1.1,
      })
    })
  }
  const pct = Math.round((score / total) * 100)
  const verdict =
    pct === 100 ? 'Full marks. Keep the issue.' :
    pct >= 60   ? 'Nicely done.' :
    pct > 0     ? 'Worth another read.' :
                  'Give the infographic another look.'
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }}
    >
      <p
        className="font-body text-[10px] uppercase tracking-[0.3em] mb-4"
        style={{ color: 'var(--t-muted-fg)' }}
      >
        Your score
      </p>
      <p
        className="font-heading font-bold leading-[0.95]"
        style={{
          fontSize: 'clamp(3.5rem, 8vw, 8rem)',
          letterSpacing: '-0.03em',
          color: 'var(--t-fg)',
          paddingBottom: '0.1em',
        }}
      >
        {score}<span style={{ color: 'var(--t-muted-fg)' }}>/{total}</span>
      </p>
      <p
        className="font-heading italic mt-4"
        style={{
          fontSize: 'clamp(1.1rem, 1.4vw, 1.4rem)',
          color: 'var(--color-primary)',
          paddingBottom: '0.08em',
        }}
      >
        {verdict}
      </p>
      <div className="flex items-center gap-2 mt-6">
        {palette.map((c, i) => (
          <span
            key={i}
            className="w-6 h-6 rounded-full"
            style={{ background: c, border: '1px solid var(--t-border)' }}
            aria-hidden="true"
          />
        ))}
      </div>
    </motion.div>
  )
}
