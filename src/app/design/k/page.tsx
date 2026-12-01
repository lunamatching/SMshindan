// Design Pattern K: くすみローズ × テラコッタ — エディトリアル
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

const C = {
  bg: '#fdf6f2',
  rule: '#ddb8a8',
  accent: '#a05848',
  text: '#2a1008',
  muted: '#784838',
  sub: '#a88878',
  tag: '#f5e8e0',
}

export default function DesignK() {
  return (
    <div className="space-y-4 text-sm" style={{ color: C.text, background: C.bg }}>
      <div className="text-center py-3" style={{ borderBottom: `1px solid ${C.rule}` }}>
        <p className="text-xs tracking-widest" style={{ color: C.accent }}>DESIGN PATTERN K — くすみローズ × テラコッタ</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="rounded-2xl p-5 space-y-0"
        style={{ background: C.bg, border: `1px solid ${C.rule}` }}>
        <p className="text-xs text-center tracking-wider pb-4" style={{ color: C.sub }}>▼ スタート画面</p>

        <div className="text-center pb-5" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <p className="text-7xl mb-3">🌹</p>
          <p className="text-[10px] tracking-[0.5em] uppercase mb-2" style={{ color: C.accent }}>深層欲求タイプ診断</p>
          <h1 className="text-5xl font-bold font-serif-ja leading-tight" style={{ color: C.text }}>
            深層に<br />眠る<br />欲求は？
          </h1>
        </div>

        <div className="py-5" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <p className="text-xs leading-relaxed text-center" style={{ color: C.muted }}>
            MBTIと同じように、欲求にも「タイプ」がある。<br />
            4軸・29問で、あなたの本質を。
          </p>
        </div>

        <div className="py-5" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <div className="grid grid-cols-4 gap-2">
            {['👑','🎩','💜','🐱','🔥','🌙','✨','💫'].map((e) => (
              <div key={e} className="rounded-xl p-2 text-center text-xl"
                style={{ background: C.tag }}>{e}</div>
            ))}
          </div>
        </div>

        <div className="py-5 space-y-3">
          <p className="text-center text-xs" style={{ color: C.accent }}>⚠️ 18歳以上を対象としています</p>
          <button className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: `linear-gradient(135deg, #784838 0%, ${C.accent} 100%)`, boxShadow: `0 4px 16px rgba(160,88,72,0.2)` }}>
            診断スタート →
          </button>
          <div className="space-y-2 pt-1">
            {['MBTIと同じように、欲求にも「タイプ」がある', '全体の何%のレアリティか分かる', '相性のいいタイプも分かる'].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <span style={{ color: C.rule }}>—</span>
                <p className="text-xs" style={{ color: C.muted }}>{t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="rounded-2xl p-5 space-y-0"
        style={{ background: C.bg, border: `1px solid ${C.rule}` }}>
        <p className="text-xs text-center tracking-wider pb-4" style={{ color: C.sub }}>▼ 結果画面</p>

        <div className="text-center pb-5" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <p className="text-[10px] tracking-[0.5em] uppercase mb-3" style={{ color: C.accent }}>あなたのタイプ</p>
          <div className="text-6xl mb-2">{mockType.emoji}</div>
          <div className="flex items-end justify-center gap-2 mb-2">
            <h2 className="text-4xl font-bold font-serif-ja" style={{ color: C.text }}>{mockType.name}</h2>
            <span className="text-xs font-mono rounded px-2 py-0.5 mb-1"
              style={{ color: C.accent, border: `1px solid ${C.rule}` }}>{mockType.code}</span>
          </div>
          <p className="text-xs italic mb-3" style={{ color: C.muted }}>「{mockType.detail.tagline}」</p>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1"
            style={{ background: C.tag, border: `1px solid ${C.rule}` }}>
            <span className="font-bold text-lg" style={{ color: C.accent }}>{mockType.rarity}%</span>
            <span className="text-xs" style={{ color: C.muted }}>の希少タイプ</span>
          </div>
        </div>

        {[{ label: '深層欲求', text: mockType.detail.deepDesire }, { label: '特徴', text: mockType.detail.features }, { label: '関係性', text: mockType.detail.relationship }].map(({ label, text }) => (
          <div key={label} className="py-4" style={{ borderBottom: `1px solid ${C.rule}` }}>
            <p className="text-[10px] font-semibold tracking-widest uppercase mb-1" style={{ color: C.accent }}>{label}</p>
            <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{text}</p>
          </div>
        ))}

        <div className="py-4" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.accent }}>四軸スコア</p>
          {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
            <div key={leftLabel} className="space-y-1 mb-2">
              <div className="flex justify-between text-xs">
                <span style={{ color: C.text }}>{leftLabel} <span className="font-bold" style={{ color: C.accent }}>{leftPct}%</span></span>
                <span style={{ color: C.sub }}>{100 - leftPct}% {rightLabel}</span>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: C.rule }}>
                <div className="h-full rounded-full"
                  style={{ width: `${leftPct}%`, background: `linear-gradient(90deg, #784838, ${C.accent})` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="py-4 flex items-center gap-3" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <span className="text-3xl">{mockSubType.emoji}</span>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-semibold" style={{ color: C.accent }}>サブタイプ</p>
            <div className="flex items-center gap-2">
              <p className="font-semibold text-xs" style={{ color: C.text }}>{mockSubType.name}</p>
              <span className="text-[10px] font-mono" style={{ color: C.sub }}>{mockSubType.code}</span>
            </div>
          </div>
        </div>

        <div className="py-4" style={{ borderBottom: `1px solid ${C.rule}` }}>
          <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.accent }}>相性のいいタイプ</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: C.tag, border: `1px solid ${C.rule}` }}>
              {mockCompatible.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <p className="font-bold text-sm" style={{ color: C.text }}>{mockCompatible.name}</p>
                <span className="text-[10px] font-mono rounded px-1.5"
                  style={{ color: C.accent, border: `1px solid ${C.rule}` }}>{mockCompatible.code}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{mockCompatible.description}</p>
            </div>
          </div>
        </div>

        <div className="pt-4 text-center space-y-3">
          <p className="text-sm font-medium" style={{ color: C.text }}>この診断、どうでしたか？</p>
          <div className="flex justify-center gap-3">{[1,2,3,4,5].map((s) => <span key={s} className="text-3xl" style={{ color: C.rule }}>☆</span>)}</div>
        </div>
      </section>

      <div className="text-center pb-4">
        <a href="/design" className="text-xs hover:opacity-70" style={{ color: C.sub }}>← パターン一覧に戻る</a>
      </div>
    </div>
  )
}
