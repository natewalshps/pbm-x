import type { CollectionConfig } from 'payload'

export const PmProjects: CollectionConfig = {
  slug: 'pm-projects',
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'pmId', type: 'text', required: true, unique: true, admin: { readOnly: true } },
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'color', type: 'text' },
    { name: 'icon', type: 'text' },
    { name: 'project', type: 'relationship', relationTo: 'projects', admin: { description: 'Matching dashboard project, if names align' } },
  ],
}
