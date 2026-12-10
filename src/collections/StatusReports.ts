import type { CollectionConfig } from 'payload'

export const StatusReports: CollectionConfig = {
  slug: 'status-reports',
  admin: {
    useAsTitle: 'period',
    defaultColumns: ['project', 'period', 'rag', 'createdDate'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    { name: 'period', type: 'text', required: true },
    { name: 'createdDate', type: 'date' },
    {
      name: 'rag',
      type: 'select',
      options: [
        { label: 'Green', value: 'green' },
        { label: 'Amber', value: 'amber' },
        { label: 'Red', value: 'red' },
        { label: 'Unknown', value: 'unknown' },
      ],
    },
    { name: 'recipients', type: 'text' },
    { name: 'headline', type: 'textarea' },
    { name: 'progressThisWeek', type: 'textarea' },
    { name: 'decisionsMade', type: 'textarea' },
    { name: 'decisionsNeededText', type: 'textarea' },
    { name: 'completed', type: 'textarea' },
    { name: 'inProgressNext', type: 'textarea' },
    { name: 'risksBlockers', type: 'textarea' },
    { name: 'asks', type: 'textarea' },
    { name: 'rawMarkdown', type: 'textarea', admin: { readOnly: true } },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
  ],
}
