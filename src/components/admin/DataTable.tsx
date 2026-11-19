'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'

export interface Column<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
  width?: string
}

export default function DataTable<T extends { id: string }>({
  columns,
  rows,
  editHref,
  onDelete,
  emptyMessage = 'No records yet.',
}: {
  columns: Column<T>[]
  rows: T[]
  editHref?: (row: T) => string
  onDelete?: (row: T) => void
  emptyMessage?: string
}) {
  if (rows.length === 0) {
    return (
      <div
        className="admin-surface px-6 py-16 text-center text-sm"
        style={{ color: 'var(--ad-fg-muted)' }}
      >
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className="admin-surface overflow-hidden">
      <table className="w-full text-sm">
        <thead style={{ background: 'rgba(13,41,42,0.03)', borderBottom: '1px solid var(--ad-border)' }}>
          <tr>
            {columns.map(col => (
              <th
                key={col.key}
                className="text-left font-medium px-4 py-2.5 text-[11px] uppercase tracking-[0.1em]"
                style={{ color: 'var(--ad-fg-muted)', width: col.width }}
              >
                {col.header}
              </th>
            ))}
            {(editHref || onDelete) && (
              <th
                className="text-right font-medium px-4 py-2.5 w-24 text-[11px] uppercase tracking-[0.1em]"
                style={{ color: 'var(--ad-fg-muted)' }}
              >
                Actions
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.id}
              style={{
                borderBottom: i === rows.length - 1 ? 'none' : '1px solid var(--ad-border-soft)',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(13,41,42,0.02)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {columns.map(col => (
                <td key={col.key} className="px-4 py-3" style={{ color: 'var(--ad-fg)' }}>
                  {col.render(row)}
                </td>
              ))}
              {(editHref || onDelete) && (
                <td className="px-4 py-3 text-right whitespace-nowrap">
                  {editHref && (
                    <Link
                      href={editHref(row)}
                      className="text-sm underline underline-offset-2 mr-3"
                      style={{ color: 'var(--ad-accent)' }}
                    >
                      Edit
                    </Link>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(row)}
                      className="text-sm underline underline-offset-2"
                      style={{ color: 'var(--ad-danger)' }}
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
