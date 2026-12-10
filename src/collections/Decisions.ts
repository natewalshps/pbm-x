import type { CollectionConfig } from 'payload'

export const Decisions: CollectionConfig = {
  slug: 'decisions',
  admin: {
    useAsTitle: 'decision',
    defaultColumns: ['decision', 'project', 'date', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'decision', type: 'textarea', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    { name: 'date', type: 'text' },
    { name: 'owner', type: 'text' },
    { name: 'status', type: 'text' },
    { name: 'affectedWork', type: 'text' },
    { name: 'needsNathan', type: 'checkbox', defaultValue: false },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
