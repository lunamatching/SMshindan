import { NextRequest, NextResponse } from 'next/server'
import { getRedis } from '@/lib/redis'
import { getTypeByCode } from '@/data/types'
import { checkRateLimit } from '@/lib/rateLimiter'

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/
const MAX_EMAILS = 10_000

interface EmailEntry {
  email: string
  typeCode: string
  subTypeCode?: string
  savedAt: string
}

export async function POST(req: NextRequest) {
  const xRealIp = req.headers.get('x-real-ip')
  const xForwardedFor = req.headers.get('x-forwarded-for')
  const ip = xRealIp ?? xForwardedFor?.split(',').at(-1)?.trim() ?? 'unknown'
  const { allowed, resetAt } = checkRateLimit(ip, 'save-email')
  if (!allowed) {
    return NextResponse.json(
      { error: 'リクエスト上限に達しました。しばらく後にお試しください。' },
      {
        status: 429,
        headers: {
          'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)),
          'X-RateLimit-Remaining': '0',
        },
      }
    )
  }

  let body: unknown
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { email, typeCode, subTypeCode } = body as Record<string, unknown>

  if (typeof email !== 'string' || !EMAIL_REGEX.test(email) || email.length > 255) {
    return NextResponse.json({ error: '有効なメールアドレスを入力してください' }, { status: 400 })
  }
  if (typeof typeCode !== 'string' || !getTypeByCode(typeCode)) {
    return NextResponse.json({ error: 'Invalid typeCode' }, { status: 400 })
  }
  const validSubTypeCode =
    typeof subTypeCode === 'string' && subTypeCode
      ? getTypeByCode(subTypeCode) ? subTypeCode : null
      : undefined
  if (typeof subTypeCode === 'string' && subTypeCode && validSubTypeCode === null) {
    return NextResponse.json({ error: 'Invalid subTypeCode' }, { status: 400 })
  }

  try {
    const countStr = await getRedis().get('emails:count')
    const count = parseInt(countStr ?? '0', 10)
    if (count >= MAX_EMAILS) {
      return NextResponse.json(
        { error: '現在登録を受け付けられません。しばらく後にお試しください。' },
        { status: 503 }
      )
    }

    // 重複チェック（hsetnx: 新規=1, 重複=0）
    const isNew = await getRedis().hsetnx('emails:dedup', email, typeCode)
    if (!isNew) {
      return NextResponse.json({ message: 'すでに登録済みです' })
    }

    const entry: EmailEntry = {
      email,
      typeCode,
      ...(validSubTypeCode ? { subTypeCode: validSubTypeCode } : {}),
      savedAt: new Date().toISOString(),
    }

    const pipeline = getRedis().pipeline()
    pipeline.lpush('emails', JSON.stringify(entry))
    pipeline.ltrim('emails', 0, MAX_EMAILS - 1)
    pipeline.incr('emails:count')
    await pipeline.exec()

    return NextResponse.json({ message: '登録しました' })
  } catch (err) {
    console.error('[save-email] Redis error:', err)
    return NextResponse.json({ error: '保存に失敗しました。もう一度お試しください。' }, { status: 500 })
  }
}
