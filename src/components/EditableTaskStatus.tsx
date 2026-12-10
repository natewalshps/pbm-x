'use client'

import { useState } from 'react'

type SaveState = 'idle' | 'saved' | 'vault-missing' | 'error'

export function EditableTaskStatus({ taskId, initialStatus }: { taskId: string; initialStatus: string }) {
  const [value, setValue] = useState(initialStatus)
  const [saving, setSaving] = useState(false)
  const [saveState, setSaveState] = useState<SaveState>('idle')

  async function save() {
    if (value === initialStatus) return
    setSaving(true)
    setSaveState('idle')
    try {
      const res = await fetch(`/api/tasks/${taskId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: value }),
      })
      if (!res.ok) throw new Error('save failed')
      const data = await res.json()
      setSaveState(data.vaultUpdated ? 'saved' : 'vault-missing')
    } catch {
      setSaveState('error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex min-w-[9rem] flex-col gap-1">
      <input
        className="w-full rounded border border-[var(--panel-border)] bg-transparent px-2 py-1 text-sm disabled:opacity-60"
        value={value}
        disabled={saving}
        onChange={(e) => {
          setValue(e.target.value)
          setSaveState('idle')
        }}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === 'Enter') (e.target as HTMLInputElement).blur()
        }}
      />
      {saving && <span className="text-xs text-[var(--text-dim)]">Saving…</span>}
      {!saving && saveState === 'saved' && <span className="text-xs text-emerald-400">Saved to vault</span>}
      {!saving && saveState === 'vault-missing' && (
        <span className="text-xs text-amber-400">Saved here — vault row not found</span>
      )}
      {!saving && saveState === 'error' && <span className="text-xs text-red-400">Failed to save</span>}
    </div>
  )
}
