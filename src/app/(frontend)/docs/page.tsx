import { getPayloadClient } from '@/lib/payload'
import { Card, EmptyState, SectionTitle } from '@/components/ui'

export const revalidate = 30

const TOPICS = [
  { value: 'aidlc', label: 'AIDLC' },
  { value: 'sdlc', label: 'SDLC' },
  { value: 'claude-skills', label: 'Claude Skills' },
  { value: 'm365-copilot-skills', label: 'M365 Copilot Skills' },
  { value: 'm365-copilot-agents', label: 'M365 Copilot Agents' },
  { value: 'github-copilot', label: 'GitHub Copilot' },
  { value: 'figma-skills', label: 'Figma Skills' },
  { value: 'figma-plugins', label: 'Figma Plugins' },
  { value: 'optum-design-system', label: 'Optum Design System' },
]

export default async function DocsPage() {
  const payload = await getPayloadClient()
  const resources = await payload.find({
    collection: 'resources',
    where: { scope: { equals: 'global' } },
    limit: 200,
  })

  const byTopic = resources.docs.reduce((acc: Record<string, any[]>, r: any) => {
    acc[r.category] = acc[r.category] || []
    acc[r.category].push(r)
    return acc
  }, {})

  return (
    <main className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">Documentation</h1>
        <p className="mt-1 text-[var(--text-dim)]">
          Cross-project reference material: process frameworks, Claude/Copilot/Figma skills, and the Optum Design
          System.
        </p>
      </header>

      {TOPICS.map((topic) => (
        <section key={topic.value}>
          <SectionTitle>{topic.label}</SectionTitle>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(byTopic[topic.value] || []).map((r: any) => (
              <Card key={r.id}>
                <p className="font-medium">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noreferrer" className="hover:underline">
                      {r.title}
                    </a>
                  ) : (
                    r.title
                  )}
                </p>
                {r.description && <p className="mt-1 text-sm text-[var(--text-dim)]">{r.description}</p>}
                {r.path && <p className="mt-1 break-all text-xs text-[var(--text-dim)]">{r.path}</p>}
              </Card>
            ))}
            {(byTopic[topic.value] || []).length === 0 && <EmptyState>Nothing added yet.</EmptyState>}
          </div>
        </section>
      ))}
    </main>
  )
}
