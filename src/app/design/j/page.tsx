// Design Pattern J: くすみモーヴ — タイポグラフィ型
// テキストの大きさで情報を語る。カード枠なし、余白と文字サイズのみで構成。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

const C = {
  bg: '#f7f4f9',
  rule: '#c8b8d8',
  accent: '#7040b8',
  gold: '#9a7840',
  text: '#201535',
  muted: '#5a3880',
  sub: '#a090b0',
  light: '#ece8f5',
}

export default function DesignJ() {
  return (
    <div className="space-y-4 text-sm" style={{ color: C.text, background: C.bg }}>
      <div className="text-center py-3" style={{ borderBottom: `1px solid ${C.rule}` }}>
        <p className="text-xs tracking-widest" style={{ color: C.gold }}>DESIGN PATTERN J — タイポグラフィ型</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="rounded-2xl px-5 py-6 space-y-0"
        style={{ background: C.bg, border: `1px solid ${C.rule}` }}>
        <p className="text-xs text-center tracking-wider mb-6" style={{ color: C.sub }}>▼ スタート画面</p>

        {/* Huge emoji */}
        <div className="text-center mb-4">
          <p style={{ fontSize: '6rem', lineHeight: 1 }}>✨</p>
        </div>

        {/* Massive title */}
        <div className="mb-6">
          <p className="text-[10px] tracking-[0.5em] uppercase mb-2" style={{ color: C.gold }}>深層欲求タイプ診断</p>
          <h1 style={{ fontSize: '2.8rem', fontWeight: 800, lineHeight: 1.1 }} className="font-serif-ja" >
            あなたの<br />真の姿は？
          </h1>
        </div>

        {/* Minimal desc */}
        <p className="text-sm leading-relaxed mb-6" style={{ color: C.muted }}>
          MBTIと同じように、欲求にも「タイプ」がある。<br />
          4軸・29問で、あなただけの答えを。
        </p>

        {/* Divider */}
        <div className="mb-5" style={{ height: 1, background: C.rule }} />

        {/* Emoji — no boxes, inline */}
        <div className="flex gap-3 justify-center mb-5 text-2xl">
          {['👑','🎩','💜','🐱','🔥','🌙','✨','💫'].map((e) => <span key={e}>{e}</span>)}
        </div>

        <p className="text-xs text-center mb-5" style={{ color: C.sub }}>⚠️ 18歳以上を対象としています</p>

        {/* Outline button — not solid */}
        <button className="w-full py-4 rounded-2xl font-bold text-base"
          style={{ border: `2px solid ${C.accent}`, color: C.accent, background: 'transparent' }}>
          診断スタート →
        </button>

        <div className="mt-4 space-y-1">
          {['MBTIと同じように、欲求にも「タイプ」がある', '全体の何%のレアリティか分かる', '相性のいいタイプも分かる'].map((t) => (
            <p key={t} className="text-xs text-center" style={{ color: C.sub }}>— {t} —</p>
          ))}
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="rounded-2xl px-5 py-6 space-y-0"
        style={{ background: C.bg, border: `1px solid ${C.rule}` }}>
        <p className="text-xs text-center tracking-wider mb-6" style={{ color: C.sub }}>▼ 結果画面</p>

        {/* Type — typography hero */}
        <div className="mb-6">
          <p className="text-[10px] tracking-[0.5em] uppercase mb-3" style={{ color: C.gold }}>あなたのタイプ</p>
          <p className="text-6xl mb-3">{mockType.emoji}</p>
          <div className="flex items-end gap-3 mb-1 flex-wrap">
            <h2 style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1 }} className="font-serif-ja">
              {mockType.name}
            </h2>
            <span className="text-sm font-mono pb-1" style={{ color: C.accent }}>{mockType.code}</span>
          </div>
          <p className="text-base italic mb-3" style={{ color: C.muted }}>「{mockType.detail.tagline}」</p>
          <p className="text-sm" style={{ color: C.sub }}>
            全体の <strong style={{ color: C.accent, fontSize: '1.5rem' }}>{mockType.rarity}%</strong> の希少タイプ
          </p>
        </div>

        <div className="mb-6" style={{ height: 1, background: C.rule }} />

        {/* Detail — no cards, just text */}
        <div className="space-y-4 mb-6">
          {[{ label: '深層欲求', text: mockType.detail.deepDesire }, { label: '特徴', text: mockType.detail.features }, { label: '関係性', text: mockType.detail.relationship }].map(({ label, text }) => (
            <div key={label}>
              <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: C.accent }}>{label}</p>
              <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{text}</p>
            </div>
          ))}
        </div>

        <div className="mb-6" style={{ height: 1, background: C.rule }} />

        {/* Axis — numbers only, compact */}
        <div className="mb-6">
          <p className="text-[10px] tracking-widest uppercase font-bold mb-3" style={{ color: C.accent }}>四軸スコア</p>
          <div className="space-y-2">
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="flex items-center gap-3">
                <span className="text-lg font-bold font-mono w-8 text-right shrink-0" style={{ color: C.accent }}>{leftPct}</span>
                <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: C.rule }}>
                  <div className="h-full rounded-full" style={{ width: `${leftPct}%`, background: C.accent }} />
                </div>
                <span className="text-[10px] shrink-0" style={{ color: C.sub }}>{leftLabel}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6" style={{ height: 1, background: C.rule }} />

        {/* Sub + Compatible — inline text */}
        <div className="mb-6 space-y-3">
          <div>
            <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: C.sub }}>サブタイプ</p>
            <p className="text-base" style={{ color: C.text }}>
              {mockSubType.emoji} <strong>{mockSubType.name}</strong>
              <span className="text-xs font-mono ml-2" style={{ color: C.sub }}>{mockSubType.code}</span>
            </p>
          </div>
          <div>
            <p className="text-[10px] tracking-widest uppercase font-bold mb-1" style={{ color: C.sub }}>相性のいいタイプ</p>
            <p className="text-base mb-1" style={{ color: C.text }}>
              {mockCompatible.emoji} <strong>{mockCompatible.name}</strong>
              <span className="text-xs font-mono ml-2" style={{ color: C.sub }}>{mockCompatible.code}</span>
            </p>
            <p className="text-xs" style={{ color: C.muted }}>{mockCompatible.description}</p>
          </div>
        </div>

        <div className="mb-6" style={{ height: 1, background: C.rule }} />

        <div className="text-center space-y-3">
          <p className="text-sm" style={{ color: C.text }}>この診断、どうでしたか？</p>
          <div className="flex justify-center gap-3">{[1,2,3,4,5].map((s) => <span key={s} className="text-3xl" style={{ color: C.rule }}>☆</span>)}</div>
        </div>
      </section>

      <div className="text-center pb-4">
        <a href="/design" className="text-xs hover:opacity-70" style={{ color: C.sub }}>← パターン一覧に戻る</a>
      </div>
    </div>
  )
}
