'use client'

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
}: {
  value: string
  onChange: (next: string) => void
  placeholder?: string
}) {
  return (
    <div className="relative mb-4" style={{ maxWidth: 360 }}>
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="admin-input"
        style={{ paddingLeft: '2.25rem' }}
      />
      <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute pointer-events-none"
        style={{
          left: '0.75rem',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--ad-fg-muted)',
        }}
      >
        <circle cx="11" cy="11" r="7" />
        <path d="M21 21l-4.3-4.3" />
      </svg>
    </div>
  )
}

export function filterRows<T>(
  rows: T[],
  query: string,
  getSearchable: (row: T) => string,
): T[] {
  const q = query.trim().toLowerCase()
  if (!q) return rows
  return rows.filter(r => getSearchable(r).toLowerCase().includes(q))
}
