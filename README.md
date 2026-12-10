# OptumRx Experience Dashboard

Program hub for the four OptumRx workstreams (Benefit Central, Optum Assistant, NextGen UI,
Operations Portal): status, roadmap, tasks, decisions, risks, open questions, resources,
files/skills, documentation, and client/stakeholder comms — all rendered from the Obsidian
vault that is the project's single source of truth.

## Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript** + **Tailwind CSS v4**
- **Payload CMS 3** (SQLite locally via `@payloadcms/db-sqlite`; swap to Postgres for
  production — see `src/payload.config.ts`) for the data layer + admin UI + future
  role-based access control (viewer-only accounts for the team)
- A local sync script (`scripts/sync-vault.ts`) parses the Obsidian vault's markdown
  (frontmatter, tables, bullet sections) and pushes it into Payload via the Local API —
  the vault stays authoritative; this app is a read-mostly projection of it.

## Local development

This machine's default `node` (via Homebrew) is currently broken (see "Known issues"
below) and Payload 3.91 + the bundled `undici` version has a separate incompatibility with
very recent Node releases. Everything here is pinned to run against **Node 22**
(`brew install node@22`, already done) via the isolated binary at
`/Users/nathan_walsh@optum.com/homebrew/opt/node@22/bin`.

```bash
export PATH="/Users/nathan_walsh@optum.com/homebrew/opt/node@22/bin:$PATH"
npm install
npm run dev          # http://localhost:3000, admin UI at /admin
npm run sync:vault   # re-reads the Obsidian vault and updates every collection
npm run sync:pm      # re-reads the Project Manager Obsidian plugin's notes (Projects/*.md,
                     # Projects/<name>_tasks/*.md) into the pm-projects/pm-tasks collections
```

See [ENV_SETUP.md](./ENV_SETUP.md) for the `.env` file this needs (already created locally;
not committed).

### Keeping data fresh ("real-time monitoring")

Run `npm run sync:vault` on a schedule (a `launchd` job every 5–15 minutes is the
recommended setup — ask for this to be wired up) so edits to the vault show up without
manual action. The dashboard's own pages revalidate every 30 seconds
(`export const revalidate = 30` in each page), so once the sync script runs, the UI picks
it up within half a minute.

## Hosting: localhost only (for now)

This runs entirely on this Mac — no Vercel/cloud deployment. Optum's network blocks the
OAuth device-login flows both `gh` and `vercel login` need (and `gh` additionally can't
verify GitHub's TLS cert at all here), so hosted deployment isn't practical on this
network. The code is pushed to the private `optum-rx-pbm/optum-experience-dashboard`
GitHub repo as a backup/version history, but nothing is deployed from it.

Keep `npm run dev` running (see above) whenever you want to use the dashboard. If a
network without those restrictions becomes available later, re-adding Vercel is just:
connect the GitHub repo in the Vercel dashboard, swap `@payloadcms/db-sqlite` for
`@payloadcms/db-postgres` pointed at a hosted Postgres (SQLite's local file won't survive
Vercel's serverless filesystem), and keep running `npm run sync:vault` from this machine
against that hosted database. Team view-only access would also need the `Users`
collection's `owner`/`viewer` role field wired into real per-collection `read` access
(currently open to everyone, which is fine for single-user localhost use but not for
sharing a link).

## Editing from the dashboard

The **Projects** nav dropdown links to each of the four project pages. On a project page,
task status is editable inline (click the status cell, edit, click/tab away to save) —
this writes to **both** Payload and the actual row in the vault's `Tasks & Requests MOC.md`
table (matched by task title), so the vault stays authoritative even for edits made here.
If the vault row can't be found (e.g. the task's title changed in the vault since the last
sync), the edit still saves to the dashboard and shows "vault row not found" so you know to
reconcile it manually. The underlying write helper is `src/lib/vault-write.ts`; the API
route is `src/app/api/tasks/[id]/status/route.ts`.

The "Timeline & milestones" section on each project page can toggle between a grouped list
view and a horizontal timeline view (`src/components/MilestoneView.tsx`) — both show the
same Now/Next/Later data, just laid out differently.

## Project Manager plugin integration (Kanban board)

The vault's **Project Manager** Obsidian plugin (`.obsidian/plugins/project-manager`,
by Stepan Kropachev) stores one note per project under `Projects/*.md` and one note per
task under `Projects/<project>_tasks/*.md`, each tagged `pm-project: true` / `pm-task: true`
in frontmatter. `scripts/sync-pm-plugin.ts` (`npm run sync:pm`) reads those notes into two
new Payload collections, `pm-projects` and `pm-tasks`, matched to the existing `projects`
collection by name.

The "Tasks & requests" section on each project page has a **Table / Kanban** toggle
(`src/components/TasksSection.tsx`); Kanban mode (`src/components/KanbanBoard.tsx`) groups
`pm-tasks` into the plugin's six fixed columns (To Do / In Progress / In Review / Done /
Blocked / Cancelled). This is a one-way, read-only mirror of the plugin's data for now —
editing a task's status in the Kanban view does **not** write back to the `pm-task` note
(unlike the Table view's vault-task editing); run `npm run sync:pm` again after editing
tasks in Obsidian to refresh it.

As of 2026-11-11 the plugin's tasks were bulk-populated from every vault task currently
"open" or "in progress" across all four projects (130 total) via the one-time script at
`scripts/one-time/migrate-tasks-to-pm-plugin-2026-11-11.py` (status mapping: plain "open" →
To Do, "in progress" → In Progress, "open — check if past due" or explicit "blocked" →
Blocked; priority: P1 → Critical, P2 → High, P3 → Medium). **Do not re-run that script** —
it wholesale-replaces every task file and the project notes' `taskIds` arrays, which would
wipe out anything you've since added or changed in the plugin itself.

## Data model

See `src/collections/*.ts` for the full schema. Collections map directly to vault concepts:
`projects` (the 4 workstreams), `milestones` (Roadmap Now/Next/Later), `tasks` (Tasks &
Requests), `decisions` (Decision Log), `open-questions`, `risks` (parsed from each status
report's Risks & Blockers section), `status-reports`, `resources` (project research +
global documentation hub: AIDLC/SDLC/Claude Skills/M365 Copilot/GitHub Copilot/Figma/Optum
Design System), `files` (AI skills/plugins/deliverables), `stakeholder-routing`.

Two vault realities worth knowing:
- **Open Questions** doesn't exist yet as a file for Benefit Central (it does for the other
  three workstreams) — BC's open-questions page will stay empty until that file is added.
- **Risks** has no dedicated vault file; it's derived from each project's most recent
  status report's "Risks & blockers" bullets, so it's only as fresh as the last status
  report synced.

## Known issues

- **Operations Portal's vault folder is named "Ops Portal", not "Operations Portal".**
  Display name (`projects.name`, Stakeholder Routing matching) stays "Operations Portal" to
  match the vault's frontmatter/prose; `WORKSTREAMS[].vaultFolder` in `src/lib/workstreams.ts`
  holds the actual folder/filename prefix ("Ops Portal") used for file paths. If the vault
  renames another workstream's folder independently of its display name, add the same
  `vaultFolder` override there.
- **Benefit Central's Roadmap, Tasks & Requests, Status Reports, and Resources files went
  missing** during the vault's move to OneDrive (2026-11-01) — only Project MOC, Decisions,
  Meeting notes, and Competitors survived. They were reconstructed from the dashboard's last
  successful sync and re-created in the vault (see git history around 2026-11-01/02 for
  exactly what was rebuilt) — deep Research content (personas, assumptions, feature concepts)
  could **not** be recovered since the dashboard never stored note bodies, only filenames.
  Check OneDrive version history if that's still needed.
- **System `node` is broken.** Installing Node 22 via Homebrew upgraded a shared library
  (`simdjson`, and partially `ada-url`) that the previously-installed default `node`
  (26.3.0) was linked against. Running plain `node`/`npm` outside this project will fail
  with a `Library not loaded` error until it's reinstalled
  (`brew reinstall node`) from a network that can reach `nodejs.org` and
  `registry.npmjs.org` directly (Optum's network currently blocks both — only the
  Artifactory npm proxy works). This project is unaffected since it always runs against
  the isolated Node 22 binary.
