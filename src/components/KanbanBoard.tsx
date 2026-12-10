'use client'

import { Card, EmptyState } from './ui'

type PmTask = {
  id: string
  title: string
  status: string
  priority: string
  due?: string
  assignees?: string[]
}

const COLUMNS = [
  { id: 'todo', label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review', label: 'In Review' },
  { id: 'done', label: 'Done' },
  { id: 'blocked', label: 'Blocked' },
  { id: 'cancelled', label: 'Cancelled' },
] as const

const PRIORITY_COLOR: Record<string, string> = {
  critical: '#c47070',
  high: '#b8a06b',
  medium: '#8a94a0',
  low: '#79b58d',
}

export function KanbanBoard({ tasks }: { tasks: PmTask[] }) {
  const byStatus = (status: string) => tasks.filter((t) => t.status === status)

  const nonEmptyColumns = COLUMNS.filter((c) => byStatus(c.id).length > 0 || c.id === 'todo' || c.id === 'in-progress')

  if (tasks.length === 0) {
    return <EmptyState>No Project Manager tasks synced yet — run `npm run sync:pm`.</EmptyState>
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {nonEmptyColumns.map((col) => {
        const items = byStatus(col.id)
        return (
          <div key={col.id} className="w-64 shrink-0">
            <div className="mb-2 flex items-center justify-between px-1">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[var(--text-dim)]">{col.label}</h4>
              <span className="text-xs text-[var(--text-dim)]">{items.length}</span>
            </div>
            <div className="space-y-2">
              {items.map((t) => (
                <Card key={t.id} className="!p-3">
                  <p className="text-sm font-medium">{t.title}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span
                      className="rounded-full px-1.5 py-0.5 text-[10px] font-medium capitalize"
                      style={{ backgroundColor: `${PRIORITY_COLOR[t.priority]}26`, color: PRIORITY_COLOR[t.priority] }}
                    >
                      {t.priority}
                    </span>
                    {t.due && <span className="text-[10px] text-[var(--text-dim)]">Due {t.due}</span>}
                  </div>
                  {t.assignees && t.assignees.length > 0 && (
                    <p className="mt-1 text-xs text-[var(--text-dim)]">{t.assignees.join(', ')}</p>
                  )}
                </Card>
              ))}
              {items.length === 0 && <p className="px-1 text-xs text-[var(--text-dim)]">Nothing here.</p>}
            </div>
          </div>
        )
      })}
    </div>
  )
}
