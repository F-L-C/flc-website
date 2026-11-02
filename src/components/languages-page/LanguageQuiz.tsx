'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import gsap from 'gsap'
import FlagIcon from '@/components/experiment/FlagIcon'

type Slug = 'spanish' | 'french' | 'japanese' | 'german' | 'italian'
interface Option { label: string; score: Slug }
interface Question { prompt: string; options: Option[] }

const QUESTIONS: Question[] = [
  {
    prompt: 'A perfect weekend sounds like…',
    options: [
      { label: 'Late tapas and flamenco until midnight',    score: 'spanish'  },
      { label: 'A bookshop, a croissant, a long walk',      score: 'french'   },
      { label: 'A tea ceremony, then quiet city rain',      score: 'japanese' },
      { label: 'A philosophy book and a loud beer hall',    score: 'german'   },
      { label: 'Pasta by the sea and three espressos',      score: 'italian'  },
    ],
  },
  {
    prompt: 'What draws you to a language?',
    options: [
      { label: 'Rhythm — I want to sing it',                score: 'spanish'  },
      { label: 'Nuance — I like the half-shades',           score: 'french'   },
      { label: 'A whole new writing system',                score: 'japanese' },
      { label: 'Precision — rules that click',              score: 'german'   },
      { label: 'Expressive gestures and warm vowels',       score: 'italian'  },
    ],
  },
  {
    prompt: 'Pick a text you would read first.',
    options: [
      { label: 'Neruda poems',                              score: 'spanish'  },
      { label: 'A Camus essay',                             score: 'french'   },
      { label: 'A Murakami short story',                    score: 'japanese' },
      { label: 'A page of Kafka',                           score: 'german'   },
      { label: 'A Calvino fable',                           score: 'italian'  },
    ],
  },
  {
    prompt: 'A good evening ends with…',
    options: [
      { label: 'Dancing — any kind',                        score: 'spanish'  },
      { label: 'Wine and a slow conversation',              score: 'french'   },
      { label: 'A bowl of ramen under neon signs',          score: 'japanese' },
      { label: 'An unhurried pretzel and a map',            score: 'german'   },
      { label: 'Dessert, then more dessert',                score: 'italian'  },
    ],
  },
]

const RESULTS: Record<Slug, { title: string; blurb: string }> = {
  spanish:  { title: 'Spanish',  blurb: 'You like warmth and rhythm. Español is calling.'   },
  french:   { title: 'French',   blurb: 'You read between lines. Le français vous attend.'  },
  japanese: { title: 'Japanese', blurb: 'You find elegance in restraint. 日本語 fits.'      },
  german:   { title: 'German',   blurb: 'You love precision and depth. Deutsch is for you.' },
  italian:  { title: 'Italian',  blurb: 'You live out loud. Italiano è perfetto.'           },
}

const CONFETTI_COLORS = ['#17636A', '#122629', '#C89844', '#F4F3EF', '#D9E8E5']

export default function LanguageQuiz() {
  const [idx, setIdx] = useState(0)
  const [scores, setScores] = useState<Record<Slug, number>>({ spanish: 0, french: 0, japanese: 0, german: 0, italian: 0 })
  const [winner, setWinner] = useState<Slug | null>(null)
  const revealTitleRef = useRef<HTMLHeadingElement>(null)

  function pick(opt: Option) {
    const nextScores = { ...scores, [opt.score]: scores[opt.score] + 1 }
    setScores(nextScores)
    if (idx + 1 >= QUESTIONS.length) {
      const top = (Object.entries(nextScores) as [Slug, number][])
        .sort((a, b) => b[1] - a[1])[0][0]
      setWinner(top)
      // Confetti burst from the bottom corners.
      setTimeout(() => fireConfetti(), 50)
    } else {
      setIdx(idx + 1)
    }
  }

  function restart() {
    setScores({ spanish: 0, french: 0, japanese: 0, german: 0, italian: 0 })
    setIdx(0)
    setWinner(null)
  }

  // Title fade-up on reveal.
  useEffect(() => {
    if (!winner) return
    const title = revealTitleRef.current
    if (!title) return
    gsap.fromTo(
      title,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out', delay: 0.25 },
    )
  }, [winner])

  const progress = winner ? 1 : (idx / QUESTIONS.length)

  return (
    <section
      className="min-h-[80vh] w-full flex items-center justify-center py-16 relative overflow-hidden"
      style={{ background: 'var(--t-bg)' }}
    >
      {!winner ? (
          <div
            key="grid"
            className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20"
          >
            {/* LHS — the active question + answers */}
            <div className="md:order-1 flex flex-col justify-center">
                <motion.div
                  key={idx}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3
                    className="font-heading font-bold text-3xl lg:text-4xl leading-[1.1] mb-8"
                    style={{ color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
                  >
                    {QUESTIONS[idx].prompt}
                  </h3>
                  <div className="flex flex-col gap-3">
                    {QUESTIONS[idx].options.map(opt => (
                      <QuizButton key={opt.label} label={opt.label} onClick={() => pick(opt)} />
                    ))}
                  </div>
                </motion.div>
            </div>

            {/* RHS — pinned context */}
            <div className="md:order-2 flex flex-col justify-center">
              <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-5" style={{ color: 'var(--color-primary)' }}>
                The Quiz
              </p>
              <h2
                className="font-heading font-bold leading-[1.02] text-5xl lg:text-7xl"
                style={{ color: 'var(--t-fg)', letterSpacing: '-0.03em' }}
              >
                Which language{' '}
                <span className="italic font-normal block" style={{ color: 'var(--color-primary)' }}>
                  fits your brain?
                </span>
              </h2>
              <div className="mt-10">
                <p className="font-body text-[11px] uppercase tracking-[0.3em] mb-3" style={{ color: 'var(--t-muted-fg)' }}>
                  Question {idx + 1} of {QUESTIONS.length}
                </p>
                <div className="relative h-[2px]" style={{ background: 'var(--t-border)' }} aria-hidden="true">
                  <div
                    style={{
                      position: 'absolute', top: 0, left: 0, bottom: 0,
                      width: `${progress * 100}%`,
                      background: 'var(--color-primary)',
                      transition: 'width 500ms cubic-bezier(0.65, 0, 0.35, 1)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <RevealCard
            key="reveal"
            winner={winner}
            onRestart={restart}
            titleRef={revealTitleRef}
          />
        )}
    </section>
  )
}

function RevealCard({
  winner, onRestart, titleRef,
}: {
  winner: Slug
  onRestart: () => void
  clipRef?: React.RefObject<HTMLDivElement | null>
  titleRef: React.RefObject<HTMLHeadingElement | null>
}) {
  const r = RESULTS[winner]
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6 } }}
      className="absolute inset-0 flex items-center justify-center z-50"
      style={{ background: '#122629' }}
    >
      <div className="relative z-10 text-center px-8 max-w-3xl">
        <div className="flex justify-center mb-6">
          <FlagIcon flag={winner} size={56} />
        </div>
        <p
          className="font-body text-[11px] uppercase tracking-[0.4em] mb-4"
          style={{ color: '#D9E8E5' }}
        >
          Your language is
        </p>
        <h3
          ref={titleRef}
          className="font-heading font-bold leading-[0.95]"
          style={{
            fontSize: 'clamp(3.5rem, 10vw, 8rem)',
            color: '#F4F3EF',
            letterSpacing: '-0.03em',
            textShadow: '0 0 60px rgba(244,243,239,0.35), 0 0 120px rgba(23,99,106,0.45)',
          }}
        >
          {r.title}.
        </h3>
        <p
          className="font-body mt-6 max-w-xl mx-auto"
          style={{ fontSize: '1.15rem', color: '#F4F3EF', opacity: 0.9 }}
        >
          {r.blurb}
        </p>
        <div className="mt-10 flex items-center justify-center gap-8">
          <Link
            href={`/languages/${winner}`}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full font-body text-sm font-semibold transition-all duration-500 hover:-translate-y-0.5"
            style={{
              background: '#F4F3EF',
              color: '#122629',
              boxShadow: '0 14px 48px rgba(0,0,0,0.4)',
            }}
          >
            Explore {r.title}
            <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">&rarr;</span>
          </Link>
          <button
            onClick={onRestart}
            className="font-body text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: '#D9E8E5' }}
          >
            Try again
          </button>
        </div>
      </div>
    </motion.div>
  )
}

function QuizButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="qz-btn group w-full text-left px-6 py-4 rounded-full font-body transition-all duration-300 ease-out"
      style={{
        border: '1px solid color-mix(in oklab, var(--t-fg) 25%, transparent)',
        color: 'var(--t-fg)',
        background: 'transparent',
        fontSize: '0.98rem',
        fontWeight: 500,
      }}
    >
      <span className="qz-label inline-flex items-center gap-3">
        <span className="qz-arrow opacity-0 -translate-x-2 transition-all duration-300">&rarr;</span>
        {label}
      </span>
      <style>{`
        .qz-btn:hover {
          background: #122629;
          color: #F4F3EF;
          border-color: #122629;
          transform: translateX(8px);
          box-shadow: 0 10px 30px rgba(18,38,41,0.3);
        }
        .qz-btn:hover .qz-arrow {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </button>
  )
}

function fireConfetti() {
  const end = Date.now() + 900
  const colors = CONFETTI_COLORS
  ;(function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 65,
      startVelocity: 55,
      origin: { x: 0, y: 0.95 },
      colors,
      scalar: 1.1,
      ticks: 220,
    })
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 65,
      startVelocity: 55,
      origin: { x: 1, y: 0.95 },
      colors,
      scalar: 1.1,
      ticks: 220,
    })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}
