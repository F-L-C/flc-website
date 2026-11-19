'use client'

import { useState } from 'react'
import Markdown from 'react-markdown'

export default function MarkdownField({
  value,
  onChange,
  rows = 14,
  required,
  placeholder,
}: {
  value: string
  onChange: (next: string) => void
  rows?: number
  required?: boolean
  placeholder?: string
}) {
  const [tab, setTab] = useState<'write' | 'preview'>('write')

  return (
    <div
      className="overflow-hidden"
      style={{
        border: '1px solid var(--ad-border)',
        borderRadius: '6px',
        background: '#fff',
      }}
    >
      <div
        className="flex items-center gap-1 px-2 py-1.5"
        style={{
          background: 'rgba(13,41,42,0.03)',
          borderBottom: '1px solid var(--ad-border-soft)',
        }}
      >
        <TabButton active={tab === 'write'} onClick={() => setTab('write')}>
          Write
        </TabButton>
        <TabButton active={tab === 'preview'} onClick={() => setTab('preview')}>
          Preview
        </TabButton>
        <span className="ml-auto text-[10px] uppercase tracking-[0.18em]" style={{ color: 'var(--ad-fg-subtle)' }}>
          Markdown
        </span>
      </div>

      {tab === 'write' ? (
        <textarea
          rows={rows}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          className="w-full px-3 py-3 text-sm focus:outline-none resize-vertical"
          style={{
            background: '#fff',
            color: 'var(--ad-fg)',
            fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
            fontSize: '0.8125rem',
            lineHeight: 1.6,
            border: 'none',
          }}
        />
      ) : (
        <div
          className="px-4 py-4 text-sm"
          style={{
            minHeight: `${rows * 1.5}rem`,
            color: 'var(--ad-fg)',
          }}
        >
          {value.trim() === '' ? (
            <p style={{ color: 'var(--ad-fg-subtle)' }}>Nothing to preview yet.</p>
          ) : (
            <div className="admin-md">
              <Markdown>{value}</Markdown>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-2.5 py-1 text-xs rounded-md transition-colors"
      style={{
        background: active ? '#fff' : 'transparent',
        color: active ? 'var(--ad-fg)' : 'var(--ad-fg-muted)',
        fontWeight: active ? 500 : 400,
        border: active ? '1px solid var(--ad-border)' : '1px solid transparent',
      }}
    >
      {children}
    </button>
  )
}
