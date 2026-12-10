import type { CollectionConfig } from 'payload'

export const Resources: CollectionConfig = {
  slug: 'resources',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'project'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'scope',
      type: 'select',
      required: true,
      defaultValue: 'project',
      options: [
        { label: 'Project-specific', value: 'project' },
        { label: 'Cross-project documentation hub', value: 'global' },
      ],
    },
    { name: 'project', type: 'relationship', relationTo: 'projects', admin: { condition: (data) => data?.scope === 'project' } },
    {
      name: 'category',
      type: 'select',
      options: [
        // project-scoped categories
        { label: 'Research — Personas', value: 'personas' },
        { label: 'Research — Assumptions', value: 'assumptions' },
        { label: 'Research — Feature Concepts', value: 'feature-concepts' },
        { label: 'Research — Historical Context', value: 'historical-context' },
        { label: 'Research — Market & Trend', value: 'market-trend' },
        { label: 'Research — Competitive', value: 'competitive' },
        { label: 'Requirements', value: 'requirements' },
        { label: 'Metrics', value: 'metrics' },
        { label: 'Launch Readiness', value: 'launch-readiness' },
        { label: 'General Resource', value: 'general' },
        // global documentation-hub categories
        { label: 'AIDLC', value: 'aidlc' },
        { label: 'SDLC', value: 'sdlc' },
        { label: 'Claude Skills', value: 'claude-skills' },
        { label: 'M365 Copilot Skills', value: 'm365-copilot-skills' },
        { label: 'M365 Copilot Agents', value: 'm365-copilot-agents' },
        { label: 'GitHub Copilot', value: 'github-copilot' },
        { label: 'Figma Skills', value: 'figma-skills' },
        { label: 'Figma Plugins', value: 'figma-plugins' },
        { label: 'Optum Design System', value: 'optum-design-system' },
      ],
    },
    { name: 'description', type: 'textarea' },
    { name: 'path', type: 'text', admin: { description: 'Local filesystem path (vault/Documents) if applicable' } },
    { name: 'url', type: 'text', admin: { description: 'External link (SharePoint, Figma, etc.) if applicable' } },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
