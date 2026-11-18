'use client'

// Tiny hook that pairs a list page with the branded ConfirmDialog.
// Usage:
//   const confirmDelete = useConfirmDelete<Row>()
//   <ConfirmDialog
//     open={!!confirmDelete.target}
//     title="Delete item?"
//     message={`"${confirmDelete.target?.title}" will be removed.`}
//     onCancel={confirmDelete.cancel}
//     onConfirm={() => confirmDelete.run(async row => { await api.remove(...) })}
//   />

import { useState, useCallback } from 'react'

export function useConfirmDelete<T>() {
  const [target, setTarget] = useState<T | null>(null)
  const [busy, setBusy] = useState(false)

  const ask = useCallback((row: T) => setTarget(row), [])
  const cancel = useCallback(() => { if (!busy) setTarget(null) }, [busy])
  const run = useCallback(
    async (action: (row: T) => Promise<void> | void) => {
      if (!target) return
      setBusy(true)
      try {
        await action(target)
        setTarget(null)
      } finally {
        setBusy(false)
      }
    },
    [target],
  )

  return { target, busy, ask, cancel, run }
}
