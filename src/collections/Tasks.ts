import type { CollectionConfig } from 'payload'

export const Tasks: CollectionConfig = {
  slug: 'tasks',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'project', 'priority', 'status', 'owner', 'due'],
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'project', type: 'relationship', relationTo: 'projects', required: true, index: true },
    {
      name: 'itemType',
      type: 'select',
      defaultValue: 'task',
      options: [
        { label: 'Task', value: 'task' },
        { label: 'Request', value: 'request' },
      ],
    },
    {
      name: 'priority',
      type: 'select',
      options: [
        { label: 'P1', value: 'P1' },
        { label: 'P2', value: 'P2' },
        { label: 'P3', value: 'P3' },
      ],
    },
    { name: 'status', type: 'text' },
    { name: 'owner', type: 'text' },
    { name: 'due', type: 'text', admin: { description: 'Kept as free text — vault dates are often partial ("2026-07") or "—"' } },
    { name: 'needsNathan', type: 'checkbox', defaultValue: false },
    { name: 'sourcePath', type: 'text', admin: { readOnly: true } },
    {
      name: 'captured',
      type: 'text',
      admin: { description: 'Date the task was captured from a meeting, or entered manually in Obsidian' },
    },
    {
      name: 'sourceLabel',
      type: 'text',
      admin: { description: 'Meeting name the task was captured from, or "Manual entry"' },
    },
    {
      name: 'sourceUri',
      type: 'text',
      admin: { description: 'obsidian:// link to the originating meeting note, if any' },
    },
  ],
}
