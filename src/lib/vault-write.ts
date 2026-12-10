import fs from 'fs'
import { splitTableRow, stripWikiLinks } from './vault-parse'

/**
 * Updates the Status cell of a task's row in its "## Open items" table in the vault,
 * matching by the task's title (normalized the same way the sync script stores it).
 * Returns false (without throwing) if the file, section, table, or matching row can't
 * be found — the vault may have been edited since the last sync.
 */
export function updateTaskStatusInFile(filePath: string, taskTitle: string, newStatus: string): boolean {
  if (!fs.existsSync(filePath)) return false
  const lines = fs.readFileSync(filePath, 'utf-8').split('\n')

  const headingIdx = lines.findIndex(
    (l) => l.trim().toLowerCase().startsWith('#') && l.toLowerCase().includes('open items'),
  )
  if (headingIdx === -1) return false

  let headerIdx = -1
  for (let i = headingIdx + 1; i < lines.length; i++) {
    const trimmed = lines[i].trim()
    if (trimmed.startsWith('|')) {
      headerIdx = i
      break
    }
    if (/^#+\s/.test(trimmed)) return false // left the section without finding a table
  }
  if (headerIdx === -1) return false

  const headers = splitTableRow(lines[headerIdx]).map((h) => h.toLowerCase())
  const statusIdx = headers.indexOf('status')
  const itemIdx = headers.indexOf('item')
  if (statusIdx === -1 || itemIdx === -1) return false

  for (let i = headerIdx + 2; i < lines.length; i++) {
    if (!lines[i].trim().startsWith('|')) break // table ended
    const cells = splitTableRow(lines[i])
    if (stripWikiLinks(cells[itemIdx] || '') !== taskTitle) continue

    cells[statusIdx] = newStatus
    lines[i] = '| ' + cells.join(' | ') + ' |'
    fs.writeFileSync(filePath, lines.join('\n'))
    return true
  }
  return false
}
