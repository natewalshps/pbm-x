import type { CollectionConfig } from 'payload'

export const Risks: CollectionConfig = {
  slug: 'risks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'project', 'status'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'textarea', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'flagged',
      options: [
        { label: 'Flagged', value: 'flagged' },
        { label: 'Mitigated', value: 'mitigated' },
        { label: 'Closed', value: 'closed' },
      ],
    },
    { name: 'sourceReportPeriod', type: 'text', admin: { description: 'Status report period this risk was last mentioned in' } },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
