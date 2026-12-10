export const WORKSTREAMS = [
  { slug: 'benefit-central', name: 'Benefit Central', vaultFolder: 'Benefit Central', short: 'BC', color: '#2563eb' },
  { slug: 'optum-assistant', name: 'Optum Assistant', vaultFolder: 'Optum Assistant', short: 'OA', color: '#7c3aed' },
  { slug: 'nextgen-ui', name: 'NextGen UI', vaultFolder: 'NextGen UI', short: 'NG', color: '#059669' },
  // Display name stays "Operations Portal" (matches vault frontmatter + Stakeholder Routing text),
  // but the vault's folder/filename prefix is the shorter "Ops Portal".
  { slug: 'ops-portal', name: 'Operations Portal', vaultFolder: 'Ops Portal', short: 'OPS', color: '#d97706' },
  { slug: 'publicis-sapient', name: 'Publicis Sapient', vaultFolder: 'Publicis Sapient', short: 'PS', color: '#e11d48' },
  { slug: 'personal', name: 'Personal', vaultFolder: 'Personal', short: 'PER', color: '#64748b' },
] as const

export type WorkstreamSlug = (typeof WORKSTREAMS)[number]['slug']

export function workstreamBySlug(slug: string) {
  return WORKSTREAMS.find((w) => w.slug === slug)
}

export function workstreamByName(name: string) {
  return WORKSTREAMS.find((w) => w.name.toLowerCase() === name.toLowerCase())
}
