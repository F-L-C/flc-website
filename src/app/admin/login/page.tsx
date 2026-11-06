'use client'

import Image from 'next/image'
import { useState, type FormEvent } from 'react'
import { useAuth } from '@/lib/admin/auth-context'

const INK = '#0D292A'
const MUTED = '#5A6E70'
const IVORY = '#F5F3ED'
const TEAL = '#17636A'
const TEAL_HOVER = '#124F55'

export default function LoginPage() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setErr(null)
    try {
      await login(email, password)
    } catch (ex) {
      setErr(ex instanceof Error ? ex.message : 'Login failed')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: IVORY, color: INK }}
    >
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-8">
          <span className="relative block w-10 h-10 shrink-0">
            <Image
              src="/flc-logo-removebg.png"
              alt="FLC logo"
              fill
              sizes="40px"
              className="object-contain"
              priority
            />
          </span>
          <div>
            <p
              className="font-heading leading-tight"
              style={{ color: INK, fontSize: '1.25rem', letterSpacing: '-0.015em' }}
            >
              FLC Admin
            </p>
            <p className="text-xs" style={{ color: MUTED }}>
              Foreign Language Club · MITAOE
            </p>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="p-6"
          style={{
            background: '#ffffff',
            border: `1px solid ${INK}1F`,
            borderRadius: 8,
            boxShadow: '0 1px 2px rgba(13,41,42,0.04)',
          }}
        >
          <h1
            className="font-heading"
            style={{ color: INK, fontSize: '1.5rem', letterSpacing: '-0.015em' }}
          >
            Sign in
          </h1>
          <p className="text-sm mt-1 mb-5" style={{ color: MUTED }}>
            Admin access only.
          </p>

          <label className="block text-[13px] font-medium mb-1.5" style={{ color: INK }}>
            Email
          </label>
          <input
            type="email"
            required
            autoFocus
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full mb-4"
            style={inputStyle}
          />

          <label className="block text-[13px] font-medium mb-1.5" style={{ color: INK }}>
            Password
          </label>
          <input
            type="password"
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full"
            style={inputStyle}
          />

          {err && (
            <div
              className="mt-4 text-sm px-3 py-2 rounded-md"
              style={{
                background: '#FBEAE8',
                color: '#8E2F26',
                border: '1px solid #E8BFBB',
              }}
            >
              {err}
            </div>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full mt-6 transition-colors"
            style={{
              background: TEAL,
              color: IVORY,
              border: `1px solid ${TEAL}`,
              borderRadius: 6,
              padding: '0.6rem 0.9rem',
              fontSize: '0.875rem',
              fontWeight: 500,
              cursor: busy ? 'not-allowed' : 'pointer',
              opacity: busy ? 0.6 : 1,
            }}
            onMouseEnter={e => (e.currentTarget.style.background = TEAL_HOVER)}
            onMouseLeave={e => (e.currentTarget.style.background = TEAL)}
          >
            {busy ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="text-xs mt-4 text-center" style={{ color: MUTED }}>
          Trouble signing in? Contact the super admin.
        </p>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  background: '#ffffff',
  color: '#0D292A',
  border: '1px solid #0D292A1F',
  borderRadius: 6,
  padding: '0.55rem 0.75rem',
  fontSize: '0.875rem',
  outline: 'none',
}
