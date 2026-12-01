// Design Pattern E: 「占い・星座アプリ風」
// ターゲット向け: 占い・星座アプリの言語を借用。「今夜答えが分かる」神秘系コピー。
// 月・星のモチーフ。結果を「啓示」として演出。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignE() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN E — 占い・星座アプリ風</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-6 py-2">
          {/* 月モチーフヘッダー */}
          <header className="text-center space-y-4 pt-4 relative">
            <div className="relative inline-block">
              <div className="absolute inset-0 rounded-full bg-luna-gold/20 blur-xl scale-150" />
              <p className="text-7xl relative z-10">🌙</p>
            </div>
            <div className="space-y-2">
              <p className="text-luna-gold/70 text-[10px] tracking-[0.5em] uppercase">深層欲求タイプ診断</p>
              <h1 className="text-3xl font-bold text-luna-text font-serif-ja leading-snug">
                深層に眠る<br />あなたの本質
              </h1>
              <p className="text-luna-muted text-xs leading-relaxed px-4">
                星座や血液型と同じように、あなたには<br />
                固有の「欲求タイプ」がある。<br />
                29問が、あなたの深層を照らし出す。
              </p>
            </div>
          </header>

          {/* 星のデコレーション */}
          <div className="flex justify-center gap-6 text-luna-gold/40 text-xs tracking-[1em]">
            <span>✦</span><span>✦</span><span>✦</span><span>✦</span><span>✦</span>
          </div>

          {/* 年齢確認 */}
          <div className="rounded-xl border border-luna-gold/20 bg-luna-gold/5 px-4 py-2 text-center">
            <p className="text-luna-gold text-xs">⚠️ 18歳以上を対象としています</p>
          </div>

          {/* CTA */}
          <div className="text-center space-y-2">
            <button className="w-full py-4 rounded-2xl font-bold text-luna-bg bg-gold-gradient shadow-[0_0_32px_rgba(201,168,76,0.4)] text-base tracking-wide">
              啓示を受ける
            </button>
            <p className="text-luna-muted text-[10px]">約3分 · 無料 · 匿名</p>
          </div>

          {/* 占い風説明 */}
          <div className="space-y-3 px-2">
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-luna-gold">✦</span>
                <p className="text-luna-gold text-xs font-medium">4つの欲求軸</p>
              </div>
              <p className="text-luna-muted text-xs leading-relaxed pl-5">
                主導／服従・精神／肉体・日常／非日常・純粋／倒錯。
                4軸の組み合わせがあなたのタイプを決定する。
              </p>
            </div>
            <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-luna-gold">✦</span>
                <p className="text-luna-gold text-xs font-medium">12の深層タイプ</p>
              </div>
              <p className="text-luna-muted text-xs leading-relaxed pl-5">
                あなたのタイプは12種の中のどれか。
                全体の何%かのレアリティも分かる。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-5 py-2">
          {/* 1. 啓示として演出するメインタイプ */}
          <div className="text-center space-y-1 pb-2">
            <p className="text-luna-gold/60 text-[10px] tracking-[0.5em] uppercase">あなたの深層タイプは</p>
          </div>

          <div className="relative rounded-2xl border border-luna-gold/30 overflow-hidden text-center p-8 space-y-4"
            style={{ background: 'radial-gradient(ellipse at top, #2d0f5c 0%, #0d0117 70%)' }}>
            {/* 背景の星 */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {['top-3 left-8','top-6 right-12','bottom-8 left-16','bottom-4 right-8','top-12 left-1/2'].map((pos, i) => (
                <span key={i} className={`absolute ${pos} text-luna-gold/20 text-xs`}>✦</span>
              ))}
            </div>

            <div className="relative z-10 space-y-3">
              <div className="text-6xl">{mockType.emoji}</div>
              <div className="space-y-1">
                <div className="flex items-center justify-center gap-2">
                  <h2 className="text-4xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
                  <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-2 py-0.5 self-end mb-1">{mockType.code}</span>
                </div>
                <p className="text-luna-gold/80 text-sm italic">「{mockType.detail.tagline}」</p>
              </div>
              <div className="flex justify-center gap-6 text-luna-gold/30 text-xs">
                <span>✦</span><span>✦</span><span>✦</span>
              </div>
              <p className="text-luna-muted text-xs leading-relaxed px-2">{mockType.description}</p>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-luna-gold/30 bg-luna-gold/10 px-4 py-1.5">
                <span className="text-luna-gold text-xs">全体の</span>
                <span className="text-luna-gold font-bold text-base">{mockType.rarity}%</span>
                <span className="text-luna-gold text-xs">の希少タイプ</span>
              </div>
            </div>
          </div>

          {/* 深層解説 */}
          <div className="space-y-2">
            {[
              { label: '深層欲求', icon: '🔮', text: mockType.detail.deepDesire },
              { label: '特徴', icon: '✦', text: mockType.detail.features },
              { label: '関係性', icon: '🌙', text: mockType.detail.relationship },
            ].map(({ label, icon, text }) => (
              <div key={label} className="rounded-xl border border-luna-border bg-luna-card/40 p-4 flex gap-3">
                <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>
                <div>
                  <p className="text-luna-gold text-[10px] font-semibold tracking-wide mb-0.5">{label}</p>
                  <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 2. 四軸スコア */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-luna-gold">✦</span>
              <p className="text-luna-gold text-sm font-medium">欲求軸スコア</p>
            </div>
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-luna-text">{leftLabel} <span className="font-bold text-luna-gold">{leftPct}%</span></span>
                  <span className="text-luna-text"><span className="font-bold text-luna-muted">{100 - leftPct}%</span> {rightLabel}</span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden flex">
                  <div className="h-full bg-gold-gradient" style={{ width: `${leftPct}%` }} />
                  <div className="h-full bg-white/10 flex-1" />
                </div>
              </div>
            ))}
          </div>

          {/* 3. サブタイプ */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 flex gap-3 items-center">
            <span className="text-3xl">{mockSubType.emoji}</span>
            <div>
              <p className="text-luna-muted text-[10px] tracking-wider uppercase mb-0.5">もう一面のあなた（サブタイプ）</p>
              <div className="flex items-center gap-2">
                <p className="text-luna-text font-semibold">{mockSubType.name}</p>
                <span className="text-luna-muted text-[10px] font-mono">{mockSubType.code}</span>
              </div>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="rounded-xl p-5 space-y-3 text-center"
            style={{ background: 'radial-gradient(ellipse at center, #2d0f5c40 0%, transparent 70%)', border: '1px solid rgba(201,168,76,0.2)' }}>
            <p className="text-luna-gold/60 text-[10px] tracking-[0.4em] uppercase">運命の相性タイプ</p>
            <span className="text-5xl">{mockCompatible.emoji}</span>
            <div className="flex items-center justify-center gap-2">
              <p className="text-luna-text font-bold text-lg font-serif-ja">{mockCompatible.name}</p>
              <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-1.5">{mockCompatible.code}</span>
            </div>
            <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
          </div>

          {/* 5. FB */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 text-center space-y-3">
            <p className="text-luna-text text-sm font-medium">啓示はいかがでしたか？</p>
            <div className="flex justify-center gap-3">
              {[1,2,3,4,5].map((s) => <span key={s} className="text-3xl">☆</span>)}
            </div>
          </div>
        </div>
      </section>

      <div className="text-center pb-4">
        <a href="/design" className="text-luna-muted text-xs hover:text-luna-gold">← パターン一覧に戻る</a>
      </div>
    </div>
  )
}
