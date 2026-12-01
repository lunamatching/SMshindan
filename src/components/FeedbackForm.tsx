'use client'

import { useState } from 'react'

interface Props {
  typeCode: string
  typeName: string
  rarity: number
  url: string
  axisScores?: string
  subTypeCodes?: string[]
  isSwitcher?: boolean
  tags?: string[]
  ageGroup?: string
  gender?: string
}

type Step = 'rating' | 'comment' | 'submitted'

const C = {
  bg:          '#f6f2f9',
  tag:         '#e8e0f0',
  border:      '#c8b8d8',
  borderLight: '#ddd0e8',
  accent:      '#7040b8',
  text:        '#201535',
  muted:       '#5a4570',
  sub:         '#4255c8',
  gold:        '#9a7840',
}

export default function FeedbackForm({
  typeCode,
  typeName,
  rarity,
  url,
  axisScores,
  subTypeCodes,
  isSwitcher,
  tags,
  ageGroup,
  gender,
}: Props) {
  const [step, setStep] = useState<Step>('rating')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleRatingSelect = (r: number) => {
    setRating(r)
    setStep('comment')
  }

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      await fetch('/api/save-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ typeCode, rating, comment: comment.trim(), ageGroup, gender, axisScores }),
      })
    } catch {
      // ignore
    } finally {
      setSubmitting(false)
      setStep('submitted')
    }
  }


  const cardStyle = {
    borderRadius: '12px',
    border: `1px solid ${C.border}`,
    background: C.tag,
    padding: '20px',
  }

  if (step === 'rating') {
    return (
      <div style={cardStyle} className="space-y-4">
        <div className="space-y-1">
          <p className="text-base font-semibold" style={{ color: C.text }}>この診断、どうでしたか？</p>
          <p className="text-base" style={{ color: C.muted }}>あなたの評価が診断の改善に役立ちます</p>
        </div>
        <div className="flex justify-center gap-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRatingSelect(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              className="text-3xl transition-all duration-150 hover:scale-110 active:scale-95"
              style={{ color: star <= (hoverRating || rating) ? C.gold : C.border }}
            >
              {star <= (hoverRating || rating) ? '★' : '☆'}
            </button>
          ))}
        </div>
        <div className="flex justify-between text-base px-1" style={{ color: C.muted }}>
          <span>いまいち</span>
          <span>とても良い</span>
        </div>
      </div>
    )
  }

  if (step === 'comment') {
    return (
      <div style={cardStyle} className="space-y-4">
        <div className="space-y-1">
          <p className="text-base font-semibold" style={{ color: C.text }}>
            {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}　ありがとうございます
          </p>
          <p className="text-base" style={{ color: C.muted }}>ご意見やコメントがあれば教えてください（任意）</p>
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value.slice(0, 600))}
          placeholder="面白かった、自分っぽい、など..."
          rows={3}
          style={{
            width: '100%',
            padding: '8px 12px',
            borderRadius: '8px',
            background: C.bg,
            border: `1px solid ${C.border}`,
            color: C.text,
            fontSize: '14px',
            resize: 'none',
            outline: 'none',
          }}
          onFocus={(e) => { e.target.style.borderColor = C.accent }}
          onBlur={(e) => { e.target.style.borderColor = C.border }}
        />
        <p className="text-base text-right" style={{ color: C.muted }}>{comment.length}/600</p>
        <div className="flex flex-col gap-2">
          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '10px',
              background: C.accent,
              border: 'none',
              color: '#fff',
              fontSize: '14px',
              fontWeight: 600,
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.6 : 1,
              transition: 'opacity 0.2s',
            }}
          >
            {submitting ? '送信中...' : '送信する'}
          </button>
          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{
              width: '100%',
              padding: '4px',
              background: 'none',
              border: 'none',
              color: C.muted,
              fontSize: '12px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.5 : 1,
            }}
          >
            スキップ
          </button>
        </div>
      </div>
    )
  }

  // submitted
  return (
    <div style={{ ...cardStyle, borderColor: C.borderLight, background: C.bg }} className="space-y-1">
      <p className="text-base font-semibold" style={{ color: C.accent }}>✓ ご回答ありがとうございました</p>
      <p className="text-base" style={{ color: C.muted }}>あなたのフィードバックを大切に活用します</p>
    </div>
  )
}
