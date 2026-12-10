import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { Badge, Card, EmptyState, RagLabel, SectionTitle } from '@/components/ui'

export const revalidate = 30

export default async function OverviewPage() {
  const payload = await getPayloadClient()

  const [projects, milestones, tasks, decisions, questions] = await Promise.all([
    payload.find({ collection: 'projects', limit: 50, sort: 'name' }),
    payload.find({
      collection: 'milestones',
      limit: 100,
      sort: 'horizon',
      where: { horizon: { in: ['now', 'next'] } },
      depth: 1,
    }),
    payload.find({
      collection: 'tasks',
      limit: 100,
      where: { or: [{ needsNathan: { equals: true } }, { priority: { equals: 'P1' } }] },
      depth: 1,
    }),
    payload.find({
      collection: 'decisions',
      limit: 50,
      where: { needsNathan: { equals: true } },
      depth: 1,
    }),
    payload.find({ collection: 'open-questions', limit: 50, where: { status: { equals: 'Open' } }, depth: 1 }),
  ])

  const milestonesByProject = groupBy(milestones.docs, (m: any) => m.project?.id)
  const tasksByProject = groupBy(tasks.docs, (t: any) => t.project?.id)

  return (
    <main className="space-y-10">
      <section>
        <SectionTitle>Program status</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {projects.docs.map((p: any) => (
            <Link key={p.id} href={`/projects/${p.slug}`}>
              <Card className="h-full transition hover:border-white/30">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-medium">{p.name}</h3>
                  <RagLabel rag={p.ragStatus} />
                </div>
                <p className="line-clamp-3 text-sm text-[var(--text-dim)]">{p.headline || p.vision || 'No headline yet.'}</p>
                <div className="mt-3 flex gap-3 text-xs text-[var(--text-dim)]">
                  <span>{(milestonesByProject[p.id] || []).length} roadmap items</span>
                  <span>{(tasksByProject[p.id] || []).length} flagged tasks</span>
                </div>
              </Card>
            </Link>
          ))}
          {projects.docs.length === 0 && (
            <EmptyState>No projects synced yet — run the vault sync script.</EmptyState>
          )}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <SectionTitle>Decisions needing you</SectionTitle>
          <ul className="space-y-3">
            {decisions.docs.map((d: any) => (
              <li key={d.id} className="text-sm">
                <span className="text-[var(--text-dim)]">[{d.project?.name}]</span> {d.decision}
              </li>
            ))}
            {decisions.docs.length === 0 && <EmptyState>Nothing flagged — nice.</EmptyState>}
          </ul>
        </Card>
        <Card>
          <SectionTitle>Open questions</SectionTitle>
          <ul className="space-y-3">
            {questions.docs.map((q: any) => (
              <li key={q.id} className="text-sm">
                <span className="text-[var(--text-dim)]">[{q.project?.name}]</span> {q.question}
              </li>
            ))}
            {questions.docs.length === 0 && <EmptyState>No open questions tracked.</EmptyState>}
          </ul>
        </Card>
      </section>

      <section>
        <SectionTitle>Upcoming — Now &amp; Next (all projects)</SectionTitle>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {projects.docs.map((p: any) => {
            const items = (milestonesByProject[p.id] || []).slice(0, 6)
            if (items.length === 0) return null
            return (
              <Card key={p.id}>
                <h3 className="mb-3 font-medium">{p.name}</h3>
                <ul className="space-y-2">
                  {items.map((m: any) => (
                    <li key={m.id} className="text-sm">
                      <Badge tone={m.horizon === 'now' ? 'warn' : 'default'}>{m.horizon}</Badge>{' '}
                      <span className="ml-1">{m.title}</span>
                      {m.status && <span className="ml-1 text-[var(--text-dim)]">— {m.status}</span>}
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </section>

      <section>
        <SectionTitle>P1 tasks &amp; requests across all projects</SectionTitle>
        <Card>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-[var(--text-dim)]">
              <tr>
                <th className="pb-2">Project</th>
                <th className="pb-2">Item</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Owner</th>
                <th className="pb-2">Due</th>
              </tr>
            </thead>
            <tbody>
              {tasks.docs.map((t: any) => (
                <tr key={t.id} className="border-t border-[var(--panel-border)]">
                  <td className="py-2 text-[var(--text-dim)]">{t.project?.name}</td>
                  <td className="py-2">{t.title}</td>
                  <td className="py-2">{t.status}</td>
                  <td className="py-2">{t.owner}</td>
                  <td className="py-2">{t.due}</td>
                </tr>
              ))}
              {tasks.docs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-3 text-[var(--text-dim)]">
                    No P1 items.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      </section>
    </main>
  )
}

function groupBy<T>(arr: T[], keyFn: (item: T) => string | undefined): Record<string, T[]> {
  return arr.reduce((acc: Record<string, T[]>, item) => {
    const key = keyFn(item) || 'unknown'
    acc[key] = acc[key] || []
    acc[key].push(item)
    return acc
  }, {})
}
