'use client'

import { useEffect, useState } from 'react'
import type { Member } from '@/lib/types'

// Static sans-serif prefix stays constant; the typed phrase cycles beneath it.
const TYPED_PHRASES = [
  'an instructor.',
  'a curious learner.',
  'an organization.',
]

function Typewriter({ phrases }: { phrases: string[] }) {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = phrases[i]
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), 1600)
      return () => clearTimeout(t)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setI((i + 1) % phrases.length)
      return
    }
    const delay = deleting ? 28 : 55
    const t = setTimeout(() => {
      setText(prev => deleting
        ? current.slice(0, prev.length - 1)
        : current.slice(0, prev.length + 1),
      )
    }, delay)
    return () => clearTimeout(t)
  }, [text, deleting, i, phrases])

  return (
    <span
      className="font-heading italic"
      style={{ color: 'var(--color-primary)', fontWeight: 500 }}
    >
      {text}
      <span
        aria-hidden="true"
        style={{
          display: 'inline-block',
          marginLeft: '2px',
          width: '2px',
          height: '0.9em',
          verticalAlign: '-0.1em',
          background: 'var(--color-primary)',
          animation: 'typewriter-caret 1s steps(2) infinite',
        }}
      />
    </span>
  )
}

type FormStatus = 'idle' | 'sending' | 'sent' | 'error'

export default function Community(_props: { members: Member[] }) {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !message) {
      setStatus('error'); setError('Please fill all three fields.'); return
    }
    setStatus('sending'); setError(null)

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      }).catch(() => null)
      if (res && res.ok) {
        setStatus('sent')
        form.reset()
        return
      }
    } catch { /* fall through to mailto */ }

    const subject = encodeURIComponent(`Hello from ${name}`)
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`)
    window.location.href = `mailto:foreignlanguageclub@mitaoe.ac.in?subject=${subject}&body=${body}`
    setStatus('sent')
    form.reset()
  }

  return (
    <section
      id="community"
      className="relative flex-1 flex items-center"
      style={{ background: 'var(--t-bg)', paddingTop: '5rem', paddingBottom: '2rem' }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-stretch">

          {/* Left — headline + typewriter + bottom anchor */}
          <div className="flex flex-col h-full">
            <div>
              <p className="font-body text-[11px] uppercase tracking-[0.35em] mb-6" style={{ color: 'var(--color-primary)' }}>
                Contact
              </p>
              <h2
                className="font-heading font-bold leading-[1.05] mb-10"
                style={{ fontSize: 'clamp(2.4rem, 4.4vw, 3.8rem)', color: 'var(--t-fg)', letterSpacing: '-0.02em' }}
              >
                Reach out to us.
              </h2>
              <div
                className="font-heading italic"
                style={{
                  fontSize: 'clamp(1.6rem, 2.4vw, 2.2rem)',
                  color: 'var(--t-fg)',
                  lineHeight: 1.3,
                  minHeight: '2.6em',
                  fontWeight: 400,
                }}
              >
                You may be{' '}
                <Typewriter phrases={TYPED_PHRASES} />
              </div>
            </div>

            {/* Anchored at the bottom of the left column — same baseline as the Send button on the right. */}
            <p className="font-body text-sm mt-auto pt-10" style={{ color: 'var(--t-muted-fg)' }}>
              Write to us at{' '}
              <a href="mailto:foreignlanguageclub@mitaoe.ac.in" className="underline underline-offset-4" style={{ color: 'var(--color-primary)' }}>
                foreignlanguageclub@mitaoe.ac.in
              </a>
              {' '}— we'll reply within a week.
            </p>
          </div>

          {/* Right — compact form */}
          <form onSubmit={onSubmit} className="flex flex-col gap-7 h-full">
            {/* Name + Email side-by-side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field name="name" label="Name" type="text" autoComplete="name" />
              <Field name="email" label="Email" type="email" autoComplete="email" />
            </div>
            {/* Message full-width */}
            <Field name="message" label="Message" multiline />

            {/* Send — right-aligned, framing the right edge of the form */}
            <div className="mt-auto flex items-center justify-end gap-4">
              {status === 'error' && error && (
                <span className="font-body text-xs" style={{ color: '#c0574d' }}>{error}</span>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-3 px-7 py-3.5 font-body text-sm font-semibold rounded-full transition-opacity disabled:opacity-60 hover:opacity-85"
                style={{ background: 'var(--color-primary)', color: 'var(--color-ivory)' }}
              >
                {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent — thank you' : 'Send'}
                <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes typewriter-caret { to { background: transparent; } }
        #community .contact-input {
          border: none;
          border-bottom: 1px solid var(--t-border);
          transition: border-color 300ms ease;
        }
        #community .contact-input:focus {
          border-bottom-color: var(--color-primary);
        }
      `}</style>
    </section>
  )
}

function Field({ name, label, type = 'text', autoComplete, multiline = false }: {
  name: string
  label: string
  type?: string
  autoComplete?: string
  multiline?: boolean
}) {
  const inputProps = {
    name,
    autoComplete,
    required: true,
    className: 'contact-input w-full bg-transparent font-body outline-none pt-1 pb-2',
    style: {
      color: 'var(--t-fg)',
      fontSize: '1rem',
    } as React.CSSProperties,
  }
  return (
    <label className="block">
      <span className="font-body text-xs uppercase tracking-widest block mb-1" style={{ color: 'var(--t-muted-fg)' }}>
        {label}
      </span>
      {multiline
        ? <textarea {...inputProps} rows={5} style={{ ...inputProps.style, minHeight: '120px', resize: 'vertical' }} />
        : <input {...inputProps} type={type} />
      }
    </label>
  )
}
