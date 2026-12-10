import { getPayloadClient } from '@/lib/payload'
import { Card, EmptyState, RagLabel, SectionTitle } from '@/components/ui'

export const revalidate = 30

export default async function CommsPage() {
  const payload = await getPayloadClient()
  const [reports, routing] = await Promise.all([
    payload.find({ collection: 'status-reports', limit: 100, sort: '-createdDate', depth: 1 }),
    payload.find({ collection: 'stakeholder-routing', limit: 50, depth: 1 }),
  ])

  return (
    <main className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">Client &amp; Stakeholder Communications</h1>
        <p className="mt-1 text-[var(--text-dim)]">
          Weekly status reports, roadmaps, and deliverables. Drafts only — nothing here has been sent.
        </p>
      </header>

      <section>
        <SectionTitle>Stakeholder routing</SectionTitle>
        <Card>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase text-[var(--text-dim)]">
              <tr>
                <th className="pb-2">Report</th>
                <th className="pb-2">Recipients</th>
              </tr>
            </thead>
            <tbody>
              {routing.docs.map((r: any) => (
                <tr key={r.id} className="border-t border-[var(--panel-border)] align-top">
                  <td className="py-2">{r.report}</td>
                  <td className="py-2 text-[var(--text-dim)]">{r.recipients}</td>
                </tr>
              ))}
              {routing.docs.length === 0 && (
                <tr>
                  <td colSpan={2} className="py-3">
                    <EmptyState>No routing synced yet.</EmptyState>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card>
      </section>

      <section>
        <SectionTitle>Weekly status reports</SectionTitle>
        <div className="space-y-4">
          {reports.docs.map((r: any) => (
            <Card key={r.id}>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-medium">
                  {r.project?.name} — {r.period}
                </h3>
                <RagLabel rag={r.rag} />
              </div>
              {r.headline && <p className="text-sm">{r.headline}</p>}
              {r.asks && (
                <p className="mt-2 text-xs text-[var(--text-dim)]">
                  <span className="font-medium">Asks: </span>
                  {r.asks}
                </p>
              )}
            </Card>
          ))}
          {reports.docs.length === 0 && <EmptyState>No status reports synced yet.</EmptyState>}
        </div>
      </section>
    </main>
  )
}
