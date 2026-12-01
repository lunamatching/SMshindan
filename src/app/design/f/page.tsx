// Design Pattern F: 「グラスモーフィズム × ローズ」
// 全く違う方向性①: 薄紫〜ピンク系のグラデ背景にガラス質カード。
// キュート寄り、インスタネイティブ世代向け。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignF() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN F — グラスモーフィズム × ローズ</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-[#e8a5b4]/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-6 py-2"
          style={{ background: 'linear-gradient(160deg, #1a0533 0%, #2d1040 40%, #1a0f1f 100%)', borderRadius: '16px', padding: '24px 16px' }}>

          {/* ヘッダー */}
          <header className="text-center space-y-3">
            <div className="relative inline-block">
              <div className="absolute inset-0 rounded-full blur-2xl"
                style={{ background: 'radial-gradient(circle, rgba(232,165,180,0.3) 0%, transparent 70%)' }} />
              <p className="text-5xl relative z-10">💜</p>
            </div>
            <p className="text-[10px] tracking-[0.5em] uppercase" style={{ color: '#e8a5b4' }}>
              深層欲求タイプ診断
            </p>
            <h1 className="text-3xl font-bold text-luna-text font-serif-ja leading-snug">
              あなたの<br />
              <span style={{ background: 'linear-gradient(90deg, #e8a5b4, #c9a84c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                本当の姿
              </span>
              は？
            </h1>
            <p className="text-luna-muted text-xs leading-relaxed">
              恋愛の感性にも「タイプ」がある。<br />
              4軸・29問で、あなただけの答えを。
            </p>
          </header>

          {/* グラスカードのタイププレビュー */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { emoji:'👑', name:'貴族' },
              { emoji:'💜', name:'女王様' },
              { emoji:'🌙', name:'夜の主' },
              { emoji:'🎩', name:'執事' },
              { emoji:'🐱', name:'ペット' },
              { emoji:'✨', name:'夜の従者' },
            ].map((t) => (
              <div key={t.name}
                className="rounded-xl text-center p-3 space-y-1"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(232,165,180,0.15)',
                  backdropFilter: 'blur(8px)',
                }}>
                <span className="text-xl">{t.emoji}</span>
                <p className="text-luna-muted text-[10px]">{t.name}</p>
              </div>
            ))}
          </div>

          {/* 年齢確認 */}
          <div className="rounded-xl px-4 py-2 text-center"
            style={{ background: 'rgba(232,165,180,0.08)', border: '1px solid rgba(232,165,180,0.2)' }}>
            <p className="text-xs" style={{ color: '#e8a5b4' }}>⚠️ 18歳以上を対象としています</p>
          </div>

          {/* CTA */}
          <button className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: 'linear-gradient(135deg, #c9a84c 0%, #e8a5b4 50%, #c9a84c 100%)' }}>
            診断スタート
          </button>

          {/* ミニ説明 */}
          <div className="rounded-xl p-4 space-y-2"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-luna-text text-xs font-medium">MBTIが好きなあなたへ</p>
            <p className="text-luna-muted text-xs leading-relaxed">
              MBTIと同じように、恋愛の感性にも固有のタイプがある。
              「なんとなく感じていたこと」が4文字で見えてくるかも。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-[#e8a5b4]/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-4 py-2"
          style={{ background: 'linear-gradient(160deg, #1a0533 0%, #2d1040 50%, #1a0f1f 100%)', borderRadius: '16px', padding: '20px 16px' }}>

          {/* 1. メインタイプ — グラスカード */}
          <div className="text-center space-y-1 pt-2">
            <p className="text-[10px] tracking-[0.5em] uppercase" style={{ color: '#e8a5b4' }}>あなたのタイプ</p>
          </div>

          <div className="rounded-2xl p-6 text-center space-y-3"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(232,165,180,0.25)',
              backdropFilter: 'blur(12px)',
            }}>
            <div className="text-6xl">{mockType.emoji}</div>
            <div className="flex items-end justify-center gap-2">
              <h2 className="text-4xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
              <span className="text-xs font-mono rounded px-2 py-0.5 mb-1"
                style={{ color: '#e8a5b4', border: '1px solid rgba(232,165,180,0.35)' }}>
                {mockType.code}
              </span>
            </div>
            <p className="text-xs italic" style={{ color: '#e8a5b4' }}>「{mockType.detail.tagline}」</p>
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1"
              style={{ background: 'rgba(232,165,180,0.12)', border: '1px solid rgba(232,165,180,0.25)' }}>
              <span className="font-bold text-lg" style={{ color: '#e8a5b4' }}>{mockType.rarity}%</span>
              <span className="text-luna-muted text-xs">の希少タイプ</span>
            </div>
          </div>

          {/* 詳細 */}
          <div className="space-y-2">
            {[
              { label: '深層欲求', text: mockType.detail.deepDesire },
              { label: '特徴', text: mockType.detail.features },
              { label: '関係性', text: mockType.detail.relationship },
            ].map(({ label, text }) => (
              <div key={label} className="rounded-xl p-3 space-y-0.5"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <p className="text-[10px] font-semibold tracking-wide" style={{ color: '#e8a5b4' }}>{label}</p>
                <p className="text-xs leading-relaxed" style={{ color: 'rgba(255,255,255,0.72)' }}>{text}</p>
              </div>
            ))}
          </div>

          {/* 2. 四軸スコア */}
          <div className="rounded-xl p-4 space-y-4"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(232,165,180,0.15)' }}>
            <p className="text-xs font-medium" style={{ color: '#e8a5b4' }}>四軸スコア</p>
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="space-y-1">
                <div className="flex justify-between text-xs text-luna-text">
                  <span>{leftLabel} <span className="font-bold" style={{ color: '#e8a5b4' }}>{leftPct}%</span></span>
                  <span><span className="text-luna-muted">{100 - leftPct}%</span> {rightLabel}</span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden flex"
                  style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="h-full rounded-full"
                    style={{ width: `${leftPct}%`, background: 'linear-gradient(90deg, #c9a84c, #e8a5b4)' }} />
                </div>
              </div>
            ))}
          </div>

          {/* 3. サブ */}
          <div className="rounded-xl p-3 flex items-center gap-3"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <span className="text-3xl">{mockSubType.emoji}</span>
            <div>
              <p className="text-luna-muted text-[10px] uppercase tracking-wider mb-0.5">サブタイプ</p>
              <div className="flex items-center gap-1.5">
                <p className="text-luna-text font-semibold text-xs">{mockSubType.name}</p>
                <span className="text-luna-muted text-[10px] font-mono">{mockSubType.code}</span>
              </div>
            </div>
          </div>

          {/* 4. 相性 */}
          <div className="rounded-xl p-4 space-y-3 text-center"
            style={{ background: 'rgba(232,165,180,0.06)', border: '1px solid rgba(232,165,180,0.2)' }}>
            <p className="text-[10px] tracking-widest uppercase" style={{ color: '#e8a5b4' }}>相性のいいタイプ</p>
            <span className="text-4xl">{mockCompatible.emoji}</span>
            <div className="flex items-center justify-center gap-2">
              <p className="text-luna-text font-bold">{mockCompatible.name}</p>
              <span className="text-xs font-mono rounded px-1.5 py-0.5"
                style={{ color: '#e8a5b4', border: '1px solid rgba(232,165,180,0.3)' }}>
                {mockCompatible.code}
              </span>
            </div>
            <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
          </div>

          {/* 5. FB */}
          <div className="rounded-xl p-4 text-center space-y-3"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p className="text-luna-text text-sm font-medium">この診断、どうでしたか？</p>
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
