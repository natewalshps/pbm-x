import type { CollectionConfig } from 'payload'

export const Milestones: CollectionConfig = {
  slug: 'milestones',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'project', 'horizon', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    {
      name: 'horizon',
      type: 'select',
      required: true,
      options: [
        { label: 'Now', value: 'now' },
        { label: 'Next', value: 'next' },
        { label: 'Later / opportunity', value: 'later' },
      ],
    },
    { name: 'status', type: 'text' },
    { name: 'rationale', type: 'textarea' },
    { name: 'dueDate', type: 'date' },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
