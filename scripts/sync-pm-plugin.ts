import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const VAULT_PATH = process.env.VAULT_PATH || ''
const PROJECTS_DIR = path.join(VAULT_PATH, 'Projects')

async function main() {
  if (!VAULT_PATH || !fs.existsSync(PROJECTS_DIR)) {
    console.error(`Projects folder not found under VAULT_PATH: "${PROJECTS_DIR}"`)
    process.exit(1)
  }

  const payload = await getPayload({ config })

  const entries = fs.readdirSync(PROJECTS_DIR)
  const projectFiles = entries.filter((f) => f.endsWith('.md'))

  const pmProjectDbIdByPmId: Record<string, string> = {}

  for (const file of projectFiles) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf-8')
    const { data } = matter(raw)
    if (!data['pm-project']) continue

    const pmId = data.id
    const matchingProject = await payload.find({
      collection: 'projects',
      where: { name: { equals: data.title } },
      limit: 1,
    })

    const existing = (
      await payload.find({ collection: 'pm-projects', where: { pmId: { equals: pmId } }, limit: 1 })
    ).docs[0]

    const projectData = {
      pmId,
      title: data.title || '',
      description: data.description || '',
      color: data.color || '',
      icon: data.icon || '',
      project: matchingProject.docs[0]?.id,
    }

    const doc = existing
      ? await payload.update({ collection: 'pm-projects', id: existing.id, data: projectData })
      : await payload.create({ collection: 'pm-projects', data: projectData })

    pmProjectDbIdByPmId[pmId] = doc.id
    console.log(`Synced PM project: ${data.title}`)
  }

  for (const file of projectFiles) {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf-8')
    const { data } = matter(raw)
    if (!data['pm-project']) continue

    const projectId = data.id
    const tasksDir = path.join(PROJECTS_DIR, `${file.replace(/\.md$/, '')}_tasks`)
    if (!fs.existsSync(tasksDir)) continue

    const existingTasks = await payload.find({
      collection: 'pm-tasks',
      where: { pmProject: { equals: pmProjectDbIdByPmId[projectId] } },
      limit: 1000,
    })
    const existingByPmId: Record<string, any> = {}
    for (const t of existingTasks.docs) existingByPmId[(t as any).pmId] = t

    const seenPmIds = new Set<string>()

    for (const taskFile of fs.readdirSync(tasksDir)) {
      if (!taskFile.endsWith('.md')) continue
      const taskRaw = fs.readFileSync(path.join(tasksDir, taskFile), 'utf-8')
      const { data: t } = matter(taskRaw)
      if (!t['pm-task']) continue

      seenPmIds.add(t.id)
      const taskData = {
        pmId: t.id,
        pmProject: pmProjectDbIdByPmId[projectId],
        title: t.title || '',
        description: t.description || '',
        status: t.status || 'todo',
        priority: t.priority || 'medium',
        due: t.due || '',
        assignees: Array.isArray(t.assignees) ? t.assignees : [],
        tags: Array.isArray(t.tags) ? t.tags : [],
      }

      if (existingByPmId[t.id]) {
        await payload.update({ collection: 'pm-tasks', id: existingByPmId[t.id].id, data: taskData })
      } else {
        await payload.create({ collection: 'pm-tasks', data: taskData })
      }
    }

    for (const [pmId, doc] of Object.entries(existingByPmId)) {
      if (!seenPmIds.has(pmId)) {
        await payload.delete({ collection: 'pm-tasks', id: (doc as any).id })
      }
    }

    console.log(`Synced ${seenPmIds.size} PM tasks for ${data.title}`)
  }

  console.log('PM plugin sync complete.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
