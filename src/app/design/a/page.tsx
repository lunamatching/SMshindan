// Design Pattern A: 「洗練カード」
// 現状の構造を保ちつつ、情報優先度を視覚的に強化したバージョン
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignA() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN A — 洗練カード</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-6 animate-fade-in">
          {/* ヘッダー */}
          <header className="text-center space-y-3 pt-6">
            <p className="text-luna-gold text-[10px] tracking-[0.4em] uppercase">深層欲求タイプ診断</p>
            <h1 className="text-3xl font-bold text-luna-text font-serif-ja leading-tight">
              あなたの真の姿は<br />どれ？
            </h1>
            <p className="text-luna-muted text-xs leading-relaxed">
              4つの欲求軸・29問で、あなたの深層パターンを<br />12タイプに分類します
            </p>
          </header>

          {/* タイプ絵文字プレビュー */}
          <div className="flex justify-center gap-2 flex-wrap opacity-60">
            {['👑','🐾','🌙','💜','⚡','🔥','🎩','🐱','✨','🔗','🌸','💫'].map((e) => (
              <span key={e} className="text-2xl">{e}</span>
            ))}
          </div>

          {/* 年齢確認 */}
          <div className="rounded-xl border border-luna-gold/20 bg-luna-gold/5 px-4 py-2.5 text-center">
            <p className="text-luna-gold text-xs">⚠️ 本診断は 18歳以上 を対象としています</p>
          </div>

          {/* CTA */}
          <button className="block w-full py-4 rounded-2xl text-center font-semibold text-luna-bg bg-gold-gradient shadow-[0_0_24px_rgba(201,168,76,0.4)] text-base">
            診断スタート →
          </button>

          {/* 説明カード */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-2">
            <p className="text-luna-gold text-xs font-medium">あなたのタイプ、知ってる？</p>
            <p className="text-luna-muted text-xs leading-relaxed">
              MBTIや性格診断と同じように、恋愛の感性にも「タイプ」がある。
              4つの軸と29問で、あなただけの欲求パターンを12タイプに分類します。
              「なんとなく感じていたこと」が、言葉になって見えてくるかも。
            </p>
            <p className="text-luna-muted text-xs">診断は無料・匿名です。</p>
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-5">
          {/* 1. メインタイプ */}
          <div className="pt-2 space-y-2">
            <p className="text-luna-gold text-[10px] tracking-[0.3em] uppercase">診断結果</p>
            <div className="relative rounded-2xl p-7 border border-luna-gold/30 overflow-hidden bg-type-l">
              <div className="absolute inset-0 bg-gradient-to-br from-luna-gold/5 to-transparent pointer-events-none" />
              <div className="text-5xl mb-3">{mockType.emoji}</div>
              <div className="flex items-end gap-2 mb-2">
                <h2 className="text-4xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
                <span className="text-luna-gold text-sm font-mono border border-luna-gold/30 rounded px-2 py-0.5 mb-1">{mockType.code}</span>
              </div>
              <p className="text-luna-gold/90 text-sm italic mb-4">「{mockType.detail.tagline}」</p>
              <div className="space-y-2.5">
                {[
                  { label: '深層欲求', text: mockType.detail.deepDesire },
                  { label: '特徴', text: mockType.detail.features },
                  { label: '関係性', text: mockType.detail.relationship },
                ].map(({ label, text }) => (
                  <div key={label}>
                    <p className="text-luna-gold text-[10px] font-semibold tracking-wide mb-0.5">{label}</p>
                    <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4">
                <span className="inline-block bg-luna-gold/10 border border-luna-gold/30 rounded-full px-4 py-1 text-luna-gold text-xs">
                  全体の {mockType.rarity}%
                </span>
              </div>
            </div>
          </div>

          {/* 2. 四軸スコア */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-4">
            <p className="text-luna-gold text-sm font-medium">四軸スコア</p>
            <div className="space-y-4">
              {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
                <div key={leftLabel} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-luna-text font-medium">{leftLabel} <span className="font-bold">{leftPct}%</span></span>
                    <span className="text-luna-text font-medium"><span className="font-bold">{100 - leftPct}%</span> {rightLabel}</span>
                  </div>
                  <div className="w-full h-3 rounded-full overflow-hidden flex">
                    <div className="h-full bg-gold-gradient" style={{ width: `${leftPct}%` }} />
                    <div className="h-full bg-white/15 flex-1" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. サブタイプ */}
          <div className="rounded-xl p-4 border border-luna-border bg-luna-card/60">
            <p className="text-luna-muted text-[10px] tracking-widest uppercase mb-2">サブタイプ / {mockSubType.code}</p>
            <div className="flex items-center gap-3">
              <span className="text-3xl">{mockSubType.emoji}</span>
              <div>
                <p className="text-luna-text font-semibold">{mockSubType.name}</p>
                <p className="text-luna-muted text-xs">{mockSubType.description}</p>
              </div>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="rounded-xl border border-luna-gold/20 bg-luna-gold/5 p-5 space-y-3">
            <p className="text-luna-gold text-sm font-medium">あなたと相性のいいタイプ</p>
            <div className="flex items-start gap-4">
              <span className="text-4xl">{mockCompatible.emoji}</span>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-luna-text font-semibold">{mockCompatible.name}</p>
                  <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-1.5">{mockCompatible.code}</span>
                </div>
                <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
              </div>
            </div>
          </div>

          {/* 5. フィードバック（モック） */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-3">
            <p className="text-luna-text text-sm font-medium">この診断、どうでしたか？</p>
            <p className="text-luna-muted text-xs">あなたの評価が診断の改善に役立ちます</p>
            <div className="flex justify-center gap-3">
              {[1,2,3,4,5].map((s) => <span key={s} className="text-3xl">☆</span>)}
            </div>
            <div className="flex justify-between text-[10px] text-luna-muted px-1">
              <span>いまいち</span><span>とても良い</span>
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
