import type { CollectionConfig } from 'payload'

export const StakeholderRouting: CollectionConfig = {
  slug: 'stakeholder-routing',
  admin: {
    useAsTitle: 'report',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'report', type: 'text', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects' },
    { name: 'recipients', type: 'textarea' },
  ],
}
