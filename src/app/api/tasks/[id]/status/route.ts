import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { updateTaskStatusInFile } from '@/lib/vault-write'

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { status } = await req.json()

  if (typeof status !== 'string' || !status.trim()) {
    return NextResponse.json({ error: 'status is required' }, { status: 400 })
  }

  const payload = await getPayloadClient()
  let task
  try {
    task = await payload.findByID({ collection: 'tasks', id })
  } catch {
    return NextResponse.json({ error: 'task not found' }, { status: 404 })
  }

  await payload.update({ collection: 'tasks', id, data: { status } })

  const vaultUpdated = task.sourcePath ? updateTaskStatusInFile(task.sourcePath, task.title, status) : false

  return NextResponse.json({ ok: true, vaultUpdated })
}
