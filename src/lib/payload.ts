import config from '@/payload.config'
import { getPayload } from 'payload'

let cached: ReturnType<typeof getPayload> | null = null

export function getPayloadClient() {
  if (!cached) {
    cached = getPayload({ config })
  }
  return cached
}
