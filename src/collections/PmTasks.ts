import type { CollectionConfig } from 'payload'

export const PmTasks: CollectionConfig = {
  slug: 'pm-tasks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'pmProject', 'status', 'priority'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'pmId', type: 'text', required: true, unique: true, admin: { readOnly: true } },
    { name: 'pmProject', type: 'relationship', relationTo: 'pm-projects', required: true, index: true },
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'todo',
      options: [
        { label: 'To Do', value: 'todo' },
        { label: 'In Progress', value: 'in-progress' },
        { label: 'In Review', value: 'review' },
        { label: 'Done', value: 'done' },
        { label: 'Blocked', value: 'blocked' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    {
      name: 'priority',
      type: 'select',
      required: true,
      defaultValue: 'medium',
      options: [
        { label: 'Critical', value: 'critical' },
        { label: 'High', value: 'high' },
        { label: 'Medium', value: 'medium' },
        { label: 'Low', value: 'low' },
      ],
    },
    { name: 'due', type: 'text' },
    { name: 'assignees', type: 'text', hasMany: true },
    { name: 'tags', type: 'text', hasMany: true },
  ],
}
