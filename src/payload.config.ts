import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'

import { Users } from './collections/Users'
import { Projects } from './collections/Projects'
import { Milestones } from './collections/Milestones'
import { Tasks } from './collections/Tasks'
import { Decisions } from './collections/Decisions'
import { OpenQuestions } from './collections/OpenQuestions'
import { Risks } from './collections/Risks'
import { StatusReports } from './collections/StatusReports'
import { Resources } from './collections/Resources'
import { Files } from './collections/Files'
import { StakeholderRouting } from './collections/StakeholderRouting'
import { PmProjects } from './collections/PmProjects'
import { PmTasks } from './collections/PmTasks'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: ' — OptumRx Experience Dashboard',
    },
  },
  collections: [
    Users,
    Projects,
    Milestones,
    Tasks,
    Decisions,
    OpenQuestions,
    Risks,
    StatusReports,
    Resources,
    Files,
    StakeholderRouting,
    PmProjects,
    PmTasks,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./payload.db',
    },
  }),
})
