import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { WORKSTREAMS } from '../src/lib/workstreams'
import {
  extractBlockquote,
  extractBullets,
  extractSection,
  extractSnapshotField,
  extractWikiLinkTarget,
  obsidianUri,
  parseFirstMarkdownTable,
  readMarkdown,
  stripWikiLinks,
} from '../src/lib/vault-parse'

const VAULT_PATH = process.env.VAULT_PATH || ''

function wsFolder(name: string) {
  return path.join(VAULT_PATH, name)
}

function mocPath(folder: string, name: string, suffix: string) {
  return path.join(folder, `${name} — ${suffix}.md`)
}

async function syncProject(payload: any, ws: (typeof WORKSTREAMS)[number]) {
  const folder = wsFolder(ws.vaultFolder)
  const moc = readMarkdown(mocPath(folder, ws.vaultFolder, 'Project MOC'))

  let project = (await payload.find({ collection: 'projects', where: { slug: { equals: ws.slug } }, limit: 1 })).docs[0]

  const projectData = {
    name: ws.name,
    slug: ws.slug,
    vaultPath: folder,
    lastSyncedAt: new Date().toISOString(),
    ...(moc
      ? {
          vision: extractBlockquote(moc.content),
          ragStatus: mapRag(extractSnapshotField(moc.content, 'RAG')),
          headline: extractSnapshotField(moc.content, 'Headline'),
          decisionsNeeded: extractSnapshotField(moc.content, 'Decisions needed'),
          topRisk: extractSnapshotField(moc.content, 'Top risk'),
          weeklyRecipients: extractSnapshotField(moc.content, 'Weekly status recipients'),
        }
      : {}),
  }

  if (project) {
    project = await payload.update({ collection: 'projects', id: project.id, data: projectData })
  } else {
    project = await payload.create({ collection: 'projects', data: projectData })
  }

  await syncMilestones(payload, project, folder, ws.vaultFolder)
  await syncTasks(payload, project, folder, ws.vaultFolder)
  await syncDecisions(payload, project, folder, ws.vaultFolder)
  await syncOpenQuestions(payload, project, folder, ws.vaultFolder)
  const latest = await syncStatusReports(payload, project, folder, ws.vaultFolder)
  await syncRisks(payload, project, latest?.body || null)
  await syncProjectResources(payload, project, folder)

  // Fall back to the latest status report's RAG/headline when the Project MOC's own
  // snapshot fields are blank (the vault's snapshot section is often left unfilled).
  if (latest && (project.ragStatus === 'unknown' || !project.headline)) {
    await payload.update({
      collection: 'projects',
      id: project.id,
      data: {
        ragStatus: project.ragStatus === 'unknown' ? latest.rag : project.ragStatus,
        headline: project.headline || latest.headline,
      },
    })
  }

  return project
}

function mapRag(raw: string): string {
  const v = raw.toLowerCase()
  if (v.includes('green')) return 'green'
  if (v.includes('amber') || v.includes('yellow')) return 'amber'
  if (v.includes('red')) return 'red'
  return 'unknown'
}

async function replaceForProject(payload: any, collection: string, projectId: string, rows: Record<string, any>[]) {
  const existing = await payload.find({ collection, where: { project: { equals: projectId } }, limit: 1000 })
  for (const doc of existing.docs) {
    await payload.delete({ collection, id: doc.id })
  }
  for (const row of rows) {
    await payload.create({ collection, data: { ...row, project: projectId } })
  }
}

async function syncMilestones(payload: any, project: any, folder: string, name: string) {
  const roadmap = readMarkdown(mocPath(folder, name, 'Roadmap'))
  if (!roadmap) return
  const rows: Record<string, any>[] = []

  const now = extractSection(roadmap.content, '## Now')
  for (const r of parseFirstMarkdownTable(now || '')) {
    rows.push({ title: stripWikiLinks(r['item'] || ''), horizon: 'now', status: stripWikiLinks(r['status'] || ''), rationale: stripWikiLinks(r['decision / rationale'] || '') })
  }
  const next = extractSection(roadmap.content, '## Next')
  for (const r of parseFirstMarkdownTable(next || '')) {
    rows.push({ title: stripWikiLinks(r['item'] || ''), horizon: 'next', status: stripWikiLinks(r['status'] || ''), rationale: stripWikiLinks(r['decision / rationale'] || '') })
  }
  const later = extractSection(roadmap.content, 'Later')
  for (const r of parseFirstMarkdownTable(later || '')) {
    rows.push({
      title: stripWikiLinks(r['opportunity'] || ''),
      horizon: 'later',
      status: stripWikiLinks(r['why it matters'] || ''),
      rationale: stripWikiLinks(r['dependency'] || ''),
    })
  }

  await replaceForProject(payload, 'milestones', project.id, rows.filter((r) => r.title))
}

async function syncTasks(payload: any, project: any, folder: string, name: string) {
  const filePath = mocPath(path.join(folder, 'Tasks & Requests'), name, 'Tasks & Requests MOC')
  const file = readMarkdown(filePath)
  if (!file) return
  const openItems = extractSection(file.content, '## Open items')
  const table = parseFirstMarkdownTable(openItems || '')
  const rows = table
    .map((r) => {
      // The "Source" cell holds a wikilink to the meeting note a task was captured from,
      // e.g. "[[Meetings/2026-11-10 Standup]]". Left blank, the task was entered by hand.
      const sourceCell = r['source'] || ''
      const sourceTarget = extractWikiLinkTarget(sourceCell)
      return {
        title: stripWikiLinks(r['item'] || ''),
        itemType: (r['type'] || 'task').toLowerCase().includes('request') ? 'request' : 'task',
        priority: /P1|P2|P3/.exec(r['priority'] || '')?.[0] || undefined,
        status: stripWikiLinks(r['status'] || ''),
        owner: stripWikiLinks(r['owner'] || ''),
        due: stripWikiLinks(r['due'] || ''),
        needsNathan: /needs-nathan|needs nathan/i.test(r['status'] || '') || /needs-nathan|needs nathan/i.test(r['item'] || ''),
        sourcePath: filePath,
        captured: stripWikiLinks(r['captured'] || ''),
        sourceLabel: sourceTarget ? stripWikiLinks(sourceCell) : 'Manual entry',
        sourceUri: sourceTarget ? obsidianUri(sourceTarget) : '',
      }
    })
    .filter((r) => r.title && r.status)

  await replaceForProject(payload, 'tasks', project.id, rows)
}

async function syncDecisions(payload: any, project: any, folder: string, name: string) {
  const file = readMarkdown(mocPath(path.join(folder, 'Decisions'), name, 'Decision Log'))
  if (!file) return
  const table = parseFirstMarkdownTable(file.content)
  const rows = table
    .map((r) => ({
      date: r['date'] || '',
      decision: stripWikiLinks(r['decision'] || ''),
      owner: stripWikiLinks(r['owner'] || ''),
      status: stripWikiLinks(r['status'] || ''),
      affectedWork: stripWikiLinks(r['affected work'] || ''),
      needsNathan: /needs-nathan|needs nathan/i.test(r['status'] || ''),
    }))
    .filter((r) => r.decision)

  await replaceForProject(payload, 'decisions', project.id, rows)
}

async function syncOpenQuestions(payload: any, project: any, folder: string, name: string) {
  const file = readMarkdown(path.join(folder, `${name} — Open Questions.md`))
  if (!file) return
  const table = parseFirstMarkdownTable(file.content)
  const rows = table
    .map((r) => ({
      question: stripWikiLinks(r['question'] || ''),
      raisedBy: stripWikiLinks(r['raised by'] || ''),
      likelySource: stripWikiLinks(r['likely source'] || ''),
      status: r['status'] || 'Open',
    }))
    .filter((r) => r.question)

  await replaceForProject(payload, 'open-questions', project.id, rows)
}

async function syncStatusReports(payload: any, project: any, folder: string, name: string) {
  const dir = path.join(folder, 'Status Reports')
  if (!fs.existsSync(dir)) return null
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md') && !f.includes('MOC'))
    .sort()
  let latest: { body: string; rag: string; headline: string } | null = null

  for (const f of files) {
    const parsed = readMarkdown(path.join(dir, f))
    if (!parsed) continue
    const period = parsed.data.period || f
    const headline = stripWikiLinks(extractSection(parsed.content, '## Headline') || '')
    const rag = mapRag(parsed.data.rag || '')
    const exists = (
      await payload.find({ collection: 'status-reports', where: { and: [{ project: { equals: project.id } }, { period: { equals: period } }] }, limit: 1 })
    ).docs[0]
    if (exists) {
      latest = { body: parsed.content, rag, headline }
      continue
    }
    await payload.create({
      collection: 'status-reports',
      data: {
        project: project.id,
        period,
        createdDate: parsed.data.created || undefined,
        rag,
        recipients: parsed.data.recipients || '',
        headline,
        progressThisWeek: extractBullets(extractSection(parsed.content, '## Progress this week')).join('\n'),
        decisionsMade: extractBullets(extractSection(parsed.content, '## Decisions made')).join('\n'),
        decisionsNeededText: extractBullets(extractSection(parsed.content, '## Decisions needed')).join('\n'),
        completed: extractBullets(extractSection(parsed.content, '## Completed')).join('\n'),
        inProgressNext: extractBullets(extractSection(parsed.content, '## In progress / next')).join('\n'),
        risksBlockers: extractBullets(extractSection(parsed.content, '## Risks & blockers')).join('\n'),
        asks: extractBullets(extractSection(parsed.content, '## Asks')).join('\n'),
        rawMarkdown: parsed.content,
        sourcePath: path.join(dir, f),
      },
    })
    latest = { body: parsed.content, rag, headline }
  }
  return latest
}

async function syncRisks(payload: any, project: any, latestReportBody: string | null) {
  const rows = latestReportBody
    ? extractBullets(extractSection(latestReportBody, '## Risks & blockers')).map((title) => ({ title, status: 'flagged' }))
    : []
  await replaceForProject(payload, 'risks', project.id, rows)
}

async function syncProjectResources(payload: any, project: any, folder: string) {
  const rows: Record<string, any>[] = []
  const researchDir = path.join(folder, 'Research')
  const categoryByDir: Record<string, string> = {
    Personas: 'personas',
    Assumptions: 'assumptions',
    'Feature Concepts': 'feature-concepts',
    'Historical Context': 'historical-context',
    'Market & Trend Research': 'market-trend',
    Competitors: 'competitive',
  }

  const scanDir = (dir: string, category: string) => {
    if (!fs.existsSync(dir)) return
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith('.md') || f.startsWith('.')) continue
      if (/template|example/i.test(f)) continue
      rows.push({ title: f.replace(/\.md$/, ''), scope: 'project', category, path: path.join(dir, f) })
    }
  }

  if (fs.existsSync(researchDir)) {
    for (const entry of fs.readdirSync(researchDir)) {
      const full = path.join(researchDir, entry)
      if (fs.statSync(full).isDirectory() && categoryByDir[entry]) {
        scanDir(full, categoryByDir[entry])
      }
    }
  }

  const resourcesDir = path.join(folder, 'Resources')
  scanDir(resourcesDir, 'general')

  await replaceForProject(payload, 'resources', project.id, rows)
}

async function syncGlobalResources(payload: any) {
  const rows: Record<string, any>[] = []

  const skillsDir = path.join(VAULT_PATH, 'Claude', 'skills')
  if (fs.existsSync(skillsDir)) {
    for (const f of fs.readdirSync(skillsDir)) {
      if (!f.endsWith('.md')) continue
      rows.push({ title: f.replace(/\.md$/, ''), scope: 'global', category: 'claude-skills', path: path.join(skillsDir, f) })
    }
  }

  const designSystemDir = path.join(VAULT_PATH, 'Design System')
  if (fs.existsSync(designSystemDir)) {
    const walk = (dir: string) => {
      for (const entry of fs.readdirSync(dir)) {
        const full = path.join(dir, entry)
        if (entry.startsWith('.')) continue
        if (fs.statSync(full).isDirectory()) walk(full)
        else if (entry.endsWith('.md')) rows.push({ title: entry.replace(/\.md$/, ''), scope: 'global', category: 'optum-design-system', path: full })
      }
    }
    walk(designSystemDir)
  }

  const existing = await payload.find({ collection: 'resources', where: { scope: { equals: 'global' } }, limit: 1000 })
  for (const doc of existing.docs) {
    await payload.delete({ collection: 'resources', id: doc.id })
  }
  for (const row of rows) {
    await payload.create({ collection: 'resources', data: row })
  }
}

async function syncStakeholderRouting(payload: any, projects: Record<string, string>) {
  const file = readMarkdown(path.join(VAULT_PATH, '_Consolidated', 'Stakeholder Routing.md'))
  if (!file) return
  const table = parseFirstMarkdownTable(file.content)

  const existing = await payload.find({ collection: 'stakeholder-routing', limit: 1000 })
  for (const doc of existing.docs) {
    await payload.delete({ collection: 'stakeholder-routing', id: doc.id })
  }
  for (const r of table) {
    const report = stripWikiLinks(r['report'] || '')
    if (!report) continue
    const matchedWs = WORKSTREAMS.find((w) => report.toLowerCase().includes(w.name.toLowerCase()))
    await payload.create({
      collection: 'stakeholder-routing',
      data: {
        report,
        recipients: stripWikiLinks(r['recipients'] || ''),
        project: matchedWs ? projects[matchedWs.slug] : undefined,
      },
    })
  }
}

async function main() {
  if (!VAULT_PATH || !fs.existsSync(VAULT_PATH)) {
    console.error(`VAULT_PATH not found: "${VAULT_PATH}". Set it in .env.`)
    process.exit(1)
  }

  const payload = await getPayload({ config })
  const projects: Record<string, string> = {}

  for (const ws of WORKSTREAMS) {
    console.log(`Syncing ${ws.name}...`)
    const project = await syncProject(payload, ws)
    projects[ws.slug] = project.id
  }

  console.log('Syncing global documentation resources...')
  await syncGlobalResources(payload)

  console.log('Syncing stakeholder routing...')
  await syncStakeholderRouting(payload, projects)

  console.log('Vault sync complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
