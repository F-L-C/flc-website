'use client'

export type SortOrder = 'newest' | 'oldest'
export type Category = 'all' | 'articles' | 'newsletters' | 'recommendations'

const CATEGORIES: { key: Category; label: string }[] = [
  { key: 'all',             label: 'All' },
  { key: 'articles',        label: 'Articles' },
  { key: 'newsletters',     label: 'Newsletters' },
  { key: 'recommendations', label: 'Recommendations' },
]

export default function EditorialFilterBar({
  sort, onSort, category, onCategory,
}: {
  sort: SortOrder
  onSort: (s: SortOrder) => void
  category: Category
  onCategory: (c: Category) => void
}) {
  return (
    <div
      className="sticky top-0 z-30 w-full border-b"
      style={{
        background: 'color-mix(in oklab, var(--t-bg) 78%, transparent)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderColor: 'var(--t-border)',
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-4 flex items-center justify-between gap-6">
        {/* Category pills — left */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {CATEGORIES.map(c => {
            const active = c.key === category
            return (
              <button
                key={c.key}
                onClick={() => onCategory(c.key)}
                className="font-body text-xs uppercase tracking-[0.2em] px-3 py-1.5 rounded-full transition-all duration-300 whitespace-nowrap"
                style={{
                  background: active ? 'var(--color-primary)' : 'transparent',
                  color: active ? 'var(--t-bg)' : 'var(--t-fg)',
                  border: `1px solid ${active ? 'var(--color-primary)' : 'var(--t-border)'}`,
                  opacity: active ? 1 : 0.75,
                }}
              >
                {c.label}
              </button>
            )
          })}
        </div>

        {/* Sort — right */}
        <div className="flex items-center gap-3 shrink-0">
          <span
            className="font-body text-[10px] uppercase tracking-[0.3em] hidden sm:inline"
            style={{ color: 'var(--t-muted-fg)' }}
          >
            Sort
          </span>
          <div className="flex items-center gap-1">
            {(['newest', 'oldest'] as SortOrder[]).map(s => {
              const active = sort === s
              return (
                <button
                  key={s}
                  onClick={() => onSort(s)}
                  className="font-body text-xs capitalize px-2.5 py-1 rounded transition-opacity"
                  style={{
                    color: active ? 'var(--color-primary)' : 'var(--t-muted-fg)',
                    opacity: active ? 1 : 0.6,
                    textDecoration: active ? 'underline' : 'none',
                    textUnderlineOffset: '4px',
                  }}
                >
                  {s}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
