import { NextRequest, NextResponse } from 'next/server'
import { getRedis } from '@/lib/redis'
import { getTypeByCode } from '@/data/types'
import { FETISH_TAG_CATEGORIES } from '@/data/fetishTags'
import { checkRateLimit } from '@/lib/rateLimiter'
import { allQuestions } from '@/data/questions'

const VALID_Q_IDS = new Set(allQuestions.map(q => q.id))
const VALID_VALUES = new Set([2, 1, 0, -1, -2])

const ALLOWED_TAGS = new Set(FETISH_TAG_CATEGORIES.flatMap((c) => c.tags))
const VALID_AGE_GROUPS = new Set(['18-19', '20s', '30s', '40s', '50s', '60s+'])
const VALID_GENDERS = new Set(['female', 'male', 'other'])
const MAX_RESULTS = 10_000

interface ResultEntry {
  id: string
  typeCode: string
  subTypeCodes: string[]
  isSwitcher: boolean
  tags: string[]
  rarity: number
  axisScores: string
  ageGroup: string | null
  gender: string | null
  savedAt: string
}

export async function POST(req: NextRequest) {
  const xRealIp = req.headers.get('x-real-ip')
  const xForwardedFor = req.headers.get('x-forwarded-for')
  const ip = xRealIp ?? xForwardedFor?.split(',').at(-1)?.trim() ?? 'unknown'
  const { allowed, resetAt } = checkRateLimit(ip, 'save-result')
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

  const { typeCode, subTypeCodes, isSwitcher, tags, rarity, axisScores, answers, ageGroup, gender } = body as Record<string, unknown>

  if (typeof typeCode !== 'string' || !getTypeByCode(typeCode)) {
    return NextResponse.json({ error: 'Invalid typeCode' }, { status: 400 })
  }
  const validSubTypeCodes = Array.isArray(subTypeCodes)
    ? subTypeCodes.filter((c): c is string => typeof c === 'string' && !!getTypeByCode(c))
    : []
  const validTags = Array.isArray(tags)
    ? tags.filter((t): t is string => typeof t === 'string' && ALLOWED_TAGS.has(t))
    : []
  const rarityNum = typeof rarity === 'number' ? Math.min(100, Math.max(1, Math.round(rarity))) : 0
  const axisStr = typeof axisScores === 'string' ? axisScores.slice(0, 100) : ''
  const validAgeGroup = typeof ageGroup === 'string' && VALID_AGE_GROUPS.has(ageGroup) ? ageGroup : null
  const validGender = typeof gender === 'string' && VALID_GENDERS.has(gender) ? gender : null

  try {
    const countStr = await getRedis().get('results:count')
    const count = parseInt(countStr ?? '0', 10)
    if (count >= MAX_RESULTS) {
      return NextResponse.json({ error: 'Storage limit reached' }, { status: 503 })
    }

    const today = new Date().toISOString().slice(0, 10)
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    const isSwitcherBool = isSwitcher === true || isSwitcher === '1'
    const entry: ResultEntry = {
      id, typeCode, subTypeCodes: validSubTypeCodes,
      isSwitcher: isSwitcherBool,
      tags: validTags, rarity: rarityNum, axisScores: axisStr,
      ageGroup: validAgeGroup, gender: validGender,
      savedAt: new Date().toISOString(),
    }

    const pipeline = getRedis().pipeline()
    pipeline.lpush('results', JSON.stringify(entry))
    pipeline.ltrim('results', 0, MAX_RESULTS - 1)
    pipeline.incr('results:count')
    pipeline.hincrby('results:types', typeCode, 1)
    pipeline.hincrby('results:days', today, 1)
    for (const tag of validTags) {
      pipeline.hincrby('results:tags', tag, 1)
    }
    if (isSwitcherBool) {
      pipeline.incr('results:switcher:count')
    }
    if (validAgeGroup) {
      pipeline.hincrby('results:age', validAgeGroup, 1)
      pipeline.hincrby(`results:age:${validAgeGroup}:types`, typeCode, 1)
    }
    if (validGender) {
      pipeline.hincrby('results:gender', validGender, 1)
    }
    if (validAgeGroup && validGender) {
      pipeline.hincrby(`results:age:${validAgeGroup}:gender:${validGender}:types`, typeCode, 1)
      pipeline.hincrby(`results:age:${validAgeGroup}:gender:${validGender}:count`, 'n', 1)
    }
    if (typeof answers === 'object' && answers !== null) {
      for (const [qId, val] of Object.entries(answers as Record<string, unknown>)) {
        if (VALID_Q_IDS.has(qId) && VALID_VALUES.has(val as number)) {
          pipeline.hincrby(`answers:${qId}`, String(val), 1)
          if (validAgeGroup) {
            pipeline.hincrby(`answers:age:${validAgeGroup}:${qId}`, String(val), 1)
          }
        }
      }
    }
    await pipeline.exec()

    return NextResponse.json({ id })
  } catch (err) {
    console.error('[save-result] Redis error:', err)
    return NextResponse.json({ error: '保存に失敗しました' }, { status: 500 })
  }
}
