import { allQuestions, type Axis, type Direction, type AxisQuestion } from '@/data/questions'
import { diagnosisTypes, getTypeByCode } from '@/data/types'

export type Answers = Record<string, number>

export interface AxisScores {
  L: number; F: number
  M: number; B: number
  D: number; N: number
  S: number; P: number
}

export interface DiagnosisResult {
  mainType: string
  subTypes: string[]
  isSwitcher: boolean
  axisScores: AxisScores
  axisMargins: Record<Axis, number>
  fetishTags: string[]
  rarity: number
}

// SP軸：加算形式スコア変換（全く/あまり→0, どちらでも→0.5, まあ→2, とても→3）
function spValueMap(v: number): number {
  if (v <= -1) return 0
  if (v === 0) return 0.5
  if (v === 1) return 2
  return 3
}

export function calculateResult(answers: Answers): DiagnosisResult {
  const axisScores: AxisScores = { L: 0, F: 0, M: 0, B: 0, D: 0, N: 0, S: 0, P: 0 }

  // 軸設問のみ軸スコアに加算（SP軸は別途計算）
  const oppositeDir: Record<Direction, Direction> = {
    L: 'F', F: 'L', M: 'B', B: 'M', D: 'N', N: 'D', S: 'P', P: 'S',
  }
  for (const question of allQuestions) {
    if (question.kind === 'axis') {
      if (question.axis === 'SP') continue  // SP軸は別途計算
      const score = answers[question.id] ?? 0
      const weight = (question as AxisQuestion).weight ?? 1
      if (score > 0) {
        axisScores[question.direction] += score * weight
      } else if (score < 0) {
        axisScores[oppositeDir[question.direction]] += Math.abs(score) * weight
      }
    }
  }

  // SP軸：加算形式（P基点）6点以上でP判定
  // SP軸の全設問 + FT8（NTR）もPスコアに加算
  const spAxisIds = allQuestions
    .filter(q => q.kind === 'axis' && (q as AxisQuestion).axis === 'SP')
    .map(q => q.id)
  const spScoreIds = [...spAxisIds, 'FT7', 'FT8']

  let pAdditiveScore = 0
  for (const id of spScoreIds) {
    pAdditiveScore += spValueMap(answers[id] ?? -2)
  }
  axisScores.P = pAdditiveScore
  axisScores.S = 18 - pAdditiveScore

  const lfWinner = axisScores.L > axisScores.F ? 'L' : 'F'
  const mbWinner = axisScores.M > axisScores.B ? 'M' : 'B'
  // Body タイプに Day バリアントは存在しない（LBDS/LBDP/FBDS/FBDP は無効）ため B+D → B+N に補正
  const dnWinner = axisScores.D > axisScores.N && mbWinner !== 'B' ? 'D' : 'N'
  const spWinner = pAdditiveScore >= 6 ? 'P' : 'S'

  const mainType = `${lfWinner}${mbWinner}${dnWinner}${spWinner}`

  const axisMargins: Record<Axis, number> = {
    LF: Math.abs(axisScores.L - axisScores.F),
    MB: Math.abs(axisScores.M - axisScores.B),
    DN: Math.abs(axisScores.D - axisScores.N),
    SP: Math.abs(pAdditiveScore - 6),  // 閾値6からの距離
  }

  // サブタイプ：最小マージングループ内の全有効候補を収集（同点時は複数サブタイプ表示）
  // 優先順: MB > SP > LF > DN
  // LFマージンがこの値以上なら確定済みとみなし、他軸で代替できる場合はLFを使わない
  const LF_SETTLED_THRESHOLD = 2
  const axisPriority: Record<Axis, number> = { MB: 0, SP: 1, LF: 2, DN: 3 }
  const allAxesSorted = (Object.entries(axisMargins) as [Axis, number][])
    .sort((a, b) => a[1] - b[1] || axisPriority[a[0]] - axisPriority[b[0]])

  const lfSettled = axisMargins.LF >= LF_SETTLED_THRESHOLD
  const primaryAxes = lfSettled ? allAxesSorted.filter(([a]) => a !== 'LF') : allAxesSorted
  const lfFallbackAxes = lfSettled ? allAxesSorted.filter(([a]) => a === 'LF') : []

  const collectSubTypes = (axes: [Axis, number][]): string[] => {
    const groups = new Map<number, Axis[]>()
    for (const [axis, margin] of axes) {
      if (!groups.has(margin)) groups.set(margin, [])
      groups.get(margin)!.push(axis)
    }
    for (const margin of Array.from(groups.keys()).sort((a, b) => a - b)) {
      const candidates = groups.get(margin)!
        .map(axis => flipAxis(mainType, axis, { lfWinner, mbWinner, dnWinner, spWinner }))
        .filter(isValidTypeCode)
      if (candidates.length > 0) return candidates
    }
    return []
  }

  const subTypesFromPrimary = collectSubTypes(primaryAxes)
  const subTypes = subTypesFromPrimary.length > 0 ? subTypesFromPrimary : collectSubTypes(lfFallbackAxes)

  // スイッチャー判定
  const isSwitcher = subTypes.some(s => s[0] !== mainType[0]) || axisMargins.LF <= 1

  // Fetishタグ：専用設問から判定
  const fetishTags = calculateFetishTags(answers)

  const typeData = getTypeByCode(mainType)
  const rarity = typeData?.rarity ?? 5

  return { mainType, subTypes, isSwitcher, axisScores, axisMargins, fetishTags, rarity }
}

function flipAxis(
  mainType: string,
  axis: Axis,
  winners: { lfWinner: string; mbWinner: string; dnWinner: string; spWinner: string }
): string {
  const { lfWinner, mbWinner, dnWinner, spWinner } = winners
  switch (axis) {
    case 'LF': return `${lfWinner === 'L' ? 'F' : 'L'}${mbWinner}${dnWinner}${spWinner}`
    case 'MB': return `${lfWinner}${mbWinner === 'M' ? 'B' : 'M'}${dnWinner}${spWinner}`
    case 'DN': return `${lfWinner}${mbWinner}${dnWinner === 'D' ? 'N' : 'D'}${spWinner}`
    case 'SP': return `${lfWinner}${mbWinner}${dnWinner}${spWinner === 'S' ? 'P' : 'S'}`
  }
}

function calculateFetishTags(answers: Answers): string[] {
  const tagSet = new Set<string>()

  for (const question of allQuestions) {
    if (question.kind === 'fetish') {
      const score = answers[question.id] ?? 0
      if (score >= question.threshold) {
        question.tags.forEach((tag) => tagSet.add(tag))
      }
    }
  }

  return Array.from(tagSet)
}

export function isValidTypeCode(code: string): boolean {
  return diagnosisTypes.some((t) => t.code === code)
}
