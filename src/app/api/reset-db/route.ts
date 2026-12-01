import { NextRequest, NextResponse } from 'next/server'
import { getRedis } from '@/lib/redis'

export async function POST(req: NextRequest) {
  const secret = process.env.ADMIN_SECRET?.trim()
  const { token } = await req.json().catch(() => ({}))
  if (!secret || token !== secret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const redis = getRedis()
  await redis.flushdb()
  return NextResponse.json({ ok: true })
}
