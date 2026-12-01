// Design Pattern C: 「エディトリアル／雑誌風」
// 余白多め・ナンバリング・タイポグラフィ重視・ミニマル
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignC() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN C — エディトリアル</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-8 py-4">
          {/* ヘッダー — 左揃えエディトリアル */}
          <header className="space-y-4 pt-4">
            <p className="text-luna-gold text-[10px] tracking-[0.5em] uppercase border-b border-luna-gold/20 pb-2">
              深層欲求タイプ診断
            </p>
            <h1 className="text-5xl font-bold text-luna-text font-serif-ja leading-[1.1]">
              あなたの<br />真の姿は<br />どれ？
            </h1>
            <p className="text-luna-muted text-sm leading-relaxed max-w-xs">
              MBTIと同じように、恋愛にも「タイプ」がある。
              4軸・29問で解析する。
            </p>
          </header>

          {/* 数字で魅せる */}
          <div className="grid grid-cols-3 gap-px bg-luna-border rounded-xl overflow-hidden">
            {[
              { n: '12', label: 'タイプ' },
              { n: '4', label: '欲求軸' },
              { n: '29', label: '設問' },
            ].map(({ n, label }) => (
              <div key={label} className="bg-luna-card/60 p-4 text-center space-y-0.5">
                <p className="text-luna-gold text-3xl font-bold font-serif-ja">{n}</p>
                <p className="text-luna-muted text-[10px] tracking-widest uppercase">{label}</p>
              </div>
            ))}
          </div>

          {/* 年齢確認 */}
          <div className="flex items-center gap-2 px-1">
            <div className="w-1 h-8 bg-luna-gold/40 rounded-full flex-shrink-0" />
            <p className="text-luna-muted text-xs leading-relaxed">本診断は 18歳以上 を対象としています</p>
          </div>

          {/* CTA */}
          <button className="w-full py-4 rounded-2xl font-bold text-luna-bg bg-gold-gradient text-base tracking-wide">
            診断スタート
          </button>

          {/* 3つの特徴 */}
          <div className="space-y-4">
            {[
              { num: '01', text: '自分のタイプを4文字で知る' },
              { num: '02', text: '全体の何%のレアさかがわかる' },
              { num: '03', text: '相性のいいタイプもわかる' },
            ].map(({ num, text }) => (
              <div key={num} className="flex items-start gap-4">
                <span className="text-luna-gold/40 text-xs font-mono font-bold">{num}</span>
                <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-8 py-2">
          {/* 1. メインタイプ — 大胆なタイポ */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2 border-b border-luna-border pb-2">
              <span className="text-luna-gold/40 text-xs font-mono">01</span>
              <p className="text-luna-gold text-xs tracking-widest uppercase">診断結果</p>
            </div>

            <div className="space-y-2">
              <div className="text-6xl">{mockType.emoji}</div>
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <h2 className="text-5xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
                  <span className="text-luna-gold text-sm font-mono border border-luna-gold/30 rounded px-2 py-0.5 self-end">{mockType.code}</span>
                </div>
                <p className="text-luna-muted text-xs italic">「{mockType.detail.tagline}」</p>
              </div>
            </div>

            <div className="rounded-xl bg-luna-card/40 border border-luna-border p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-luna-muted text-xs">レアリティ</span>
                <span className="text-luna-gold font-bold text-2xl">{mockType.rarity}<span className="text-sm font-normal">%</span></span>
              </div>
              <div className="w-full h-1 bg-luna-border rounded-full overflow-hidden">
                <div className="h-full bg-gold-gradient rounded-full" style={{ width: `${mockType.rarity * 5}%` }} />
              </div>
              <p className="text-luna-muted text-[10px]">全体の {mockType.rarity}% に属する希少タイプ</p>
            </div>

            <div className="space-y-3 pl-4 border-l border-luna-gold/20">
              {[
                { label: '深層欲求', text: mockType.detail.deepDesire },
                { label: '特徴', text: mockType.detail.features },
                { label: '関係性', text: mockType.detail.relationship },
              ].map(({ label, text }) => (
                <div key={label} className="space-y-0.5">
                  <p className="text-luna-gold text-[10px] font-semibold tracking-wide uppercase">{label}</p>
                  <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. 四軸スコア */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-luna-border pb-2">
              <span className="text-luna-gold/40 text-xs font-mono">02</span>
              <p className="text-luna-gold text-xs tracking-widest uppercase">四軸スコア</p>
            </div>
            <div className="space-y-5">
              {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
                <div key={leftLabel} className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-luna-text">{leftLabel}</span>
                    <span className="text-luna-text">{rightLabel}</span>
                  </div>
                  <div className="relative w-full h-1 bg-luna-border rounded-full overflow-hidden">
                    <div className="absolute left-0 h-full bg-gold-gradient rounded-full" style={{ width: `${leftPct}%` }} />
                  </div>
                  <div className="flex justify-between text-[10px] text-luna-muted">
                    <span className="font-bold text-luna-gold">{leftPct}%</span>
                    <span>{100 - leftPct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. サブタイプ */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-luna-border pb-2">
              <span className="text-luna-gold/40 text-xs font-mono">03</span>
              <p className="text-luna-gold text-xs tracking-widest uppercase">サブタイプ</p>
            </div>
            <div className="flex items-center gap-3 pl-2">
              <span className="text-4xl">{mockSubType.emoji}</span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-luna-text font-semibold">{mockSubType.name}</p>
                  <span className="text-luna-muted text-[10px] font-mono">{mockSubType.code}</span>
                </div>
                <p className="text-luna-muted text-xs">{mockSubType.description}</p>
              </div>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-luna-border pb-2">
              <span className="text-luna-gold/40 text-xs font-mono">04</span>
              <p className="text-luna-gold text-xs tracking-widest uppercase">相性のいいタイプ</p>
            </div>
            <div className="flex items-start gap-4 pl-2">
              <span className="text-5xl">{mockCompatible.emoji}</span>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <p className="text-luna-text font-bold text-lg font-serif-ja">{mockCompatible.name}</p>
                  <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-1.5">{mockCompatible.code}</span>
                </div>
                <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
              </div>
            </div>
          </div>

          {/* 5. フィードバック */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 border-b border-luna-border pb-2">
              <span className="text-luna-gold/40 text-xs font-mono">05</span>
              <p className="text-luna-gold text-xs tracking-widest uppercase">フィードバック</p>
            </div>
            <div className="pl-2 space-y-3">
              <p className="text-luna-muted text-xs">この診断はいかがでしたか？</p>
              <div className="flex gap-3">
                {[1,2,3,4,5].map((s) => <span key={s} className="text-2xl">☆</span>)}
              </div>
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
