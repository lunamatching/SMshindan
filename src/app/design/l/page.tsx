// Design Pattern L: くすみスチールブルー × アクア — モダンアプリ
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

const C = {
  bg: '#f0f5f8',
  card: '#ddeae8',
  border: '#a0c0c8',
  borderDark: '#507888',
  accent: '#3d7888',
  badge: '#c8e0e5',
  text: '#0f2830',
  muted: '#386878',
  sub: '#7098a5',
}

export default function DesignL() {
  return (
    <div className="space-y-4 text-sm" style={{ color: C.text }}>
      <div className="text-center py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
        <p className="text-xs tracking-widest" style={{ color: C.accent }}>DESIGN PATTERN L — くすみスチールブルー × アクア</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="rounded-2xl p-5 space-y-4"
        style={{ background: C.bg, border: `1px solid ${C.border}` }}>
        <p className="text-xs text-center tracking-wider" style={{ color: C.sub }}>▼ スタート画面</p>

        <div className="rounded-2xl p-5 text-center space-y-3"
          style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <p className="text-5xl">🌊</p>
          <p className="text-[10px] tracking-[0.5em] uppercase" style={{ color: C.accent }}>深層欲求タイプ診断</p>
          <h1 className="text-3xl font-bold font-serif-ja leading-snug" style={{ color: C.text }}>
            深層に潜む<br />あなたの本質
          </h1>
          <p className="text-xs leading-relaxed" style={{ color: C.muted }}>4軸・29問で照らし出す。</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { icon: '🧩', label: '12タイプ分類' },
            { icon: '📊', label: '4軸スコア表示' },
            { icon: '💎', label: 'レアリティ判定' },
            { icon: '💞', label: '相性タイプ診断' },
          ].map(({ icon, label }) => (
            <div key={label} className="rounded-xl p-3 flex items-center gap-2"
              style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <span className="text-lg">{icon}</span>
              <p className="text-xs font-medium" style={{ color: C.text }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {['👑','🎩','💜','🐱','🔥','🌙','✨','💫'].map((e) => (
            <span key={e} className="text-lg w-9 h-9 flex items-center justify-center rounded-full"
              style={{ background: C.badge, border: `1px solid ${C.border}` }}>{e}</span>
          ))}
        </div>

        <div className="rounded-full px-4 py-2 text-center text-xs"
          style={{ background: C.badge, border: `1px solid ${C.border}`, color: C.muted }}>
          ⚠️ 18歳以上を対象としています
        </div>

        <button className="w-full py-4 rounded-2xl font-bold text-white text-base"
          style={{ background: `linear-gradient(135deg, #2a5868 0%, ${C.accent} 100%)`, boxShadow: `0 4px 16px rgba(61,120,136,0.2)` }}>
          診断スタート →
        </button>

        <div className="space-y-2">
          {['MBTIと同じように、欲求にも「タイプ」がある', '全体の何%のレアリティか分かる', '相性のいいタイプも分かる'].map((t) => (
            <div key={t} className="flex items-center gap-2">
              <span style={{ color: C.borderDark }}>—</span>
              <p className="text-xs" style={{ color: C.muted }}>{t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="rounded-2xl p-5 space-y-3"
        style={{ background: C.bg, border: `1px solid ${C.border}` }}>
        <p className="text-xs text-center tracking-wider" style={{ color: C.sub }}>▼ 結果画面</p>

        <div className="rounded-2xl p-5 text-center space-y-2"
          style={{ background: C.card, border: `1px solid ${C.borderDark}` }}>
          <p className="text-[10px] tracking-[0.5em] uppercase" style={{ color: C.accent }}>あなたのタイプ</p>
          <div className="text-6xl">{mockType.emoji}</div>
          <div className="flex items-end justify-center gap-2">
            <h2 className="text-4xl font-bold font-serif-ja" style={{ color: C.text }}>{mockType.name}</h2>
            <span className="text-xs font-mono rounded-full px-2 py-0.5 mb-1"
              style={{ color: C.accent, background: C.badge, border: `1px solid ${C.border}` }}>{mockType.code}</span>
          </div>
          <p className="text-xs italic" style={{ color: C.muted }}>「{mockType.detail.tagline}」</p>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1"
            style={{ background: C.badge, border: `1px solid ${C.border}` }}>
            <span className="font-bold text-lg" style={{ color: C.accent }}>{mockType.rarity}%</span>
            <span className="text-xs" style={{ color: C.muted }}>の希少タイプ</span>
          </div>
        </div>

        {[{ label: '深層欲求', text: mockType.detail.deepDesire }, { label: '特徴', text: mockType.detail.features }, { label: '関係性', text: mockType.detail.relationship }].map(({ label, text }) => (
          <div key={label} className="rounded-xl p-3"
            style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <p className="text-[10px] font-semibold tracking-wide mb-0.5" style={{ color: C.accent }}>{label}</p>
            <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{text}</p>
          </div>
        ))}

        <div className="rounded-xl p-4 space-y-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <p className="text-xs font-medium" style={{ color: C.accent }}>四軸スコア</p>
          {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
            <div key={leftLabel} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: C.text }}>{leftLabel} <span className="font-bold" style={{ color: C.accent }}>{leftPct}%</span></span>
                <span style={{ color: C.sub }}>{100 - leftPct}% {rightLabel}</span>
              </div>
              <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: C.border }}>
                <div className="h-full rounded-full"
                  style={{ width: `${leftPct}%`, background: `linear-gradient(90deg, #2a5868, ${C.accent})` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <span className="text-3xl">{mockSubType.emoji}</span>
          <div>
            <p className="text-[10px] uppercase tracking-wider" style={{ color: C.sub }}>サブタイプ</p>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-xs" style={{ color: C.text }}>{mockSubType.name}</p>
              <span className="text-[10px] font-mono" style={{ color: C.sub }}>{mockSubType.code}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl p-4 space-y-2" style={{ background: C.badge, border: `1px solid ${C.borderDark}` }}>
          <p className="text-xs font-medium" style={{ color: C.accent }}>相性のいいタイプ</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: C.bg, border: `1px solid ${C.border}` }}>
              {mockCompatible.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="font-bold text-sm" style={{ color: C.text }}>{mockCompatible.name}</p>
                <span className="text-[10px] font-mono rounded-full px-1.5"
                  style={{ color: C.accent, border: `1px solid ${C.border}` }}>{mockCompatible.code}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{mockCompatible.description}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl p-4 text-center space-y-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <p className="text-sm font-medium" style={{ color: C.text }}>この診断、どうでしたか？</p>
          <div className="flex justify-center gap-3">{[1,2,3,4,5].map((s) => <span key={s} className="text-3xl" style={{ color: C.border }}>☆</span>)}</div>
        </div>
      </section>

      <div className="text-center pb-4">
        <a href="/design" className="text-xs hover:opacity-70" style={{ color: C.sub }}>← パターン一覧に戻る</a>
      </div>
    </div>
  )
}
