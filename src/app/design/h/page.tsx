// Design Pattern H: くすみブルー — ダッシュボード型
// 統計カードが先頭に来るデータ重視レイアウト。結果も横グリッドで情報を並列表示。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

const C = {
  bg: '#f3f4fb',
  card: '#e6e9f5',
  border: '#b8bede',
  accent: '#5260a0',
  text: '#1a2040',
  muted: '#5a6395',
  sub: '#9498b8',
}

export default function DesignH() {
  return (
    <div className="space-y-4 text-sm" style={{ color: C.text }}>
      <div className="text-center py-3" style={{ borderBottom: `1px solid ${C.border}` }}>
        <p className="text-xs tracking-widest" style={{ color: C.accent }}>DESIGN PATTERN H — ダッシュボード型</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="rounded-2xl p-5 space-y-4"
        style={{ background: C.bg, border: `1px solid ${C.border}` }}>
        <p className="text-xs text-center tracking-wider" style={{ color: C.sub }}>▼ スタート画面</p>

        {/* Stats grid — first thing user sees */}
        <div className="grid grid-cols-3 gap-2">
          {[['4', '軸', '欲求の軸'], ['29', '問', '質問数'], ['12', 'type', 'タイプ数']].map(([num, unit, label]) => (
            <div key={label} className="rounded-2xl p-3 text-center"
              style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <p className="text-3xl font-bold font-mono leading-none" style={{ color: C.accent }}>{num}</p>
              <p className="text-[10px] font-semibold mt-0.5" style={{ color: C.accent }}>{unit}</p>
              <p className="text-[9px] mt-1" style={{ color: C.sub }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Title */}
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.4em] uppercase" style={{ color: C.accent }}>深層欲求タイプ診断</p>
          <h1 className="text-3xl font-bold font-serif-ja leading-snug" style={{ color: C.text }}>
            あなたの深層欲求タイプを<br />診断します
          </h1>
          <p className="text-xs leading-relaxed pt-1" style={{ color: C.muted }}>
            MBTIと同じように、欲求にも「タイプ」がある。<br />
            全体の何%のレアリティか・相性も分かる。
          </p>
        </div>

        {/* Emoji type preview */}
        <div className="grid grid-cols-4 gap-2">
          {['👑','🎩','💜','🐱','🔥','🌙','✨','💫'].map((e) => (
            <div key={e} className="rounded-xl p-2 text-center text-xl"
              style={{ background: C.card, border: `1px solid ${C.border}` }}>{e}</div>
          ))}
        </div>

        <p className="text-center text-xs" style={{ color: C.sub }}>⚠️ 18歳以上を対象としています</p>

        <button className="w-full py-4 rounded-2xl font-bold text-white text-base"
          style={{ background: `linear-gradient(135deg, #3d4a82 0%, ${C.accent} 100%)`, boxShadow: `0 4px 16px rgba(82,96,160,0.25)` }}>
          診断スタート →
        </button>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="rounded-2xl p-5 space-y-4"
        style={{ background: C.bg, border: `1px solid ${C.border}` }}>
        <p className="text-xs text-center tracking-wider" style={{ color: C.sub }}>▼ 結果画面</p>

        {/* Hero: emoji + name side by side */}
        <div className="rounded-2xl p-5 flex items-center gap-4"
          style={{ background: `linear-gradient(135deg, #4a5898 0%, #3d4a82 100%)` }}>
          <p className="text-6xl flex-shrink-0">{mockType.emoji}</p>
          <div className="min-w-0">
            <p className="text-[10px] tracking-widest uppercase" style={{ color: '#c0c8e8' }}>あなたのタイプ</p>
            <h2 className="text-3xl font-bold font-serif-ja text-white leading-tight">{mockType.name}</h2>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <span className="text-xs font-mono rounded px-2 py-0.5"
                style={{ color: '#c0c8e8', border: '1px solid rgba(192,200,232,0.4)' }}>{mockType.code}</span>
              <span className="text-xs" style={{ color: '#c0c8e8' }}>上位 <strong className="text-white">{mockType.rarity}%</strong> の希少タイプ</span>
            </div>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-center text-sm italic" style={{ color: C.muted }}>「{mockType.detail.tagline}」</p>

        {/* 3-col info grid */}
        <div className="grid grid-cols-1 gap-2">
          {[{ label: '深層欲求', text: mockType.detail.deepDesire }, { label: '特徴', text: mockType.detail.features }, { label: '関係性', text: mockType.detail.relationship }].map(({ label, text }) => (
            <div key={label} className="rounded-xl p-3 flex gap-3"
              style={{ background: C.card, border: `1px solid ${C.border}` }}>
              <p className="text-[10px] font-bold tracking-widest uppercase w-12 shrink-0 pt-0.5" style={{ color: C.accent }}>{label}</p>
              <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Axis — number-first layout */}
        <div className="rounded-xl p-4 space-y-2"
          style={{ background: C.card, border: `1px solid ${C.border}` }}>
          <p className="text-xs font-medium mb-3" style={{ color: C.accent }}>四軸スコア</p>
          {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
            <div key={leftLabel} className="flex items-center gap-3">
              <p className="text-xl font-bold font-mono w-10 text-right shrink-0" style={{ color: C.accent }}>{leftPct}</p>
              <div className="flex-1 space-y-0.5">
                <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: C.border }}>
                  <div className="h-full rounded-full"
                    style={{ width: `${leftPct}%`, background: `linear-gradient(90deg, #8890c8, ${C.accent})` }} />
                </div>
                <div className="flex justify-between text-[9px]" style={{ color: C.sub }}>
                  <span>{leftLabel}</span><span>{rightLabel}</span>
                </div>
              </div>
              <p className="text-xs w-6 shrink-0" style={{ color: C.sub }}>{100-leftPct}</p>
            </div>
          ))}
        </div>

        {/* Sub + Compatible in 2-col */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl p-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <p className="text-[10px] uppercase tracking-wider mb-1" style={{ color: C.sub }}>サブタイプ</p>
            <p className="text-2xl mb-1">{mockSubType.emoji}</p>
            <p className="font-semibold text-xs" style={{ color: C.text }}>{mockSubType.name}</p>
            <p className="text-[10px] font-mono" style={{ color: C.sub }}>{mockSubType.code}</p>
          </div>
          <div className="rounded-xl p-3" style={{ background: C.card, border: `1px solid ${C.border}` }}>
            <p className="text-[10px] uppercase tracking-wider mb-1" style={{ color: C.sub }}>相性タイプ</p>
            <p className="text-2xl mb-1">{mockCompatible.emoji}</p>
            <p className="font-semibold text-xs" style={{ color: C.text }}>{mockCompatible.name}</p>
            <p className="text-[10px] font-mono" style={{ color: C.sub }}>{mockCompatible.code}</p>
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
