import { describe, it, expect } from 'vitest'
import { QUIZ_QUESTIONS, computeQuizResult, WHY_BLURBS } from './quiz'

describe('QUIZ_QUESTIONS', () => {
  it('has exactly 4 questions', () => {
    expect(QUIZ_QUESTIONS).toHaveLength(4)
  })

  it('each question has a unique id', () => {
    const ids = QUIZ_QUESTIONS.map(q => q.id)
    expect(new Set(ids).size).toBe(4)
  })

  it('each question has exactly 5 options', () => {
    QUIZ_QUESTIONS.forEach(q => expect(q.options).toHaveLength(5))
  })

  it('each question covers all 5 language ids exactly once', () => {
    const LANGS = ['spanish', 'french', 'japanese', 'german', 'italian']
    QUIZ_QUESTIONS.forEach(q => {
      const langs = q.options.map(o => o.language).sort()
      expect(langs).toEqual([...LANGS].sort())
    })
  })
})

describe('WHY_BLURBS', () => {
  it('has a blurb for all 5 languages', () => {
    const LANGS = ['spanish', 'french', 'japanese', 'german', 'italian']
    LANGS.forEach(l => expect(WHY_BLURBS[l]).toBeTruthy())
  })
})

describe('computeQuizResult', () => {
  const qIds = ['destination', 'content', 'vibe', 'motivation']

  it('returns the language with the most votes', () => {
    const answers = {
      destination: 'japanese',
      content: 'japanese',
      vibe: 'japanese',
      motivation: 'spanish',
    }
    expect(computeQuizResult(answers, qIds)).toBe('japanese')
  })

  it('breaks a tie by the last answer in question order', () => {
    // japanese answers Q1+Q3, french answers Q2+Q4 — tie, last answer is french (Q4)
    const answers = {
      destination: 'japanese',
      content: 'french',
      vibe: 'japanese',
      motivation: 'french',
    }
    expect(computeQuizResult(answers, qIds)).toBe('french')
  })

  it('returns the sole answer when only one question answered', () => {
    const answers = { destination: 'italian' }
    expect(computeQuizResult(answers, qIds)).toBe('italian')
  })

  it('breaks a 2-2 tie by last answer in question order', () => {
    const answers = {
      destination: 'german',
      content: 'german',
      vibe: 'spanish',
      motivation: 'spanish',
    }
    // 2-2 tie; last answer is spanish (Q4)
    expect(computeQuizResult(answers, qIds)).toBe('spanish')
  })
})
