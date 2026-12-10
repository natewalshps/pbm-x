import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl border border-[var(--panel-border)] bg-[var(--panel)] p-5 ${className}`}
    >
      {children}
    </div>
  )
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--text-dim)]">{children}</h2>
}

export function RagDot({ rag }: { rag?: string | null }) {
  const cls = rag && ['green', 'amber', 'red'].includes(rag) ? `rag-${rag}` : 'rag-unknown'
  return <span className={`rag-dot ${cls}`} />
}

export function RagLabel({ rag }: { rag?: string | null }) {
  const cls = rag && ['green', 'amber', 'red'].includes(rag) ? `rag-${rag}` : 'rag-unknown'
  const label = rag ? rag.charAt(0).toUpperCase() + rag.slice(1) : 'Unknown'
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${cls}`}>
      <RagDot rag={rag} /> {label}
    </span>
  )
}

export function Badge({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'warn' | 'danger' }) {
  const toneClass =
    tone === 'warn'
      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
      : tone === 'danger'
        ? 'bg-red-500/10 text-red-400 border-red-500/30'
        : 'bg-white/5 text-[var(--text-dim)] border-[var(--panel-border)]'
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs ${toneClass}`}>
      {children}
    </span>
  )
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="text-sm text-[var(--text-dim)]">{children}</p>
}
