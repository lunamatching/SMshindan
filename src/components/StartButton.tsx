'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const C = {
  tag:    '#e8e0f0',
  border: '#c8b8d8',
  accent: '#7040b8',
  text:   '#201535',
  muted:  '#5a4570',
}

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

export default function StartButton() {
  const router = useRouter()
  const [ageGroup, setAgeGroup] = useState<string | null>(null)
  const [gender, setGender] = useState<string | null>(null)

  const handleGo = () => {
    if (!ageGroup || !gender) return
    router.push(`/shindan?age=${ageGroup}&gender=${gender}`)
  }

  const ready = !!ageGroup && !!gender

  return (
    <div className="space-y-5">
      {/* 年齢グループ */}
      <div className="space-y-2">
        <p className="text-sm font-semibold" style={{ color: C.muted }}>年齢</p>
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

      {/* 性別 */}
      <div className="space-y-2">
        <p className="text-sm font-semibold" style={{ color: C.muted }}>性別</p>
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

      {/* 診断スタートボタン */}
      <div className="pt-2">
        <button
          onClick={handleGo}
          disabled={!ready}
          className="w-full py-8 rounded-2xl font-bold text-2xl transition-all duration-300"
          style={{
            background: ready
              ? 'linear-gradient(135deg, #c9a84c 0%, #f5d98b 50%, #c9a84c 100%)'
              : C.tag,
            color: ready ? '#fff' : C.muted,
            textShadow: ready ? '0 0 8px rgba(0,0,0,0.6), 1px 1px 0 rgba(0,0,0,0.4)' : 'none',
            boxShadow: ready ? '0 0 32px rgba(201,168,76,0.5)' : 'none',
            cursor: ready ? 'pointer' : 'not-allowed',
          }}
        >
          診断スタート
        </button>
      </div>
    </div>
  )
}
