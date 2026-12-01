// Design Pattern I: くすみセージ — ステップ番号型
// 01/02/03の章立て。スタートはHow it worksスタイル、結果は章ごとの縦スクロール。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

const C = {
  bg: '#f2f7f3',
  card: '#e4ede7',
  border: '#a8c8b5',
  borderLight: '#c8dece',
  accent: '#527a62',
  text: '#1a3025',
  muted: '#4a6858',
  sub: '#849890',
  tag: '#daeede',
}

export default function DesignI() {
  return (
    <div className="space-y-4 text-sm" style={{ color: C.text }}>
      <div className="text-center py-3" style={{ borderBottom: `1px solid ${C.borderLight}` }}>
        <p className="text-xs tracking-widest" style={{ color: C.accent }}>DESIGN PATTERN I — ステップ番号型</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="rounded-2xl p-5 space-y-5"
        style={{ background: C.bg, border: `1px solid ${C.borderLight}` }}>
        <p className="text-xs text-center tracking-wider" style={{ color: C.sub }}>▼ スタート画面</p>

        {/* Hero */}
        <div className="text-center space-y-2">
          <p className="text-6xl">🌿</p>
          <h1 className="text-3xl font-bold font-serif-ja leading-snug" style={{ color: C.text }}>
            深層欲求タイプ診断
          </h1>
          <p className="text-xs" style={{ color: C.muted }}>4軸・29問・12タイプ</p>
        </div>

        {/* How it works — numbered steps */}
        <div className="space-y-1">
          <p className="text-[10px] tracking-widest uppercase font-semibold mb-3" style={{ color: C.accent }}>診断の流れ</p>
          {[
            { n: '01', icon: '📋', title: '29問に答える', desc: 'シナリオベースの質問。直感で答えてOK。' },
            { n: '02', icon: '🧮', title: '4軸でスコア算出', desc: '支配/服従・顕示/内省など4軸で分析。' },
            { n: '03', icon: '💎', title: '12タイプ判定', desc: 'タイプ名・希少度・相性タイプが分かる。' },
          ].map(({ n, icon, title, desc }) => (
            <div key={n} className="flex items-start gap-3 p-3 rounded-xl"
              style={{ background: C.card, border: `1px solid ${C.borderLight}` }}>
              <p className="text-lg font-bold font-mono leading-none pt-0.5 w-8 shrink-0" style={{ color: C.accent }}>{n}</p>
              <div>
                <p className="font-semibold text-xs" style={{ color: C.text }}>{icon} {title}</p>
                <p className="text-xs mt-0.5" style={{ color: C.muted }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Type preview */}
        <div>
          <p className="text-[10px] tracking-widest uppercase font-semibold mb-2" style={{ color: C.accent }}>タイプ一例</p>
          <div className="flex flex-wrap gap-2">
            {['👑','🎩','💜','🐱','🔥','🌙','✨','💫'].map((e) => (
              <span key={e} className="text-xl w-9 h-9 flex items-center justify-center rounded-full"
                style={{ background: C.tag, border: `1px solid ${C.border}` }}>{e}</span>
            ))}
          </div>
        </div>

        <p className="text-xs text-center" style={{ color: C.sub }}>⚠️ 18歳以上を対象としています</p>

        <button className="w-full py-4 rounded-2xl font-bold text-white text-base"
          style={{ background: `linear-gradient(135deg, #3d6a50 0%, ${C.accent} 100%)`, boxShadow: `0 4px 16px rgba(82,122,98,0.25)` }}>
          STEP 01 へ進む →
        </button>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="rounded-2xl p-5 space-y-0"
        style={{ background: C.bg, border: `1px solid ${C.borderLight}` }}>
        <p className="text-xs text-center tracking-wider mb-4" style={{ color: C.sub }}>▼ 結果画面</p>

        {/* Chapter 01 — タイプ */}
        <div className="pb-5 mb-5" style={{ borderBottom: `1px solid ${C.borderLight}` }}>
          <p className="text-xs font-bold font-mono mb-3" style={{ color: C.accent }}>01 — タイプ判定</p>
          <div className="flex items-center gap-4">
            <p className="text-5xl">{mockType.emoji}</p>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-2xl font-bold font-serif-ja" style={{ color: C.text }}>{mockType.name}</h2>
                <span className="text-[10px] font-mono rounded-full px-2 py-0.5"
                  style={{ color: C.accent, background: C.tag, border: `1px solid ${C.border}` }}>{mockType.code}</span>
              </div>
              <p className="text-xs italic mb-1" style={{ color: C.muted }}>「{mockType.detail.tagline}」</p>
              <div className="inline-flex items-center gap-1 rounded-full px-3 py-0.5"
                style={{ background: C.tag, border: `1px solid ${C.border}` }}>
                <span className="font-bold text-sm" style={{ color: C.accent }}>{mockType.rarity}%</span>
                <span className="text-[10px]" style={{ color: C.muted }}>の希少タイプ</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter 02 — 深層分析 */}
        <div className="pb-5 mb-5 space-y-2" style={{ borderBottom: `1px solid ${C.borderLight}` }}>
          <p className="text-xs font-bold font-mono mb-3" style={{ color: C.accent }}>02 — 深層分析</p>
          {[{ label: '深層欲求', text: mockType.detail.deepDesire }, { label: '特徴', text: mockType.detail.features }, { label: '関係性', text: mockType.detail.relationship }].map(({ label, text }) => (
            <div key={label}>
              <p className="text-[10px] font-semibold tracking-wide mb-0.5" style={{ color: C.muted }}>{label}</p>
              <p className="text-xs leading-relaxed" style={{ color: C.text }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Chapter 03 — 四軸スコア */}
        <div className="pb-5 mb-5 space-y-2" style={{ borderBottom: `1px solid ${C.borderLight}` }}>
          <p className="text-xs font-bold font-mono mb-3" style={{ color: C.accent }}>03 — 四軸スコア</p>
          {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
            <div key={leftLabel} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span style={{ color: C.text }}>{leftLabel} <span className="font-bold" style={{ color: C.accent }}>{leftPct}%</span></span>
                <span style={{ color: C.sub }}>{100 - leftPct}% {rightLabel}</span>
              </div>
              <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: C.borderLight }}>
                <div className="h-full rounded-full"
                  style={{ width: `${leftPct}%`, background: `linear-gradient(90deg, #3d6a50, ${C.accent})` }} />
              </div>
            </div>
          ))}
        </div>

        {/* Chapter 04 — サブ＋相性 */}
        <div className="pb-5 mb-5 space-y-3" style={{ borderBottom: `1px solid ${C.borderLight}` }}>
          <p className="text-xs font-bold font-mono mb-3" style={{ color: C.accent }}>04 — サブタイプ &amp; 相性</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{mockSubType.emoji}</span>
            <div>
              <p className="text-[10px]" style={{ color: C.sub }}>サブタイプ</p>
              <p className="font-semibold text-xs" style={{ color: C.text }}>{mockSubType.name} <span style={{ color: C.sub }} className="font-mono">{mockSubType.code}</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{mockCompatible.emoji}</span>
            <div>
              <p className="text-[10px]" style={{ color: C.sub }}>相性のいいタイプ</p>
              <p className="font-semibold text-xs" style={{ color: C.text }}>{mockCompatible.name} <span style={{ color: C.sub }} className="font-mono">{mockCompatible.code}</span></p>
              <p className="text-xs" style={{ color: C.muted }}>{mockCompatible.description}</p>
            </div>
          </div>
        </div>

        <div className="text-center space-y-3 pt-1">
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
