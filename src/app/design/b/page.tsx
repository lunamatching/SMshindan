// Design Pattern B: 「ヒーロー全面型」
// タイプ名を画面の主役に。大きな視覚インパクト、SNS映え重視
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignB() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN B — ヒーロー全面型</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-0">
          {/* フルヒーローヘッダー */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a0533] to-luna-bg p-8 text-center space-y-5">
            {/* 背景グロー */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-luna-gold/10 rounded-full blur-3xl pointer-events-none" />
            <p className="text-luna-gold text-[10px] tracking-[0.5em] uppercase relative z-10">深層欲求タイプ診断</p>
            <div className="relative z-10">
              <p className="text-7xl mb-4">🌙</p>
              <h1 className="text-4xl font-bold text-luna-text font-serif-ja leading-tight mb-3">
                あなたの<br /><span className="shimmer">真の姿</span>は？
              </h1>
              <p className="text-luna-muted text-xs leading-relaxed">
                29問・4軸で解析する深層欲求診断<br />12タイプの中から、あなただけの答えを
              </p>
            </div>
            <div className="relative z-10 space-y-2">
              <div className="rounded-lg border border-luna-gold/20 bg-luna-gold/5 px-3 py-2">
                <p className="text-luna-gold text-[10px]">⚠️ 18歳以上を対象としています</p>
              </div>
              <button className="block w-full py-4 rounded-2xl font-bold text-luna-bg bg-gold-gradient shadow-[0_0_32px_rgba(201,168,76,0.5)] text-base">
                いますぐ診断する
              </button>
            </div>
          </div>

          {/* タイププレビューグリッド */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              { emoji: '👑', name: '貴族', code: 'LMDS' },
              { emoji: '🎩', name: '執事', code: 'FMDS' },
              { emoji: '💜', name: '女王様', code: 'LMNP' },
              { emoji: '🐱', name: 'ペット', code: 'FMDP' },
              { emoji: '🔥', name: 'サディスト', code: 'LBNP' },
              { emoji: '💫', name: 'マゾヒスト', code: 'FBNP' },
            ].map((t) => (
              <div key={t.code} className="rounded-xl border border-luna-border bg-luna-card/40 p-3 text-center space-y-1">
                <span className="text-2xl">{t.emoji}</span>
                <p className="text-luna-text text-xs font-medium">{t.name}</p>
                <p className="text-luna-gold text-[10px] font-mono">{t.code}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-luna-muted text-[10px] mt-2">全12タイプ — メニューから一覧を見る</p>

          {/* ミニ説明 */}
          <div className="mt-4 px-2 space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-luna-gold text-base mt-0.5">✦</span>
              <p className="text-luna-muted text-xs leading-relaxed">MBTIみたいに、恋愛感性にも「タイプ」がある</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-luna-gold text-base mt-0.5">✦</span>
              <p className="text-luna-muted text-xs leading-relaxed">全体の何%のレアタイプかもわかる</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-luna-gold text-base mt-0.5">✦</span>
              <p className="text-luna-muted text-xs leading-relaxed">診断は無料・匿名、約3分</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-4">
          {/* 1. フルヒーロー型メインタイプ */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a0533] to-luna-bg">
            <div className="absolute inset-0 bg-gradient-to-br from-luna-gold/10 to-transparent pointer-events-none" />
            <div className="absolute top-4 right-4">
              <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded-lg px-2.5 py-1 bg-luna-bg/60">{mockType.code}</span>
            </div>
            <div className="p-8 text-center space-y-3 relative z-10">
              <p className="text-luna-gold text-[10px] tracking-[0.4em] uppercase">あなたのタイプ</p>
              <div className="text-7xl">{mockType.emoji}</div>
              <h2 className="text-5xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
              <p className="text-luna-gold/80 text-sm italic">「{mockType.detail.tagline}」</p>
              <div className="inline-flex items-center gap-2 bg-luna-gold/10 border border-luna-gold/30 rounded-full px-5 py-1.5">
                <span className="text-luna-gold font-bold text-lg">{mockType.rarity}%</span>
                <span className="text-luna-muted text-xs">のレアタイプ</span>
              </div>
            </div>
            {/* 詳細 */}
            <div className="px-6 pb-6 space-y-3 relative z-10">
              {[
                { label: '深層欲求', text: mockType.detail.deepDesire },
                { label: '特徴', text: mockType.detail.features },
                { label: '関係性', text: mockType.detail.relationship },
              ].map(({ label, text }) => (
                <div key={label} className="rounded-lg bg-luna-bg/40 border border-luna-border p-3 space-y-0.5">
                  <p className="text-luna-gold text-[10px] font-semibold tracking-wide">{label}</p>
                  <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. 四軸スコア */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-3">
            <p className="text-luna-gold text-sm font-medium">四軸スコア</p>
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-luna-text font-bold">{leftLabel} {leftPct}%</span>
                  <span className="text-luna-text font-bold">{100 - leftPct}% {rightLabel}</span>
                </div>
                <div className="w-full h-2.5 rounded-full overflow-hidden flex">
                  <div className="h-full bg-gold-gradient" style={{ width: `${leftPct}%` }} />
                  <div className="h-full bg-white/10 flex-1" />
                </div>
              </div>
            ))}
          </div>

          {/* 3. サブタイプ */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4">
            <p className="text-luna-muted text-[10px] tracking-widest uppercase mb-2">サブタイプ</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{mockSubType.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-luna-text font-semibold">{mockSubType.name}</p>
                  <span className="text-luna-muted text-[10px] font-mono border border-luna-border rounded px-1">{mockSubType.code}</span>
                </div>
                <p className="text-luna-muted text-xs mt-0.5">{mockSubType.description}</p>
              </div>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="rounded-xl border border-luna-gold/30 bg-gradient-to-br from-luna-gold/10 to-transparent p-5">
            <p className="text-luna-gold text-sm font-medium mb-3">相性のいいタイプ</p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-luna-gold/20 border border-luna-gold/40 flex items-center justify-center text-3xl flex-shrink-0">
                {mockCompatible.emoji}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-luna-text font-bold text-base">{mockCompatible.name}</p>
                  <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-1.5">{mockCompatible.code}</span>
                </div>
                <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
              </div>
            </div>
          </div>

          {/* 5. フィードバック */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-3 text-center">
            <p className="text-luna-text font-medium">この診断、どうでしたか？</p>
            <div className="flex justify-center gap-4">
              {[1,2,3,4,5].map((s) => <span key={s} className="text-3xl">☆</span>)}
            </div>
            <p className="text-luna-muted text-xs">☆3以上でシェアボタンが表示されます</p>
          </div>
        </div>
      </section>

      <div className="text-center pb-4">
        <a href="/design" className="text-luna-muted text-xs hover:text-luna-gold">← パターン一覧に戻る</a>
      </div>
    </div>
  )
}
