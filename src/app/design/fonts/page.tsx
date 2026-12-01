import { Shippori_Mincho, Cormorant_Garamond, Zen_Old_Mincho, Cinzel } from 'next/font/google'

const shippori = Shippori_Mincho({ subsets: ['latin'], weight: ['400', '500', '700', '800'], variable: '--font-shippori' })
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700'], style: ['normal', 'italic'], variable: '--font-cormorant' })
const zenOld = Zen_Old_Mincho({ subsets: ['latin'], weight: ['400', '700', '900'], variable: '--font-zen' })
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '600', '700', '900'], variable: '--font-cinzel' })

const C = { bg: '#f7f4f9', border: '#c8b8d8', accent: '#7040b8', text: '#201535', muted: '#5a4570', tag: '#e8e0f0', gold: '#9a7840' }

export default function FontPreview() {
  return (
    <div style={{ color: C.text, background: C.bg }} className={`${shippori.variable} ${cormorant.variable} ${zenOld.variable} ${cinzel.variable} space-y-10 py-6 -mx-4`}>

      {/* Option A */}
      <section className="rounded-2xl mx-2 p-6 space-y-4" style={{ border: `1px solid ${C.border}` }}>
        <div style={{ fontFamily: 'var(--font-cormorant)', color: C.gold, letterSpacing: '0.3em', fontSize: 14 }}>OPTION A — ラグジュアリー系</div>

        <div style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: 16, letterSpacing: '0.2em', color: C.muted }}>DEEP TYPE DIAGNOSIS</div>
        <h1 style={{ fontFamily: 'var(--font-shippori)', fontWeight: 800, fontSize: 42, lineHeight: 1.2 }}>薔薇貴族</h1>
        <div style={{ fontFamily: 'var(--font-cormorant)', fontWeight: 600, fontSize: 34, letterSpacing: '0.15em', color: C.accent }}>LMDS</div>

        <p style={{ fontFamily: 'var(--font-shippori)', fontWeight: 600, fontSize: 18, lineHeight: 1.5, color: C.muted }}>
          日常から夜まで、愛と敬意に満ちた奉仕を享受する。<br />
          あなたは相手の心を支配しながらも、品位を失わない稀有な存在です。
        </p>

        <div style={{ fontFamily: 'var(--font-cormorant)', fontSize: 15, letterSpacing: '0.3em', color: C.muted }}>RARITY · LEAD · MENTAL · DAY · STRAIGHT</div>

        <div className="rounded-xl px-4 py-3" style={{ background: C.tag, fontFamily: 'var(--font-shippori)', fontWeight: 600, fontSize: 17 }}>
          タグ：支配者気質 / 知性派 / 日常支配
        </div>
      </section>

      {/* Option C */}
      <section className="rounded-2xl mx-2 p-6 space-y-4" style={{ border: `1px solid ${C.border}` }}>
        <div style={{ fontFamily: 'var(--font-cinzel)', color: C.gold, letterSpacing: '0.3em', fontSize: 13 }}>OPTION C — 神秘系</div>

        <div style={{ fontFamily: 'var(--font-cinzel)', fontSize: 13, letterSpacing: '0.3em', color: C.muted }}>DEEP TYPE DIAGNOSIS</div>
        <h1 style={{ fontFamily: 'var(--font-zen)', fontWeight: 900, fontSize: 42, lineHeight: 1.2 }}>薔薇貴族</h1>
        <div style={{ fontFamily: 'var(--font-cinzel)', fontWeight: 700, fontSize: 30, letterSpacing: '0.2em', color: C.accent }}>LMDS</div>

        <p style={{ fontFamily: 'var(--font-zen)', fontWeight: 700, fontSize: 18, lineHeight: 1.5, color: C.muted }}>
          日常から夜まで、愛と敬意に満ちた奉仕を享受する。<br />
          あなたは相手の心を支配しながらも、品位を失わない稀有な存在です。
        </p>

        <div style={{ fontFamily: 'var(--font-cinzel)', fontSize: 13, letterSpacing: '0.3em', color: C.muted }}>RARITY · LEAD · MENTAL · DAY · STRAIGHT</div>

        <div className="rounded-xl px-4 py-3" style={{ background: C.tag, fontFamily: 'var(--font-zen)', fontWeight: 700, fontSize: 17 }}>
          タグ：支配者気質 / 知性派 / 日常支配
        </div>
      </section>

    </div>
  )
}
