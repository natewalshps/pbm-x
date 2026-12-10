'use client'

import { useState } from 'react'
import { Card, EmptyState } from './ui'

type Milestone = {
  id: string
  title: string
  horizon: 'now' | 'next' | 'later'
  status?: string
  rationale?: string
}

const HORIZONS = ['now', 'next', 'later'] as const
const LABELS: Record<string, string> = { now: 'Now', next: 'Next', later: 'Later / opportunities' }

export function MilestoneView({ milestones }: { milestones: Milestone[] }) {
  const [view, setView] = useState<'list' | 'timeline'>('list')
  const byHorizon = (h: string) => milestones.filter((m) => m.horizon === h)

  return (
    <div>
      <div className="mb-3 flex justify-end gap-2 text-xs">
        <button onClick={() => setView('list')} className={toggleClass(view === 'list')}>
          List
        </button>
        <button onClick={() => setView('timeline')} className={toggleClass(view === 'timeline')}>
          Timeline
        </button>
      </div>

      {view === 'list' ? (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {HORIZONS.map((h) => (
            <Card key={h}>
              <h3 className="mb-3 text-sm font-medium">{LABELS[h]}</h3>
              <ul className="space-y-3">
                {byHorizon(h).map((m) => (
                  <li key={m.id} className="text-sm">
                    <p className="font-medium">{m.title}</p>
                    {m.status && <p className="text-[var(--text-dim)]">{m.status}</p>}
                    {m.rationale && <p className="mt-1 text-xs text-[var(--text-dim)]">{m.rationale}</p>}
                  </li>
                ))}
                {byHorizon(h).length === 0 && <EmptyState>Nothing here.</EmptyState>}
              </ul>
            </Card>
          ))}
        </div>
      ) : (
        <div className="relative">
          <div className="pointer-events-none absolute left-0 right-0 top-[1.15rem] hidden h-px bg-[var(--panel-border)] lg:block" />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {HORIZONS.map((h) => (
              <div key={h} className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <span className="relative z-10 h-3 w-3 rounded-full border-2 border-[var(--bg)] bg-white" />
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--text-dim)]">{LABELS[h]}</p>
                </div>
                <div className="space-y-3 border-l border-[var(--panel-border)] pl-4 lg:border-l-0 lg:pl-0">
                  {byHorizon(h).map((m) => (
                    <Card key={m.id} className="!p-3">
                      <p className="text-sm font-medium">{m.title}</p>
                      {m.status && <p className="mt-1 text-xs text-[var(--text-dim)]">{m.status}</p>}
                    </Card>
                  ))}
                  {byHorizon(h).length === 0 && <EmptyState>Nothing here.</EmptyState>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function toggleClass(active: boolean) {
  return `rounded px-2 py-1 border ${
    active ? 'border-white/40 text-[var(--text)]' : 'border-[var(--panel-border)] text-[var(--text-dim)]'
  }`
}
