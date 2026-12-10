import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { Badge, Card, EmptyState, RagLabel, SectionTitle } from '@/components/ui'
import { MilestoneView } from '@/components/MilestoneView'
import { TasksSection } from '@/components/TasksSection'

export const revalidate = 30

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayloadClient()

  const projectResult = await payload.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1 })
  const project = projectResult.docs[0] as any
  if (!project) notFound()

  const where = { project: { equals: project.id } }
  const [milestones, tasks, decisions, questions, risks, resources, statusReports] = await Promise.all([
    payload.find({ collection: 'milestones', where, limit: 100, sort: 'horizon' }),
    payload.find({ collection: 'tasks', where, limit: 200, sort: 'priority' }),
    payload.find({ collection: 'decisions', where, limit: 100, sort: '-date' }),
    payload.find({ collection: 'open-questions', where, limit: 100 }),
    payload.find({ collection: 'risks', where, limit: 100 }),
    payload.find({ collection: 'resources', where, limit: 100 }),
    payload.find({ collection: 'status-reports', where, limit: 5, sort: '-createdDate' }),
  ])

  const milestoneItems = milestones.docs.map((m: any) => ({
    id: m.id,
    title: m.title,
    horizon: m.horizon,
    status: m.status,
    rationale: m.rationale,
  }))

  const pmProjectResult = await payload.find({
    collection: 'pm-projects',
    where: { project: { equals: project.id } },
    limit: 1,
  })
  const pmProject = pmProjectResult.docs[0] as any
  const pmTasksResult = pmProject
    ? await payload.find({ collection: 'pm-tasks', where: { pmProject: { equals: pmProject.id } }, limit: 500 })
    : null
  const pmTaskItems = (pmTasksResult?.docs || []).map((t: any) => ({
    id: t.id,
    title: t.title,
    status: t.status,
    priority: t.priority,
    due: t.due,
    assignees: t.assignees,
  }))

  return (
    <main className="space-y-10">
      <header>
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{project.name}</h1>
          <RagLabel rag={project.ragStatus} />
        </div>
        {project.vision && <p className="mt-2 max-w-3xl text-[var(--text-dim)]">{project.vision}</p>}
        {project.headline && <p className="mt-2 text-sm">{project.headline}</p>}
        {project.weeklyRecipients && (
          <p className="mt-2 text-xs text-[var(--text-dim)]">Weekly report recipients: {project.weeklyRecipients}</p>
        )}
      </header>

      <section>
        <SectionTitle>Timeline &amp; milestones</SectionTitle>
        <MilestoneView milestones={milestoneItems} />
      </section>

      <section>
        <TasksSection
          tasks={tasks.docs.map((t: any) => ({
            id: t.id,
            title: t.title,
            priority: t.priority,
            status: t.status,
            owner: t.owner,
            captured: t.captured,
            sourceLabel: t.sourceLabel,
            sourceUri: t.sourceUri,
          }))}
          pmTasks={pmTaskItems}
        />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <SectionTitle>Risks</SectionTitle>
          <ul className="space-y-2">
            {risks.docs.map((r: any) => (
              <li key={r.id} className="text-sm">
                <Badge tone={r.status === 'flagged' ? 'danger' : 'default'}>{r.status}</Badge>{' '}
                <span className="ml-1">{r.title}</span>
              </li>
            ))}
            {risks.docs.length === 0 && <EmptyState>No risks synced.</EmptyState>}
          </ul>
        </Card>

        <Card>
          <SectionTitle>Open questions</SectionTitle>
          <ul className="space-y-2">
            {questions.docs.map((q: any) => (
              <li key={q.id} className="text-sm">
                {q.question}
                {q.raisedBy && <span className="text-[var(--text-dim)]"> — raised by {q.raisedBy}</span>}
              </li>
            ))}
            {questions.docs.length === 0 && <EmptyState>No open questions synced.</EmptyState>}
          </ul>
        </Card>

        <Card>
          <SectionTitle>Decision log</SectionTitle>
          <ul className="space-y-2">
            {decisions.docs.map((d: any) => (
              <li key={d.id} className="text-sm">
                <span className="text-[var(--text-dim)]">{d.date}</span> — {d.decision}
                {d.needsNathan && (
                  <Badge tone="danger" >needs you</Badge>
                )}
              </li>
            ))}
            {decisions.docs.length === 0 && <EmptyState>No decisions synced.</EmptyState>}
          </ul>
        </Card>
      </section>

      <section>
        <SectionTitle>Resources, documentation &amp; research</SectionTitle>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {resources.docs.map((r: any) => (
            <Card key={r.id}>
              <p className="text-xs uppercase text-[var(--text-dim)]">{r.category}</p>
              <p className="font-medium">{r.title}</p>
              {r.description && <p className="mt-1 text-sm text-[var(--text-dim)]">{r.description}</p>}
            </Card>
          ))}
          {resources.docs.length === 0 && <EmptyState>No resources synced yet.</EmptyState>}
        </div>
      </section>

      <section>
        <SectionTitle>Recent status reports</SectionTitle>
        <div className="space-y-4">
          {statusReports.docs.map((s: any) => (
            <Card key={s.id}>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-medium">{s.period}</h3>
                <RagLabel rag={s.rag} />
              </div>
              {s.headline && <p className="text-sm">{s.headline}</p>}
            </Card>
          ))}
          {statusReports.docs.length === 0 && <EmptyState>No status reports synced yet.</EmptyState>}
        </div>
      </section>
    </main>
  )
}
