// Design Pattern D: 「MBTI/16P型」
// ターゲット向け: 16Personalitiesライクな構成。結果がシェアしやすいカード形式。
// スタートは「他の人の結果」をチラ見せして好奇心を煽る。
import { mockType, mockCompatible, mockAxisBars, mockSubType } from '../mock'

export default function DesignD() {
  return (
    <div className="space-y-4 text-sm">
      <div className="text-center py-3 border-b border-luna-border">
        <p className="text-luna-gold text-xs tracking-widest">DESIGN PATTERN D — MBTI / 16P風</p>
      </div>

      {/* ===== スタート画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ スタート画面</p>

        <div className="space-y-6 py-2">
          {/* ヘッダー */}
          <header className="text-center space-y-3 pt-4">
            <p className="text-luna-gold text-[10px] tracking-[0.4em] uppercase">深層欲求タイプ診断</p>
            <h1 className="text-3xl font-bold text-luna-text font-serif-ja leading-snug">
              あなたは12タイプの<br />どれ？
            </h1>
            <p className="text-luna-muted text-xs leading-relaxed">
              MBTIと同じように、恋愛の感性にも「タイプ」がある。<br />
              あなたの深層欲求を4文字で表します。
            </p>
          </header>

          {/* 他ユーザーの結果チラ見せ */}
          <div className="space-y-2">
            <p className="text-luna-muted text-[10px] text-center">— みんなの結果 —</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { emoji:'👑', name:'貴族', code:'LMDS', rarity:8, color:'border-[#f59e0b]/30 bg-[#f59e0b]/5' },
                { emoji:'🐱', name:'ペット', code:'FMDP', rarity:11, color:'border-[#a78bfa]/30 bg-[#a78bfa]/5' },
                { emoji:'🔥', name:'サディスト', code:'LBNP', rarity:6, color:'border-[#f87171]/30 bg-[#f87171]/5' },
                { emoji:'💜', name:'女王様', code:'LMNP', rarity:7, color:'border-[#c084fc]/30 bg-[#c084fc]/5' },
              ].map((t) => (
                <div key={t.code} className={`rounded-xl border ${t.color} p-3 text-center space-y-1`}>
                  <span className="text-2xl">{t.emoji}</span>
                  <p className="text-luna-text text-xs font-bold">{t.name}</p>
                  <p className="text-luna-gold text-[10px] font-mono">{t.code}</p>
                  <p className="text-luna-muted text-[10px]">全体の{t.rarity}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* 年齢確認 */}
          <div className="rounded-xl border border-luna-gold/20 bg-luna-gold/5 px-4 py-2 text-center">
            <p className="text-luna-gold text-xs">⚠️ 本診断は 18歳以上 を対象としています</p>
          </div>

          {/* CTA */}
          <button className="w-full py-4 rounded-2xl font-bold text-luna-bg bg-gold-gradient shadow-[0_0_24px_rgba(201,168,76,0.4)] text-base">
            自分のタイプを知る →
          </button>

          {/* 特徴3点 */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 space-y-3">
            {[
              { icon: '🔍', text: '29問・約3分で完了' },
              { icon: '✨', text: '全体の何%のレアタイプか分かる' },
              { icon: '💞', text: '相性のいいタイプも分かる' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="text-base">{icon}</span>
                <p className="text-luna-muted text-xs">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 結果画面 ===== */}
      <section className="border border-luna-gold/20 rounded-2xl p-4 space-y-4">
        <p className="text-luna-muted text-xs text-center tracking-wider">▼ 結果画面</p>

        <div className="space-y-5">
          {/* 1. シェアカード型メインタイプ */}
          <div className="pt-2">
            <p className="text-luna-gold text-[10px] tracking-[0.3em] uppercase mb-2">診断結果</p>
            {/* シェアを前提とした大きめカード */}
            <div className="rounded-2xl border border-luna-gold/40 overflow-hidden">
              {/* カラーヘッダー */}
              <div className="bg-gradient-to-br from-[#1a0533] via-[#2d0f5c] to-[#1a0533] p-6 text-center space-y-3">
                <p className="text-luna-gold/60 text-[10px] tracking-[0.4em] uppercase">あなたのタイプ</p>
                <div className="text-6xl">{mockType.emoji}</div>
                <div>
                  <div className="flex items-center justify-center gap-2">
                    <h2 className="text-4xl font-bold text-luna-text font-serif-ja">{mockType.name}</h2>
                    <span className="text-luna-gold text-xs font-mono border border-luna-gold/40 rounded px-2 py-0.5 self-end mb-1">{mockType.code}</span>
                  </div>
                  <p className="text-luna-muted text-xs mt-1 italic">「{mockType.detail.tagline}」</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-luna-gold/30 bg-luna-gold/10 px-4 py-1">
                  <span className="text-luna-gold font-bold text-lg">{mockType.rarity}%</span>
                  <span className="text-luna-muted text-xs">の希少タイプ</span>
                </div>
              </div>
              {/* 説明部分 */}
              <div className="bg-luna-card/60 p-5 space-y-3">
                {[
                  { label: '深層欲求', text: mockType.detail.deepDesire },
                  { label: '特徴', text: mockType.detail.features },
                  { label: '関係性', text: mockType.detail.relationship },
                ].map(({ label, text }) => (
                  <div key={label} className="flex gap-3">
                    <span className="text-luna-gold text-[10px] font-semibold pt-0.5 w-16 flex-shrink-0">{label}</span>
                    <p className="text-luna-muted text-xs leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2. 四軸スコア — 16P風バー */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-4">
            <p className="text-luna-gold text-sm font-medium">四軸スコア</p>
            {mockAxisBars.map(({ leftLabel, rightLabel, leftPct }) => (
              <div key={leftLabel} className="space-y-1.5">
                <div className="flex justify-between text-xs text-luna-text">
                  <span className="font-medium">{leftLabel}</span>
                  <span className="font-medium">{rightLabel}</span>
                </div>
                <div className="relative w-full h-4 rounded-full bg-luna-border overflow-hidden flex">
                  <div className="h-full bg-gold-gradient" style={{ width: `${leftPct}%` }} />
                  <div className="h-full bg-[#a78bfa]/30 flex-1" />
                </div>
                <div className="flex justify-between text-[10px] text-luna-muted">
                  <span className="text-luna-gold font-bold">{leftPct}%</span>
                  <span>{100 - leftPct}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* 3. サブタイプ */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 flex items-center gap-3">
            <span className="text-3xl">{mockSubType.emoji}</span>
            <div>
              <p className="text-luna-muted text-[10px] uppercase tracking-wider mb-0.5">サブタイプ</p>
              <div className="flex items-center gap-2">
                <p className="text-luna-text font-semibold">{mockSubType.name}</p>
                <span className="text-luna-muted text-[10px] font-mono">{mockSubType.code}</span>
              </div>
              <p className="text-luna-muted text-xs">{mockSubType.description}</p>
            </div>
          </div>

          {/* 4. 相性タイプ */}
          <div className="rounded-xl border border-luna-gold/20 bg-luna-gold/5 p-4 space-y-2">
            <p className="text-luna-gold text-xs font-medium uppercase tracking-wider">あなたと相性のいいタイプ</p>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl border border-luna-gold/30 bg-luna-gold/10 flex items-center justify-center text-2xl flex-shrink-0">
                {mockCompatible.emoji}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-luna-text font-bold">{mockCompatible.name}</p>
                  <span className="text-luna-gold text-xs font-mono border border-luna-gold/30 rounded px-1.5">{mockCompatible.code}</span>
                </div>
                <p className="text-luna-muted text-xs leading-relaxed">{mockCompatible.description}</p>
              </div>
            </div>
          </div>

          {/* 5. FB */}
          <div className="rounded-xl border border-luna-border bg-luna-card/40 p-4 text-center space-y-3">
            <p className="text-luna-text text-sm font-medium">この診断、どうでしたか？</p>
            <div className="flex justify-center gap-3">
              {[1,2,3,4,5].map((s) => <span key={s} className="text-3xl cursor-pointer">☆</span>)}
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
