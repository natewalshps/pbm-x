import type { CollectionConfig } from 'payload'

export const Files: CollectionConfig = {
  slug: 'files',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'project'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      options: [
        { label: 'AI Skill', value: 'ai-skill' },
        { label: 'Plugin', value: 'plugin' },
        { label: 'Deliverable', value: 'deliverable' },
        { label: 'Slide Deck', value: 'slide-deck' },
        { label: 'Document', value: 'document' },
        { label: 'Link', value: 'link' },
      ],
    },
    { name: 'project', type: 'relationship', relationTo: 'projects' },
    { name: 'description', type: 'textarea' },
    { name: 'url', type: 'text' },
    { name: 'path', type: 'text' },
  ],
}
