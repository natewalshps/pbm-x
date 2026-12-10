import { getPayloadClient } from '@/lib/payload'
import { Card, EmptyState, SectionTitle } from '@/components/ui'

export const revalidate = 30

const TYPE_LABELS: Record<string, string> = {
  'ai-skill': 'AI Skills',
  plugin: 'Plugins',
  deliverable: 'Deliverables',
  'slide-deck': 'Slide Decks',
  document: 'Documents',
  link: 'Links',
}

export default async function FilesPage() {
  const payload = await getPayloadClient()
  const files = await payload.find({ collection: 'files', limit: 200, depth: 1 })

  const byType = files.docs.reduce((acc: Record<string, any[]>, f: any) => {
    acc[f.type] = acc[f.type] || []
    acc[f.type].push(f)
    return acc
  }, {})

  return (
    <main className="space-y-10">
      <header>
        <h1 className="text-2xl font-semibold">Files &amp; Skills</h1>
        <p className="mt-1 text-[var(--text-dim)]">AI skills, plugins, and links to deliverables such as slide decks.</p>
      </header>

      {Object.keys(TYPE_LABELS).map((type) => (
        <section key={type}>
          <SectionTitle>{TYPE_LABELS[type]}</SectionTitle>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {(byType[type] || []).map((f: any) => (
              <Card key={f.id}>
                <p className="font-medium">
                  {f.url ? (
                    <a href={f.url} target="_blank" rel="noreferrer" className="hover:underline">
                      {f.title}
                    </a>
                  ) : (
                    f.title
                  )}
                </p>
                {f.project?.name && <p className="text-xs text-[var(--text-dim)]">{f.project.name}</p>}
                {f.description && <p className="mt-1 text-sm text-[var(--text-dim)]">{f.description}</p>}
                {f.path && <p className="mt-1 break-all text-xs text-[var(--text-dim)]">{f.path}</p>}
              </Card>
            ))}
            {(byType[type] || []).length === 0 && <EmptyState>None yet.</EmptyState>}
          </div>
        </section>
      ))}
    </main>
  )
}
