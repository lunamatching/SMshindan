'use client'

import { useState, useMemo, useEffect, useRef, Suspense } from 'react'
import { useRouter } from 'next/navigation'
import { allQuestions, type Question } from '@/data/questions'
import { calculateResult } from '@/lib/scoring'
import LikertScale from '@/components/LikertScale'

const PAGE_SIZE = 6

const AGE_GROUPS = [
  { value: '18-19', label: '18〜19歳' },
  { value: '20s',   label: '20代' },
  { value: '30s',   label: '30代' },
  { value: '40s',   label: '40代' },
  { value: '50s',   label: '50代' },
  { value: '60s+',  label: '60代以上' },
]
const GENDERS = [
  { value: 'female', label: '女性' },
  { value: 'male',   label: '男性' },
  { value: 'other',  label: 'その他' },
]

const C = {
  tag:    '#e8e0f0',
  border: '#c8b8d8',
  accent: '#7040b8',
  text:   '#201535',
  muted:  '#5a4570',
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const GATE_Q = { id: 'SEP1', text: '配偶者や恋人との関係性と性的な欲望は別のものとして考えている' }
const GATE_AGES = ['40s', '50s', '60s+']

function ShindanContent() {
  const router = useRouter()

  const [ageGroup, setAgeGroup] = useState<string | null>(null)
  const [gender, setGender] = useState<string | null>(null)

  const FIXED_IDS = ['LF1', 'LF3', 'LF4', 'DN1', 'DN4', 'SP1', 'MB1', 'DN2', 'FT1', 'FT5']
  const pages = useMemo<Question[][]>(() => {
    const fixed = FIXED_IDS.map(id => allQuestions.find(q => q.id === id)!).filter(Boolean)
    const rest = shuffle(allQuestions.filter(q => !FIXED_IDS.includes(q.id)))
    const ordered = [...fixed, ...rest]
    const result: Question[][] = []
    for (let i = 0; i < ordered.length; i += PAGE_SIZE) {
      result.push(ordered.slice(i, i + PAGE_SIZE))
    }
    return result
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const [pageIndex, setPageIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const topRef = useRef<HTMLDivElement>(null)
  const questionRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'instant' as ScrollBehavior })
  }, [pageIndex])

  const totalPages = pages.length
  const currentPage = pages[pageIndex]
  const isLastPage = pageIndex === totalPages - 1

  const showGateQ = pageIndex === 1 && !!ageGroup && GATE_AGES.includes(ageGroup)

  const profileDone = !!ageGroup && !!gender
  const allQuestionsAnswered = currentPage.every((q) => answers[q.id] !== undefined) &&
    (!showGateQ || answers[GATE_Q.id] !== undefined)
  const allOnPageAnswered = pageIndex === 0 ? (profileDone && allQuestionsAnswered) : allQuestionsAnswered

  const gateApplies = !!ageGroup && GATE_AGES.includes(ageGroup)
  const totalAnswered = Object.keys(answers).length
  const progressPct = Math.round((totalAnswered / (allQuestions.length + (gateApplies ? 1 : 0))) * 100)

  const handleAnswer = (qId: string, value: number, idx: number) => {
    setAnswers((prev) => ({ ...prev, [qId]: value }))
    const nextRef = questionRefs.current[idx + 1]
    if (nextRef) {
      setTimeout(() => nextRef.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
    }
  }

  const handleNext = () => {
    if (!allOnPageAnswered) return
    if (!isLastPage) {
      setPageIndex((p) => p + 1)
      return
    }
    const processedAnswers = { ...answers }
    if ((processedAnswers['SEP1'] ?? -99) >= 1) processedAnswers['LF1'] = 0
    const result = calculateResult(processedAnswers)
    const s = result.axisScores
    const params = new URLSearchParams({
      type: result.mainType,
      subs: result.subTypes.join(','),
      sw: result.isSwitcher ? '1' : '0',
      tags: encodeURIComponent(result.fetishTags.join(',')),
      r: String(result.rarity),
      as: `${s.L},${s.F},${s.M},${s.B},${s.D},${s.N},${s.S},${s.P}`,
    })
    if (ageGroup) params.set('age', ageGroup)
    if (gender)   params.set('gender', gender)
    fetch('/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        typeCode: result.mainType,
        subTypeCodes: result.subTypes,
        isSwitcher: result.isSwitcher,
        tags: result.fetishTags,
        rarity: result.rarity,
        axisScores: `${s.L},${s.F},${s.M},${s.B},${s.D},${s.N},${s.S},${s.P}`,
        answers,
        ageGroup,
        gender,
      }),
    }).catch(() => {})
    router.push(`/result?${params.toString()}`)
  }

  const handleBack = () => {
    if (pageIndex > 0) setPageIndex((p) => p - 1)
  }

  // 1ページ目のQ番号オフセット（年齢=Q1、性別=Q2 の分）
  const qOffset = pageIndex === 0 ? 2 : 0

  return (
    <div ref={topRef} className="min-h-screen flex flex-col pb-10">
      <div className="fixed top-0 left-0 right-0 h-1 bg-luna-border z-50">
        <div
          className="h-full bg-luna-gold transition-all duration-500"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="pt-10 space-y-8">
        <div className="flex items-center justify-between">
          <span className="text-luna-gold text-sm font-medium">
            {pageIndex + 1} / {totalPages} ページ
          </span>
          <span className="text-luna-muted text-sm">
            {totalAnswered} / {allQuestions.length} 回答済み
          </span>
        </div>

        <div className="space-y-8">
          {/* 1ページ目のみ：年齢（Q1）・性別（Q2）を先頭に表示 */}
          {pageIndex === 0 && (
            <>
              {/* Q1: 年齢 */}
              <div className="space-y-4 animate-fade-in">
                <p className="text-luna-text text-base leading-relaxed">
                  <span className="text-luna-gold font-cormorant text-base mr-2">Q1.</span>
                  年齢を教えてください
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {AGE_GROUPS.map(a => (
                    <button
                      key={a.value}
                      onClick={() => setAgeGroup(a.value)}
                      className="py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={{
                        border: `1px solid ${ageGroup === a.value ? C.accent : C.border}`,
                        background: ageGroup === a.value ? C.accent : C.tag,
                        color: ageGroup === a.value ? '#fff' : C.text,
                      }}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Q2: 性別 */}
              <div className="space-y-4 animate-fade-in">
                <p className="text-luna-text text-base leading-relaxed">
                  <span className="text-luna-gold font-cormorant text-base mr-2">Q2.</span>
                  性別を教えてください
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {GENDERS.map(g => (
                    <button
                      key={g.value}
                      onClick={() => setGender(g.value)}
                      className="py-3 rounded-xl text-sm font-semibold transition-all duration-200"
                      style={{
                        border: `1px solid ${gender === g.value ? C.accent : C.border}`,
                        background: gender === g.value ? C.accent : C.tag,
                        color: gender === g.value ? '#fff' : C.text,
                      }}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ゲート設問（40代以上のページ2のみ） */}
          {showGateQ && (
            <div key={GATE_Q.id} ref={el => { questionRefs.current[0] = el }} className="space-y-4 animate-fade-in">
              <p className="text-luna-text text-base leading-relaxed">
                <span className="text-luna-gold font-cormorant text-base mr-2">Q{PAGE_SIZE + 1}.</span>
                {GATE_Q.text}
              </p>
              <LikertScale
                value={answers[GATE_Q.id]}
                onChange={(v) => handleAnswer(GATE_Q.id, v, 0)}
              />
            </div>
          )}

          {/* 通常の設問 */}
          {currentPage.map((question, idx) => {
            const gateOffset = showGateQ ? 1 : 0
            const refIdx = idx + gateOffset
            const globalIdx = pageIndex * PAGE_SIZE + idx + 1 + qOffset + gateOffset
            return (
              <div key={question.id} ref={el => { questionRefs.current[refIdx] = el }} className="space-y-4 animate-fade-in">
                <p className="text-luna-text text-base leading-relaxed">
                  <span className="text-luna-gold font-cormorant text-base mr-2">Q{globalIdx}.</span>
                  {question.text}
                </p>
                <LikertScale
                  value={answers[question.id]}
                  onChange={(v) => handleAnswer(question.id, v, refIdx)}
                />
              </div>
            )
          })}
        </div>

        <div className="flex gap-3 pt-2">
          {pageIndex > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 rounded-xl border border-luna-border text-luna-muted text-base hover:border-luna-gold/30 hover:text-luna-text transition-all duration-200"
            >
              ← 戻る
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!allOnPageAnswered}
            className="flex-1 py-4 rounded-xl bg-luna-gold/20 border border-luna-gold/50 text-luna-gold font-semibold text-base hover:bg-luna-gold/30 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            {isLastPage ? '✨ 結果を見る' : '次へ →'}
          </button>
        </div>

        {!allOnPageAnswered && (
          <p className="text-center text-luna-muted text-sm">
            このページの全問に回答すると次へ進めます
          </p>
        )}
      </div>
    </div>
  )
}

export default function ShindanPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ShindanContent />
    </Suspense>
  )
}
