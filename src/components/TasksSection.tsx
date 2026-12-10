'use client'

import { useState } from 'react'
import { Card, EmptyState } from './ui'
import { EditableTaskStatus } from './EditableTaskStatus'
import { KanbanBoard } from './KanbanBoard'

type Task = {
  id: string
  title: string
  priority?: string
  status: string
  owner?: string
  captured?: string
  sourceLabel?: string
  sourceUri?: string
}

type PmTask = {
  id: string
  title: string
  status: string
  priority: string
  due?: string
  assignees?: string[]
}

export function TasksSection({ tasks, pmTasks }: { tasks: Task[]; pmTasks: PmTask[] }) {
  const [view, setView] = useState<'table' | 'kanban'>('table')

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-dim)]">Tasks &amp; requests</h2>
        <div className="flex gap-2 text-xs">
          <button onClick={() => setView('table')} className={toggleClass(view === 'table')}>
            Table
          </button>
          <button onClick={() => setView('kanban')} className={toggleClass(view === 'kanban')}>
            Kanban
          </button>
        </div>
      </div>

      {view === 'table' ? (
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-[var(--text-dim)]">
            <tr>
              <th className="pb-2">Item</th>
              <th className="pb-2">Priority</th>
              <th className="pb-2">Status</th>
              <th className="pb-2">Owner</th>
              <th className="pb-2">Captured</th>
              <th className="pb-2">Source</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id} className="border-t border-[var(--panel-border)] align-top">
                <td className="py-2">{t.title}</td>
                <td className="py-2">{t.priority}</td>
                <td className="py-2">
                  <EditableTaskStatus taskId={t.id} initialStatus={t.status} />
                </td>
                <td className="py-2">{t.owner}</td>
                <td className="py-2">{t.captured || '—'}</td>
                <td className="py-2">
                  {t.sourceUri ? (
                    <a href={t.sourceUri} className="underline hover:text-[var(--text)]">
                      {t.sourceLabel}
                    </a>
                  ) : (
                    t.sourceLabel || 'Manual entry'
                  )}
                </td>
              </tr>
            ))}
            {tasks.length === 0 && (
              <tr>
                <td colSpan={6} className="py-3">
                  <EmptyState>No tasks synced.</EmptyState>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      ) : (
        <KanbanBoard tasks={pmTasks} />
      )}
    </Card>
  )
}

function toggleClass(active: boolean) {
  return `rounded px-2 py-1 border ${
    active ? 'border-white/40 text-[var(--text)]' : 'border-[var(--panel-border)] text-[var(--text-dim)]'
  }`
}
