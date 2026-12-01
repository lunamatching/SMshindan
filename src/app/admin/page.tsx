import { getRedis } from '@/lib/redis'
import { diagnosisTypes } from '@/data/types'
import { allQuestions, retiredQuestions, type AxisQuestion, LIKERT_OPTIONS } from '@/data/questions'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Admin | SM診断', robots: 'noindex' }
export const dynamic = 'force-dynamic'

const AGE_GROUPS = ['18-19', '20s', '30s', '40s', '50s', '60s+']
const AGE_LABELS: Record<string, string> = {
  '18-19': '18〜19歳', '20s': '20代', '30s': '30代',
  '40s': '40代', '50s': '50代', '60s+': '60代以上',
}
const GENDER_LABELS: Record<string, string> = {
  female: '女性', male: '男性', other: 'その他',
}

interface FeedbackEntry {
  typeCode: string
  rating: number
  comment: string
  ageGroup: string | null
  gender: string | null
  axisScores: string
  savedAt: string
}

function parseAxisPct(as: string): string {
  const parts = as.split(',').map(Number)
  if (parts.length !== 8 || parts.some(isNaN)) return as
  const [L, F, M, B, D, N, , P] = parts
  const diffPct = (l: number, r: number, max: number) =>
    Math.round((l - r + max) / (max * 2) * 100)
  const lPct  = diffPct(L, F, 12)
  const mPct  = diffPct(M, B, 16)
  const dPct  = diffPct(D, N, 12)
  const sPct  = P < 6 ? Math.round(100 - (P / 5.5 * 49)) : Math.round(49 - ((P - 6) / 15 * 49))
  const fmt = (label: string, leftPct: number, rightLabel: string) => {
    const rPct = 100 - leftPct
    return leftPct >= 50
      ? `${label}${leftPct}%`
      : `${rightLabel}${rPct}%`
  }
  return [
    fmt('L', lPct, 'F'),
    fmt('M', mPct, 'B'),
    fmt('D', dPct, 'N'),
    fmt('S', sPct, 'P'),
  ].join(' ')
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('ja-JP', {
    timeZone: 'Asia/Tokyo',
    month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  })
}

interface Props {
  searchParams: { token?: string; tab?: string; rating?: string; ageTab?: string; genderTab?: string }
}

export default async function AdminPage({ searchParams }: Props) {
  const secret = process.env.ADMIN_SECRET?.trim()
  if (!secret || searchParams.token?.trim() !== secret) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-luna-muted text-sm">401 Unauthorized</p>
      </div>
    )
  }

  const token = searchParams.token!
  const activeTab = searchParams.tab ?? 'feedback'
  const ratingFilter = searchParams.rating ? parseInt(searchParams.rating) : 0
  const activeAgeTab = AGE_GROUPS.includes(searchParams.ageTab ?? '') ? searchParams.ageTab! : AGE_GROUPS[0]
  const GENDER_TABS = ['all', 'female', 'male', 'other']
  const activeGenderTab = GENDER_TABS.includes(searchParams.genderTab ?? '') ? searchParams.genderTab! : 'all'

  // 基本データ並列取得
  const [
    resultsCountStr,
    feedbacksCountStr,
    withCommentCountStr,
    noCommentCountStr,
    resultsTypesRaw,
    resultsDaysRaw,
    resultsTagsRaw,
    feedbacksRatingsRaw,
    feedbacksRaw,
    lowRatingRaw,
    switcherCountStr,
    answersRaw,
    resultsAgeRaw,
    resultsGenderRaw,
    retiredAnswersRaw,
    typeRatingsRaw,
  ] = await Promise.all([
    getRedis().get('results:count'),
    getRedis().get('feedbacks:count'),
    getRedis().get('feedbacks:with-comment:count'),
    getRedis().get('feedbacks:no-comment:count'),
    getRedis().hgetall('results:types'),
    getRedis().hgetall('results:days'),
    getRedis().hgetall('results:tags'),
    getRedis().hgetall('feedbacks:ratings'),
    getRedis().lrange('feedbacks:with-comment', 0, 499),
    getRedis().lrange('feedbacks:low-rating', 0, 999),
    getRedis().get('results:switcher:count'),
    Promise.all(allQuestions.map(q => getRedis().hgetall(`answers:${q.id}`))),
    getRedis().hgetall('results:age'),
    getRedis().hgetall('results:gender'),
    Promise.all(retiredQuestions.map(q => getRedis().hgetall(`answers:${q.id}`))),
    Promise.all(diagnosisTypes.map(t => getRedis().hgetall(`feedbacks:type:${t.code}:ratings`))),
  ])

  // 年齢別タブのデータ（activeAgeTab に応じて）
  const [ageTypesRaw, ageFeedbackRatingsRaw, ageAnswersRaw,
    ageGenderFemaleTypesRaw, ageGenderMaleTypesRaw, ageGenderOtherTypesRaw,
    ageGenderFemaleCountRaw, ageGenderMaleCountRaw, ageGenderOtherCountRaw,
  ] = await Promise.all([
    getRedis().hgetall(`results:age:${activeAgeTab}:types`),
    getRedis().hgetall(`feedbacks:age:${activeAgeTab}:ratings`),
    Promise.all(allQuestions.map(q => getRedis().hgetall(`answers:age:${activeAgeTab}:${q.id}`))),
    getRedis().hgetall(`results:age:${activeAgeTab}:gender:female:types`),
    getRedis().hgetall(`results:age:${activeAgeTab}:gender:male:types`),
    getRedis().hgetall(`results:age:${activeAgeTab}:gender:other:types`),
    getRedis().hget(`results:age:${activeAgeTab}:gender:female:count`, 'n'),
    getRedis().hget(`results:age:${activeAgeTab}:gender:male:count`, 'n'),
    getRedis().hget(`results:age:${activeAgeTab}:gender:other:count`, 'n'),
  ])

  const totalResults = parseInt(resultsCountStr ?? '0', 10)
  const totalFeedbacks = parseInt(feedbacksCountStr ?? '0', 10)
  const totalWithComment = parseInt(withCommentCountStr ?? '0', 10)
  const totalNoComment = parseInt(noCommentCountStr ?? '0', 10)

  const resultsTypes = (resultsTypesRaw ?? {}) as Record<string, string>
  const resultsDays = (resultsDaysRaw ?? {}) as Record<string, string>
  const resultsTags = (resultsTagsRaw ?? {}) as Record<string, string>
  const feedbacksRatings = (feedbacksRatingsRaw ?? {}) as Record<string, string>
  const resultsAge = (resultsAgeRaw ?? {}) as Record<string, string>
  const resultsGender = (resultsGenderRaw ?? {}) as Record<string, string>
  const ageTypes = (ageTypesRaw ?? {}) as Record<string, string>
  const ageFeedbackRatings = (ageFeedbackRatingsRaw ?? {}) as Record<string, string>

  const feedbacksWithComment: FeedbackEntry[] = feedbacksRaw
    .map((v) => { try { return JSON.parse(v) as FeedbackEntry } catch { return null } })
    .filter((v): v is FeedbackEntry => v !== null)

  const lowRatingEntries: FeedbackEntry[] = lowRatingRaw
    .map((v) => { try { return JSON.parse(v) as FeedbackEntry } catch { return null } })
    .filter((v): v is FeedbackEntry => v !== null)
    .sort((a, b) => b.savedAt.localeCompare(a.savedAt))

  // 平均評価
  let ratingSum = 0, ratingTotal = 0
  for (let r = 1; r <= 5; r++) {
    const c = parseInt(feedbacksRatings[String(r)] ?? '0', 10)
    ratingSum += r * c
    ratingTotal += c
  }
  const avgRating = ratingTotal > 0 ? (ratingSum / ratingTotal).toFixed(2) : '—'
  const ratingDist = [5, 4, 3, 2, 1].map((r) => ({
    r,
    count: parseInt(feedbacksRatings[String(r)] ?? '0', 10),
  }))

  let displayFeedbacks = [...feedbacksWithComment]
  if (ratingFilter > 0) displayFeedbacks = displayFeedbacks.filter((f) => f.rating === ratingFilter)
  displayFeedbacks.sort((a, b) => {
    if (ratingFilter === 0) return b.savedAt.localeCompare(a.savedAt)
    if (a.rating !== b.rating) return b.rating - a.rating
    return b.savedAt.localeCompare(a.savedAt)
  })

  const today = new Date()
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today)
    d.setDate(today.getDate() - (6 - i))
    return d.toISOString().slice(0, 10)
  })
  const dayData = last7.map((day) => ({
    day,
    count: parseInt(resultsDays[day] ?? '0', 10),
  }))

  const typeData = diagnosisTypes
    .map((t, i) => {
      const ratingsRaw = (typeRatingsRaw[i] ?? {}) as Record<string, string>
      let rSum = 0, rCount = 0
      for (let r = 1; r <= 5; r++) {
        const c = parseInt(ratingsRaw[String(r)] ?? '0', 10)
        rSum += r * c
        rCount += c
      }
      const avgRating = rCount > 0 ? (rSum / rCount).toFixed(1) : null
      return { ...t, count: parseInt(resultsTypes[t.code] ?? '0', 10), avgRating, ratingCount: rCount }
    })
    .sort((a, b) => b.count - a.count)

  const switcherCount = parseInt(switcherCountStr ?? '0', 10)

  const questionAnswerData = allQuestions.map((q, i) => {
    const raw = (answersRaw[i] ?? {}) as Record<string, string>
    const dist = LIKERT_OPTIONS.map(opt => ({
      label: opt.label,
      value: opt.value,
      count: parseInt(raw[String(opt.value)] ?? '0', 10),
    }))
    const total = dist.reduce((s, d) => s + d.count, 0)
    return { q, dist, total, retired: false }
  })
  const retiredQuestionAnswerData = retiredQuestions.map((q, i) => {
    const raw = (retiredAnswersRaw[i] ?? {}) as Record<string, string>
    const dist = LIKERT_OPTIONS.map(opt => ({
      label: opt.label,
      value: opt.value,
      count: parseInt(raw[String(opt.value)] ?? '0', 10),
    }))
    const total = dist.reduce((s, d) => s + d.count, 0)
    return { q, dist, total, retired: true }
  })
  const allQuestionAnswerData = [...questionAnswerData, ...retiredQuestionAnswerData]
  const switcherPct = totalResults > 0 ? ((switcherCount / totalResults) * 100).toFixed(1) : '0.0'

  const tagData = Object.entries(resultsTags)
    .map(([tag, count]) => [tag, parseInt(count, 10)] as [string, number])
    .sort((a, b) => b[1] - a[1])

  // 年齢別タブ用データ
  const ageTabTotal = parseInt(resultsAge[activeAgeTab] ?? '0', 10)
  const ageGenderCounts = {
    female: parseInt(ageGenderFemaleCountRaw ?? '0', 10),
    male:   parseInt(ageGenderMaleCountRaw   ?? '0', 10),
    other:  parseInt(ageGenderOtherCountRaw  ?? '0', 10),
  }
  const ageGenderTypesRawMap: Record<string, Record<string, string>> = {
    all:    (ageTypesRaw ?? {}) as Record<string, string>,
    female: (ageGenderFemaleTypesRaw ?? {}) as Record<string, string>,
    male:   (ageGenderMaleTypesRaw   ?? {}) as Record<string, string>,
    other:  (ageGenderOtherTypesRaw  ?? {}) as Record<string, string>,
  }
  const activeGenderTypes = ageGenderTypesRawMap[activeGenderTab]
  const activeGenderTotal = activeGenderTab === 'all'
    ? ageTabTotal
    : ageGenderCounts[activeGenderTab as 'female' | 'male' | 'other']
  const ageTypeData = diagnosisTypes
    .map((t) => ({ ...t, count: parseInt(activeGenderTypes[t.code] ?? '0', 10) }))
    .sort((a, b) => b.count - a.count)

  let ageRatingSum = 0, ageRatingTotal = 0
  for (let r = 1; r <= 5; r++) {
    const c = parseInt(ageFeedbackRatings[String(r)] ?? '0', 10)
    ageRatingSum += r * c
    ageRatingTotal += c
  }
  const ageAvgRating = ageRatingTotal > 0 ? (ageRatingSum / ageRatingTotal).toFixed(2) : '—'
  const ageRatingDist = [5, 4, 3, 2, 1].map((r) => ({
    r,
    count: parseInt(ageFeedbackRatings[String(r)] ?? '0', 10),
  }))

  const ageQuestionAnswerData = allQuestions.map((q, i) => {
    const raw = (ageAnswersRaw[i] ?? {}) as Record<string, string>
    const dist = LIKERT_OPTIONS.map(opt => ({
      label: opt.label,
      value: opt.value,
      count: parseInt(raw[String(opt.value)] ?? '0', 10),
    }))
    const total = dist.reduce((s, d) => s + d.count, 0)
    return { q, dist, total }
  })

  const tabLink = (tab: string) => `/admin?token=${token}&tab=${tab}`
  const filterLink = (params: Record<string, string>) => {
    const p: Record<string, string> = { token, tab: activeTab }
    if (ratingFilter) p.rating = String(ratingFilter)
    Object.assign(p, params)
    return '/admin?' + new URLSearchParams(p).toString()
  }
  const ageTabLink = (ag: string) => `/admin?token=${token}&tab=age&ageTab=${encodeURIComponent(ag)}&genderTab=${encodeURIComponent(activeGenderTab)}`
  const genderTabLink = (g: string) => `/admin?token=${token}&tab=age&ageTab=${encodeURIComponent(activeAgeTab)}&genderTab=${encodeURIComponent(g)}`

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8 text-sm">
      {/* ヘッダー */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-luna-gold text-xs tracking-widest uppercase mb-1">Admin</p>
          <h1 className="text-luna-text text-xl font-bold">診断データ管理</h1>
        </div>
        <div className="text-right text-luna-muted text-xs space-y-0.5">
          <p>診断結果 <span className="text-luna-text font-semibold">{totalResults.toLocaleString()}</span> 件</p>
          <p>フィードバック <span className="text-luna-text font-semibold">{totalFeedbacks.toLocaleString()}</span> 件</p>
          <p>うちコメントあり <span className="text-luna-gold font-semibold">{totalWithComment.toLocaleString()}</span> 件</p>
        </div>
      </div>

      {/* タブ */}
      <div className="flex gap-2 border-b border-luna-border flex-wrap">
        {[
          { key: 'feedback',   label: 'フィードバック' },
          { key: 'results',    label: '診断結果' },
          { key: 'answers',    label: '設問分布' },
          { key: 'age',        label: '年齢別' },
          { key: 'low-rating', label: `低評価（${lowRatingEntries.length}）` },
        ].map(({ key, label }) => (
          <a
            key={key}
            href={tabLink(key)}
            className={`px-4 py-2 text-xs font-medium rounded-t-lg border border-b-0 transition-colors ${
              activeTab === key
                ? 'border-luna-gold/40 bg-luna-card/60 text-luna-gold'
                : 'border-luna-border bg-transparent text-luna-muted hover:text-luna-text'
            }`}
          >
            {label}
          </a>
        ))}
      </div>

      {/* ===== フィードバックタブ ===== */}
      {activeTab === 'feedback' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: '総件数', value: totalFeedbacks, gold: false },
              { label: 'コメントあり', value: totalWithComment, gold: true },
              { label: 'コメントなし', value: totalNoComment, gold: false },
              { label: '平均評価', value: `⭐${avgRating}`, gold: false },
            ].map(({ label, value, gold }) => (
              <div
                key={label}
                className={`rounded-xl border p-4 text-center ${gold ? 'border-luna-gold/30 bg-luna-gold/5' : 'border-luna-border bg-luna-card/40'}`}
              >
                <p className={`text-2xl font-bold ${gold ? 'text-luna-gold' : 'text-luna-text'}`}>{value}</p>
                <p className="text-luna-muted text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
            <p className="text-luna-gold text-xs font-medium mb-3">評価分布</p>
            {ratingDist.map(({ r, count }) => {
              const pct = ratingTotal > 0 ? Math.round((count / ratingTotal) * 100) : 0
              return (
                <div key={r} className="flex items-center gap-3">
                  <span className="text-luna-muted text-xs w-24 shrink-0">{'⭐'.repeat(r)}</span>
                  <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                    <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-luna-muted text-xs w-20 text-right">{count}件 ({pct}%)</span>
                </div>
              )
            })}
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-luna-muted text-xs">評価：</span>
            {[0, 5, 4, 3, 2, 1].map((r) => (
              <a
                key={r}
                href={filterLink({ rating: r ? String(r) : '' })}
                className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                  ratingFilter === r
                    ? 'border-luna-gold bg-luna-gold/20 text-luna-gold'
                    : 'border-luna-border text-luna-muted hover:border-luna-gold/30'
                }`}
              >
                {r === 0 ? '全て' : `⭐${r}`}
              </a>
            ))}
            <span className="text-luna-muted text-xs ml-auto">{displayFeedbacks.length}件表示</span>
          </div>

          <div className="space-y-2">
            {displayFeedbacks.length === 0 ? (
              <p className="text-luna-muted text-xs text-center py-8">
                {totalWithComment === 0 ? 'まだフィードバックがありません' : '該当するデータがありません'}
              </p>
            ) : (
              displayFeedbacks.map((fb, i) => {
                const typeName = diagnosisTypes.find((t) => t.code === fb.typeCode)?.name ?? fb.typeCode
                const ageLabel = fb.ageGroup ? (AGE_LABELS[fb.ageGroup] ?? fb.ageGroup) : null
                const genderLabel = fb.gender ? (GENDER_LABELS[fb.gender] ?? fb.gender) : null
                return (
                  <div key={i} className="rounded-xl border border-luna-gold/30 bg-luna-gold/5 p-4 space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-base">{'⭐'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}</span>
                      <span className="text-luna-gold text-xs font-mono">{fb.typeCode}</span>
                      <span className="text-luna-muted text-xs">{typeName}</span>
                      {(ageLabel || genderLabel) && (
                        <span className="text-luna-muted text-[10px] bg-luna-border/50 px-2 py-0.5 rounded-full">
                          {[ageLabel, genderLabel].filter(Boolean).join(' · ')}
                        </span>
                      )}
                      <span className="text-luna-muted text-[10px] ml-auto">{formatDate(fb.savedAt)}</span>
                    </div>
                    <p className="text-luna-text text-xs leading-relaxed pl-1 border-l-2 border-luna-gold/40">
                      {fb.comment}
                    </p>
                  </div>
                )
              })
            )}
          </div>
        </div>
      )}

      {/* ===== 設問分布タブ ===== */}
      {activeTab === 'answers' && (
        <div className="space-y-4">
          {allQuestionAnswerData.map(({ q, dist, total, retired }, i) => {
            const aq = q.kind === 'axis' ? q as AxisQuestion : null
            return (
              <div key={q.id} className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                    <span className="bg-gray-700 text-white px-1.5 py-0.5 rounded">Q{i+1} {q.id}</span>
                    {aq ? (
                      <>
                        <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded">{aq.axis}</span>
                        <span className="bg-purple-600 text-white px-1.5 py-0.5 rounded">{aq.direction}</span>
                        {aq.weight && aq.weight !== 1 && <span className="bg-orange-500 text-white px-1.5 py-0.5 rounded">w={aq.weight}</span>}
                      </>
                    ) : (
                      <span className="bg-green-600 text-white px-1.5 py-0.5 rounded">fetish</span>
                    )}
                    {retired && <span className="bg-gray-500 text-white px-1.5 py-0.5 rounded">廃止</span>}
                    <span className="text-luna-muted ml-auto">{total}件</span>
                  </div>
                  <p className="text-luna-text text-xs leading-relaxed">{q.text}</p>
                </div>
                <div className="space-y-1.5">
                  {dist.map(({ label, count }) => {
                    const pct = total > 0 ? Math.round((count / total) * 100) : 0
                    return (
                      <div key={label} className="flex items-center gap-2">
                        <span className="text-luna-muted text-[11px] w-32 shrink-0">{label}</span>
                        <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                          <div className="h-full bg-luna-gold/60 rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="text-luna-muted text-[11px] w-16 text-right">{count}件 ({pct}%)</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* ===== 診断結果タブ ===== */}
      {activeTab === 'results' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-3">
            <p className="text-luna-gold text-xs font-medium">直近7日間の診断数</p>
            <div className="flex items-end gap-1.5" style={{ height: '72px' }}>
              {dayData.map(({ day, count }) => {
                const maxCount = Math.max(...dayData.map((d) => d.count), 1)
                const heightPct = Math.max(count > 0 ? Math.round((count / maxCount) * 100) : 0, count > 0 ? 4 : 0)
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1" style={{ height: '100%' }}>
                    <span className="text-luna-muted text-[9px]">{count}</span>
                    <div className="w-full flex-1 bg-luna-border rounded-sm overflow-hidden flex items-end">
                      <div className="w-full bg-gold-gradient rounded-sm" style={{ height: `${heightPct}%` }} />
                    </div>
                    <span className="text-luna-muted text-[9px]">{day.slice(5)}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-luna-border bg-luna-card/40 overflow-hidden">
            <div className="p-4 border-b border-luna-border">
              <p className="text-luna-gold text-xs font-medium">タイプ別分布（多い順）</p>
            </div>
            <div className="divide-y divide-luna-border">
              {typeData.map((t) => {
                const pct = totalResults > 0 ? ((t.count / totalResults) * 100).toFixed(1) : '0.0'
                const barWidth = totalResults > 0 ? (t.count / totalResults) * 100 : 0
                return (
                  <div key={t.code} className="px-4 py-3 flex items-center gap-3">
                    <span className="text-xl w-8">{t.emoji}</span>
                    <div className="w-20">
                      <p className="text-luna-text text-xs font-medium">{t.name}</p>
                      <p className="text-luna-gold text-[10px] font-mono">{t.code}</p>
                    </div>
                    <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                      <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${barWidth}%` }} />
                    </div>
                    <span className="text-luna-muted text-xs w-20 text-right">{t.count}件 ({pct}%)</span>
                    <span className="text-luna-muted text-xs w-16 text-right">
                      {t.avgRating ? `⭐${t.avgRating}` : '—'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-3">
            <p className="text-luna-gold text-xs font-medium">スイッチャー判定</p>
            <div className="flex items-center gap-3">
              <span className="text-luna-muted text-xs w-28">スイッチャー</span>
              <div className="flex-1 h-1.5 rounded-full bg-luna-border overflow-hidden">
                <div className="h-full bg-luna-gold/60 rounded-full" style={{ width: `${switcherPct}%` }} />
              </div>
              <span className="text-luna-muted text-xs w-20 text-right">{switcherCount}件 ({switcherPct}%)</span>
            </div>
          </div>

          {tagData.length > 0 && (
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-3">
              <p className="text-luna-gold text-xs font-medium">Fetishタグ分布</p>
              {tagData.map(([tag, count]) => (
                <div key={tag} className="flex items-center gap-3">
                  <span className="text-luna-muted text-xs w-28 truncate">{tag}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-luna-border overflow-hidden">
                    <div
                      className="h-full bg-luna-gold/60 rounded-full"
                      style={{ width: totalResults > 0 ? `${(count / totalResults) * 100}%` : '0%' }}
                    />
                  </div>
                  <span className="text-luna-muted text-xs w-12 text-right">{count}件</span>
                </div>
              ))}
            </div>
          )}

          {/* 年齢・性別サマリー */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
              <p className="text-luna-gold text-xs font-medium">年齢分布</p>
              {AGE_GROUPS.map(ag => {
                const cnt = parseInt(resultsAge[ag] ?? '0', 10)
                const pct = totalResults > 0 ? Math.round((cnt / totalResults) * 100) : 0
                return (
                  <div key={ag} className="flex items-center gap-2">
                    <span className="text-luna-muted text-[11px] w-20 shrink-0">{AGE_LABELS[ag]}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-luna-border overflow-hidden">
                      <div className="h-full bg-luna-gold/60 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-luna-muted text-[11px] w-10 text-right">{cnt}件</span>
                  </div>
                )
              })}
            </div>
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
              <p className="text-luna-gold text-xs font-medium">性別分布</p>
              {['female', 'male', 'other'].map(g => {
                const cnt = parseInt(resultsGender[g] ?? '0', 10)
                const pct = totalResults > 0 ? Math.round((cnt / totalResults) * 100) : 0
                return (
                  <div key={g} className="flex items-center gap-2">
                    <span className="text-luna-muted text-[11px] w-12 shrink-0">{GENDER_LABELS[g]}</span>
                    <div className="flex-1 h-1.5 rounded-full bg-luna-border overflow-hidden">
                      <div className="h-full bg-luna-gold/60 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-luna-muted text-[11px] w-10 text-right">{cnt}件</span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* ===== 年齢別タブ ===== */}
      {activeTab === 'age' && (
        <div className="space-y-6">
          {/* 年齢グループ選択 */}
          <div className="flex gap-2 flex-wrap">
            {AGE_GROUPS.map(ag => (
              <a key={ag} href={ageTabLink(ag)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  activeAgeTab === ag
                    ? 'border-luna-gold bg-luna-gold/20 text-luna-gold'
                    : 'border-luna-border text-luna-muted hover:border-luna-gold/30'
                }`}
              >
                {AGE_LABELS[ag]}
              </a>
            ))}
          </div>

          {/* 性別フィルター */}
          <div className="flex gap-2 flex-wrap items-center">
            <span className="text-luna-muted text-xs">性別：</span>
            {[
              { value: 'all',    label: `全体（${ageTabTotal}件）` },
              { value: 'female', label: `女性（${ageGenderCounts.female}件）` },
              { value: 'male',   label: `男性（${ageGenderCounts.male}件）` },
              { value: 'other',  label: `その他（${ageGenderCounts.other}件）` },
            ].map(({ value, label }) => (
              <a key={value} href={genderTabLink(value)}
                className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${
                  activeGenderTab === value
                    ? 'border-luna-accent bg-luna-accent/20 text-luna-accent'
                    : 'border-luna-border text-luna-muted hover:border-luna-gold/30'
                }`}
                style={activeGenderTab === value ? { borderColor: '#7040b8', background: '#7040b820', color: '#7040b8' } : {}}
              >
                {label}
              </a>
            ))}
          </div>

          {/* サマリー */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 text-center">
              <p className="text-2xl font-bold text-luna-text">{activeGenderTotal.toLocaleString()}</p>
              <p className="text-luna-muted text-xs mt-1">診断件数</p>
            </div>
            <div className="rounded-xl border border-luna-gold/30 bg-luna-gold/5 p-4 text-center">
              <p className="text-2xl font-bold text-luna-gold">⭐{ageAvgRating}</p>
              <p className="text-luna-muted text-xs mt-1">平均評価</p>
            </div>
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 text-center">
              <p className="text-2xl font-bold text-luna-text">{ageRatingTotal}</p>
              <p className="text-luna-muted text-xs mt-1">評価件数</p>
            </div>
          </div>

          {/* タイプ別分布 */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 overflow-hidden">
            <div className="p-4 border-b border-luna-border">
              <p className="text-luna-gold text-xs font-medium">
                タイプ別分布（{AGE_LABELS[activeAgeTab]}{activeGenderTab !== 'all' ? ` · ${GENDER_LABELS[activeGenderTab]}` : ''}）
              </p>
            </div>
            <div className="divide-y divide-luna-border">
              {ageTypeData.map((t) => {
                const pct = activeGenderTotal > 0 ? ((t.count / activeGenderTotal) * 100).toFixed(1) : '0.0'
                const barWidth = activeGenderTotal > 0 ? (t.count / activeGenderTotal) * 100 : 0
                return (
                  <div key={t.code} className="px-4 py-3 flex items-center gap-3">
                    <span className="text-xl w-8">{t.emoji}</span>
                    <div className="w-20">
                      <p className="text-luna-text text-xs font-medium">{t.name}</p>
                      <p className="text-luna-gold text-[10px] font-mono">{t.code}</p>
                    </div>
                    <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                      <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${barWidth}%` }} />
                    </div>
                    <span className="text-luna-muted text-xs w-20 text-right">{t.count}件 ({pct}%)</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 星評価分布 */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
            <p className="text-luna-gold text-xs font-medium mb-3">星評価分布（{AGE_LABELS[activeAgeTab]}）</p>
            {ageRatingDist.map(({ r, count }) => {
              const pct = ageRatingTotal > 0 ? Math.round((count / ageRatingTotal) * 100) : 0
              return (
                <div key={r} className="flex items-center gap-3">
                  <span className="text-luna-muted text-xs w-24 shrink-0">{'⭐'.repeat(r)}</span>
                  <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                    <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-luna-muted text-xs w-20 text-right">{count}件 ({pct}%)</span>
                </div>
              )
            })}
          </div>

          {/* 設問分布 */}
          <div className="space-y-4">
            <p className="text-luna-gold text-xs font-medium">設問分布（{AGE_LABELS[activeAgeTab]}）</p>
            {ageQuestionAnswerData.map(({ q, dist, total }, i) => {
              const aq = q.kind === 'axis' ? q as AxisQuestion : null
              return (
                <div key={q.id} className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                      <span className="bg-gray-700 text-white px-1.5 py-0.5 rounded">Q{i+1} {q.id}</span>
                      {aq ? (
                        <>
                          <span className="bg-blue-600 text-white px-1.5 py-0.5 rounded">{aq.axis}</span>
                          <span className="bg-purple-600 text-white px-1.5 py-0.5 rounded">{aq.direction}</span>
                          {aq.weight && aq.weight !== 1 && <span className="bg-orange-500 text-white px-1.5 py-0.5 rounded">w={aq.weight}</span>}
                        </>
                      ) : (
                        <span className="bg-green-600 text-white px-1.5 py-0.5 rounded">fetish</span>
                      )}
                      <span className="text-luna-muted ml-auto">{total}件</span>
                    </div>
                    <p className="text-luna-text text-xs leading-relaxed">{q.text}</p>
                  </div>
                  <div className="space-y-1.5">
                    {dist.map(({ label, count }) => {
                      const pct = total > 0 ? Math.round((count / total) * 100) : 0
                      return (
                        <div key={label} className="flex items-center gap-2">
                          <span className="text-luna-muted text-[11px] w-32 shrink-0">{label}</span>
                          <div className="flex-1 h-2 rounded-full bg-luna-border overflow-hidden">
                            <div className="h-full bg-luna-gold/60 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="text-luna-muted text-[11px] w-16 text-right">{count}件 ({pct}%)</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
      {/* ===== 低評価タブ ===== */}
      {activeTab === 'low-rating' && (
        <div className="space-y-4">
          <p className="text-luna-muted text-xs">星2以下のフィードバック（最新1,000件）</p>
          {lowRatingEntries.length === 0 ? (
            <p className="text-luna-muted text-xs text-center py-8">データがありません</p>
          ) : (
            <div className="rounded-xl border border-luna-border bg-luna-card/40 overflow-hidden">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-luna-border text-luna-muted">
                    <th className="px-3 py-2 text-left font-medium">評価</th>
                    <th className="px-3 py-2 text-left font-medium">タイプ</th>
                    <th className="px-3 py-2 text-left font-medium">年齢</th>
                    <th className="px-3 py-2 text-left font-medium">スコア</th>
                    <th className="px-3 py-2 text-left font-medium">コメント</th>
                    <th className="px-3 py-2 text-right font-medium">日時</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-luna-border/50">
                  {lowRatingEntries.map((fb, i) => {
                    const typeName = diagnosisTypes.find((t) => t.code === fb.typeCode)?.name ?? fb.typeCode
                    const ageLabel = fb.ageGroup ? (AGE_LABELS[fb.ageGroup] ?? fb.ageGroup) : '—'
                    const genderLabel = fb.gender ? (GENDER_LABELS[fb.gender] ?? fb.gender) : null
                    return (
                      <tr key={i} className="hover:bg-luna-card/20">
                        <td className="px-3 py-2 text-center">{'⭐'.repeat(fb.rating)}</td>
                        <td className="px-3 py-2">
                          <p className="text-luna-text font-medium">{typeName}</p>
                          <p className="text-luna-gold font-mono text-[10px]">{fb.typeCode}</p>
                        </td>
                        <td className="px-3 py-2 text-luna-muted">
                          {ageLabel}
                          {genderLabel && <span className="ml-1">· {genderLabel}</span>}
                        </td>
                        <td className="px-3 py-2 text-luna-muted font-mono text-[10px]">{fb.axisScores ? parseAxisPct(fb.axisScores) : '—'}</td>
                        <td className="px-3 py-2 text-luna-muted max-w-xs truncate">{fb.comment || '—'}</td>
                        <td className="px-3 py-2 text-luna-muted text-right whitespace-nowrap">{formatDate(fb.savedAt)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
