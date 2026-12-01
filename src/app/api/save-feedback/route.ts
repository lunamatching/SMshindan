import { NextRequest, NextResponse } from 'next/server'
import { getRedis } from '@/lib/redis'
import { getTypeByCode } from '@/data/types'
import { checkRateLimit } from '@/lib/rateLimiter'

// コメントありは 50,000件まで、コメントなしは 5,000件まで保存
// → コメント付きフィードバックを優先的に確保する
const LIMIT_WITH_COMMENT = 50_000
const LIMIT_NO_COMMENT = 5_000
const LIST_MAX = 1_000 // 管理画面用リスト（コメントあり最新1,000件）

const VALID_AGE_GROUPS = new Set(['18-19', '20s', '30s', '40s', '50s', '60s+'])
const VALID_GENDERS    = new Set(['female', 'male', 'other'])

interface FeedbackEntry {
  typeCode: string
  rating: number
  comment: string
  ageGroup: string | null
  gender: string | null
  axisScores: string
  savedAt: string
}

export async function POST(req: NextRequest) {
  const xRealIp = req.headers.get('x-real-ip')
  const xForwardedFor = req.headers.get('x-forwarded-for')
  const ip = xRealIp ?? xForwardedFor?.split(',').at(-1)?.trim() ?? 'unknown'
  const { allowed, resetAt } = checkRateLimit(ip, 'save-feedback')
  if (!allowed) {
    return NextResponse.json(
      { error: 'リクエスト上限に達しました' },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((resetAt - Date.now()) / 1000)) } }
    )
  }

  let body: unknown
  try { body = await req.json() } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { typeCode, rating, comment, ageGroup, gender, axisScores } = body as Record<string, unknown>
  const validAgeGroup = typeof ageGroup === 'string' && VALID_AGE_GROUPS.has(ageGroup) ? ageGroup : null
  const validGender   = typeof gender   === 'string' && VALID_GENDERS.has(gender)      ? gender   : null

  if (typeof typeCode !== 'string' || !getTypeByCode(typeCode)) {
    return NextResponse.json({ error: 'Invalid typeCode' }, { status: 400 })
  }
  const ratingNum = typeof rating === 'number' ? rating : parseInt(String(rating), 10)
  if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return NextResponse.json({ error: 'Invalid rating (1-5)' }, { status: 400 })
  }
  const commentStr = typeof comment === 'string' ? comment.trim().slice(0, 200) : ''
  const hasComment = commentStr.length > 0

  try {
    const [totalStr, noCommentStr] = await Promise.all([
      getRedis().get('feedbacks:count'),
      getRedis().get('feedbacks:no-comment:count'),
    ])
    const totalCount = parseInt(totalStr ?? '0', 10)
    const noCommentCount = parseInt(noCommentStr ?? '0', 10)

    if (hasComment && totalCount >= LIMIT_WITH_COMMENT) {
      return NextResponse.json({ error: 'Storage limit reached' }, { status: 503 })
    }
    if (!hasComment && noCommentCount >= LIMIT_NO_COMMENT) {
      // コメントなし枠が上限 → ユーザーには成功と見せてスキップ
      return NextResponse.json({ ok: true })
    }

    const axisStr = typeof axisScores === 'string' ? axisScores.slice(0, 100) : ''
    const entry: FeedbackEntry = {
      typeCode, rating: ratingNum, comment: commentStr,
      ageGroup: validAgeGroup, gender: validGender,
      axisScores: axisStr,
      savedAt: new Date().toISOString(),
    }

    const pipeline = getRedis().pipeline()
    pipeline.incr('feedbacks:count')
    pipeline.hincrby('feedbacks:ratings', String(ratingNum), 1)
    pipeline.hincrby(`feedbacks:type:${typeCode}:ratings`, String(ratingNum), 1)
    if (validAgeGroup) {
      pipeline.hincrby(`feedbacks:age:${validAgeGroup}:ratings`, String(ratingNum), 1)
    }

    if (hasComment) {
      pipeline.lpush('feedbacks:with-comment', JSON.stringify(entry))
      pipeline.ltrim('feedbacks:with-comment', 0, LIST_MAX - 1)
      pipeline.incr('feedbacks:with-comment:count')
    } else {
      pipeline.incr('feedbacks:no-comment:count')
    }

    if (ratingNum <= 2) {
      pipeline.lpush('feedbacks:low-rating', JSON.stringify(entry))
      pipeline.ltrim('feedbacks:low-rating', 0, 999)
    }

    await pipeline.exec()
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[save-feedback] Redis error:', err)
    return NextResponse.json({ error: '保存に失敗しました' }, { status: 500 })
  }
}
