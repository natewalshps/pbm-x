import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
  },
  auth: true,
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'role',
      type: 'select',
      defaultValue: 'owner',
      options: [
        { label: 'Owner (full access)', value: 'owner' },
        { label: 'Viewer (read-only)', value: 'viewer' },
      ],
    },
  ],
}
