import type { CollectionConfig } from 'payload'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'ragStatus', 'headline'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true, unique: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { description: 'Matches the workstream slug, e.g. benefit-central' } },
    { name: 'vision', type: 'textarea' },
    {
      name: 'ragStatus',
      type: 'select',
      defaultValue: 'unknown',
      options: [
        { label: 'Green', value: 'green' },
        { label: 'Amber', value: 'amber' },
        { label: 'Red', value: 'red' },
        { label: 'Unknown', value: 'unknown' },
      ],
    },
    { name: 'headline', type: 'textarea' },
    { name: 'decisionsNeeded', type: 'textarea' },
    { name: 'topRisk', type: 'textarea' },
    { name: 'weeklyRecipients', type: 'text' },
    { name: 'vaultPath', type: 'text', admin: { description: 'Source path in the Obsidian vault' } },
    { name: 'lastSyncedAt', type: 'date', admin: { readOnly: true } },
  ],
}
