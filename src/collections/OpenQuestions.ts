import type { CollectionConfig } from 'payload'

export const OpenQuestions: CollectionConfig = {
  slug: 'open-questions',
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'project', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'question', type: 'textarea', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    { name: 'raisedBy', type: 'text' },
    { name: 'likelySource', type: 'text' },
    { name: 'status', type: 'text', defaultValue: 'Open' },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
