import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type TableRow = Record<string, string>

/** Extract the body text under a markdown heading (## or ###) up to the next heading of equal-or-higher level. */
export function extractSection(body: string, headingText: string): string | null {
  const lines = body.split('\n')
  const startIdx = lines.findIndex((l) => l.trim().toLowerCase().startsWith('#') && l.toLowerCase().includes(headingText.toLowerCase()))
  if (startIdx === -1) return null
  const startLevel = (lines[startIdx].match(/^#+/) || ['#'])[0].length
  let endIdx = lines.length
  for (let i = startIdx + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(#+)\s/)
    if (m && m[1].length <= startLevel) {
      endIdx = i
      break
    }
  }
  return lines.slice(startIdx + 1, endIdx).join('\n')
}

/** Split one markdown table row line into trimmed cells. */
export function splitTableRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim())
}

/** Find the first markdown table (a block of lines starting with `|`) in a chunk of text and parse it into rows. */
export function parseFirstMarkdownTable(section: string): TableRow[] {
  const lines = section.split('\n')
  const tableLines: string[] = []
  let inTable = false
  for (const line of lines) {
    const isTableLine = line.trim().startsWith('|')
    if (isTableLine) {
      inTable = true
      tableLines.push(line)
    } else if (inTable) {
      break
    }
  }
  if (tableLines.length < 2) return []

  const headers = splitTableRow(tableLines[0]).map((h) => h.toLowerCase())
  const rows: TableRow[] = []
  for (const line of tableLines.slice(2)) {
    const cells = splitTableRow(line)
    if (cells.every((c) => c === '' || /^-+$/.test(c))) continue
    const row: TableRow = {}
    headers.forEach((h, i) => {
      row[h] = (cells[i] || '').trim()
    })
    rows.push(row)
  }
  return rows
}

export function stripWikiLinks(text: string): string {
  return text
    .replace(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/g, (_m, p1, alias) => (alias ? alias.slice(1) : p1))
    .replace(/`#needs-nathan`/g, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .trim()
}

/** Return the note path targeted by the first wikilink in `text` (e.g. "[[Meetings/Standup]]" -> "Meetings/Standup"), or null. */
export function extractWikiLinkTarget(text: string): string | null {
  const match = text.match(/\[\[([^\]|]+)(\|[^\]]+)?\]\]/)
  return match ? match[1].trim() : null
}

/** Build an obsidian:// URI that opens a vault-relative note path. */
export function obsidianUri(relativePath: string): string {
  const withoutExt = relativePath.replace(/\.md$/, '')
  const vaultName = process.env.VAULT_NAME || path.basename(process.env.VAULT_PATH || '')
  return `obsidian://open?vault=${encodeURIComponent(vaultName)}&file=${encodeURIComponent(withoutExt)}`
}

export function readMarkdown(path: string): { data: Record<string, any>; content: string } | null {
  if (!fs.existsSync(path)) return null
  const raw = fs.readFileSync(path, 'utf-8')
  const parsed = matter(raw)
  return { data: parsed.data, content: parsed.content }
}

export function extractBullets(section: string | null): string[] {
  if (!section) return []
  return section
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((l) => stripWikiLinks(l.replace(/^- /, '')))
    .filter(Boolean)
}

export function extractSnapshotField(body: string, label: string): string {
  const re = new RegExp(`\\*\\*${label}:\\*\\*[ \\t]*(.*)`, 'i')
  const match = body.match(re)
  return match ? stripWikiLinks(match[1].trim()) : ''
}

export function extractBlockquote(body: string): string {
  const line = body.split('\n').find((l) => l.trim().startsWith('>') && !l.includes('correction'))
  return line ? stripWikiLinks(line.replace(/^>\s*/, '')) : ''
}
