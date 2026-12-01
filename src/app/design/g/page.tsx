// Design Pattern G: 「タイポグラフィ × モノクローム」
// 全く違う方向性②: テキストの大きさ・重さだけで語る。
// 色はほぼ白×黒×ゴールドのみ。アート誌・ファッション誌感。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignG() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN G — タイポグラフィ × モノクローム</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-0 py-4">
          {/* 極端に大きいタイポ */}
          <div className="space-y-0 pt-4 pb-8 border-b border-luna-border">
            <p className="text-luna-gold text-[9px] tracking-[0.6em] uppercase mb-4">深層欲求タイプ診断</p>
            <h1 className="font-bold text-luna-text font-serif-ja leading-[0.95]" style={{ fontSize: 'clamp(52px, 14vw, 72px)' }}>
              あなた<br />の真の<br />姿は？
            </h1>
          </div>

          <div className="py-6 space-y-6">
            {/* ファクト */}
            <div className="flex items-baseline gap-4">
              <span className="text-luna-gold font-bold" style={{ fontSize: '56px', lineHeight: 1 }}>12</span>
              <div>
                <p className="text-luna-text text-xs font-medium">タイプの深層欲求</p>
                <p className="text-luna-muted text-[10px]">あなたはどれ？</p>
              </div>
            </div>
            <div className="flex items-baseline gap-4 border-t border-luna-border pt-4">
              <span className="text-luna-muted font-bold" style={{ fontSize: '56px', lineHeight: 1 }}>29</span>
              <div>
                <p className="text-luna-text text-xs font-medium">問の設問</p>
                <p className="text-luna-muted text-[10px]">約3分で完了</p>
              </div>
            </div>
            <div className="flex items-baseline gap-4 border-t border-luna-border pt-4">
              <span className="text-luna-muted font-bold" style={{ fontSize: '56px', lineHeight: 1 }}>4</span>
              <div>
                <p className="text-luna-text text-xs font-medium">つの欲求軸</p>
                <p className="text-luna-muted text-[10px]">MBTIのように4文字で表現</p>
              </div>
            </div>
          </div>

          {/* 年齢確認 — 細いライン */}
          <div className="border-t border-luna-border pt-4 pb-4">
            <p className="text-luna-muted text-[10px]">本診断は 18歳以上 を対象としています</p>
          </div>

          {/* CTA — 大胆な全幅ボタン */}
          <button className="w-full py-5 rounded-none font-bold text-luna-bg bg-gold-gradient text-lg tracking-widest"
            style={{ borderRadius: '4px' }}>
            DIAGNOSE
          </button>

          <p className="text-luna-muted text-[10px] pt-3">無料・匿名</p>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-0 py-2">
          {/* 1. タイポ重視のメインタイプ */}
          <div className="py-6 border-b border-luna-border space-y-2">
            <p className="text-luna-gold text-[9px] tracking-[0.5em] uppercase">RESULT</p>
            <div>
              <p className="text-luna-muted text-xs font-mono mb-1">{mockType.code}</p>
              <h2 className="font-bold text-luna-text font-serif-ja leading-[0.9]"
                style={{ fontSize: 'clamp(60px, 16vw, 80px)' }}>
                {mockType.name}
              </h2>
            </div>
            <p className="text-luna-muted text-xs italic pt-1">「{mockType.detail.tagline}」</p>
            <div className="flex items-center gap-3 pt-2">
              <span className="text-6xl">{mockType.emoji}</span>
              <div>
                <p className="text-luna-gold font-bold text-3xl">{mockType.rarity}<span className="text-lg">%</span></p>
                <p className="text-luna-muted text-[10px]">全体の{mockType.rarity}%</p>
              </div>
            </div>
          </div>

          {/* 詳細 — 細い仕切り */}
          <div className="py-5 border-b border-luna-border space-y-4">
            {[
              { label: 'DESIRE', text: mockType.detail.deepDesire },
              { label: 'FEATURE', text: mockType.detail.features },
              { label: 'RELATION', text: mockType.detail.relationship },
            ].map(({ label, text }) => (
              <div key={label} className="space-y-0.5">
                <p className="text-luna-gold text-[9px] font-mono tracking-[0.3em]">{label}</p>
                <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          {/* 2. 四軸スコア — 極細バー */}
          <div className="py-5 border-b border-luna-border space-y-4">
            <p className="text-luna-gold text-[9px] font-mono tracking-[0.3em]">AXIS SCORES</p>
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="space-y-1.5">
                <div className="flex justify-between text-[10px]">
                  <span className="text-luna-text font-medium">{leftLabel}</span>
                  <span className="text-luna-muted">{rightLabel}</span>
                </div>
                <div className="relative w-full h-[2px] bg-luna-border">
                  <div className="absolute left-0 top-0 h-full bg-luna-gold"
                    style={{ width: `${leftPct}%` }} />
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-luna-gold font-bold">{leftPct}%</span>
                  <span className="text-luna-muted">{100 - leftPct}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* 3. サブタイプ */}
          <div className="py-5 border-b border-luna-border">
            <p className="text-luna-gold text-[9px] font-mono tracking-[0.3em] mb-2">SUB TYPE</p>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{mockSubType.emoji}</span>
              <div>
                <p className="text-luna-muted text-[10px] font-mono">{mockSubType.code}</p>
                <p className="text-luna-text font-bold text-lg font-serif-ja">{mockSubType.name}</p>
              </div>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="py-5 border-b border-luna-border">
            <p className="text-luna-gold text-[9px] font-mono tracking-[0.3em] mb-3">COMPATIBLE TYPE</p>
            <div className="flex items-start gap-4">
              <span className="text-5xl">{mockCompatible.emoji}</span>
              <div className="space-y-0.5">
                <p className="text-luna-muted text-[10px] font-mono">{mockCompatible.code}</p>
                <p className="text-luna-text font-bold text-2xl font-serif-ja">{mockCompatible.name}</p>
                <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
              </div>
            </div>
          </div>

          {/* 5. フィードバック */}
          <div className="py-5 space-y-3">
            <p className="text-luna-gold text-[9px] font-mono tracking-[0.3em]">FEEDBACK</p>
            <p className="text-luna-muted text-xs">この診断はいかがでしたか？</p>
            <div className="flex gap-3">
              {[1,2,3,4,5].map((s) => <span key={s} className="text-2xl">☆</span>)}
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
