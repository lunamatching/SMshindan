'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { diagnosisTypes } from '@/data/types'
import { TYPE_IMAGES } from '@/lib/typeImages'

const COMPAT_TEXT: Record<string, string> = {
  LMDS: '最も相性が良いのは「菫執事(FMDS)」。あなたの細かな意図を汲み取り、日常の全方位から支えてくれる相手との出会いが、最高の安らぎをもたらします。',
  LMDP: '最も相性が良いのは「純真ペット(FMDP)」。人間であることを辞め、あなたのルールの中で生きることに喜びを感じる相手と、運命的な共依存関係を築けます。',
  LMNS: '最も相性が良いのは「月下美人の従者(FMNS)」。普段は自立している相手が、あなたの前だけで見せる「落差」と「心酔」が、あなたの支配欲を最大に満たします。',
  LMNP: '最も相性が良いのは「倒錯ナイト(FMNP)」。強い負荷や儀式を通じて、あなたの支配の深淵に触れたいと願う相手と、密度の高い時間を共有できます。',
  LBNS: '最も相性が良いのは「甘やかな受け手(FBNS)」。あなたのリードを素直に受け入れ、全身で快楽を表現してくれる相手と、幸福度の高い夜を過ごせます。',
  LBNP: '最も相性が良いのは「ハーモニー・マゾ(FBNP)」。あなたの衝撃を栄養に変え、さらなる刺激を渇望する相手こそが、あなたの本能を全開放させてくれます。',
  FMDS: '最も相性が良いのは「薔薇貴族(LMDS)」。あなたの献身を気品高く受け止め、必要としてくれる相手に仕えることで、あなたの人生は完成されます。',
  FMDP: '最も相性が良いのは「飼い主さん(LMDP)」。あなたのすべてを管理し、モノとして慈しんでくれる相手との出会いが、あなたを自由（＝責任からの解放）にしてくれます。',
  FMNS: '最も相性が良いのは「満月の主(LMNS)」。あなたの自立心を優しく、かつ力強く解除し、最高の快感へと誘ってくれる相手との出会いが理想的です。',
  FMNP: '最も相性が良いのは「戯れクイーン(LMNP)」。あなたの精神を徹底的に見抜き、支配の美学を持って導いてくれる相手こそが、あなたの渇望を満たします。',
  FBNS: '最も相性が良いのは「情熱の攻め手(LBNS)」。あなたの反応を楽しみ、確かな熱量でリードしてくれる相手と、嘘のない愛の時間を共有できます。',
  FBNP: '最も相性が良いのは「アーティスト・サド(LBNP)」。あなたの耐久力を正しく理解し、容赦ない刺激で未知の絶頂へ連れて行ってくれる相手こそが、真の理解者となります。',
}

const AXES = [
  {
    axis: 'LF',
    title: '第1軸：Lead or Follow',
    subtitle: '主導権を握りたいか握られたいか',
    leftLabel: 'L｜Lead',
    rightLabel: 'F｜Follow',
    leftColor: 'text-[#686fa1]',
    rightColor: 'text-[#a1688b]',
    leftDesc: '関係性の中でリードすること、コントロールすることに喜びを感じる。相手の反応に責任を持ち、場の空気を作ることに長けている。',
    rightDesc: '相手に委ねること、導かれることに安心と喜びを感じる。信頼できる相手に身を任せることで深い解放感を得る。',
    note: '',
  },
  {
    axis: 'MB',
    title: '第2軸：Mental or Body',
    subtitle: '精神重視か肉体重視か',
    leftLabel: 'M｜Mental',
    rightLabel: 'B｜Body',
    leftColor: 'text-[#3a3d9c]',
    rightColor: 'text-[#9c3a4d]',
    leftDesc: '精神的なつながり、信頼関係、心の支配や服従に主な喜びを見出す。プレイよりも関係性そのものに深い意味を感じる。',
    rightDesc: '身体的な感覚、直接的な刺激、フィジカルな表現を通じて欲求を満たす。感覚そのものがコミュニケーションの手段となる。',
    note: '',
  },
  {
    axis: 'DN',
    title: '第3軸：Day or Night',
    subtitle: '日常からかプレイの時だけか',
    leftLabel: 'D｜Day',
    rightLabel: 'N｜Night',
    leftColor: 'text-[#81abc7]',
    rightColor: 'text-[#4d0c25]',
    leftDesc: '日常生活の中でも支配/服従の関係性を継続させたい。24時間365日、あるいは日常の延長線上に関係性を置く。',
    rightDesc: 'プレイや特別な場面でのみ関係性が発動する。日常と非日常をはっきり切り分け、特別な時間として楽しむ。',
    note: '',
  },
  {
    axis: 'SP',
    title: '第4軸：Straight or Perversion',
    subtitle: 'ストレートか倒錯か',
    leftLabel: 'S｜Straight',
    rightLabel: 'P｜Perversion',
    leftColor: 'text-[#36649c]',
    rightColor: 'text-[#9c3681]',
    leftDesc: 'ストレートな愛情表現と感覚的な喜びを大切にする。複雑な縛りや道具よりも、自然で純粋な快楽のやりとりを好む。',
    rightDesc: '通常の性的文脈を超えた刺激や、フェティシズム的な要素に強い魅力を感じる。非日常的・逸脱的な行為が快楽の源泉となる。',
    note: '',
  },
]

function getAxisLabels(code: string) {
  const [lf, mb, dn, sp] = code.split('')
  return [
    lf === 'L' ? 'Lead' : 'Follow',
    mb === 'M' ? 'Mental' : 'Body',
    dn === 'D' ? 'Day' : 'Night',
    sp === 'S' ? 'Straight' : 'Perversion',
  ]
}

interface UserResult {
  typeCode: string
  tags: string[]
  isSwitcher: boolean
}

// タイプコードから各軸の文字を返す (例: 'LMDS' → ['L','M','D','S'])
function getAxisLetters(code: string): string[] {
  return code.split('')
}

function cleanTypeText(text: string): string {
  return text
    .replace(/^あなたは[^。]+。\n*/, '')
    .replace(/^- /gm, '')
    .replace(/あなたにとって/g, 'このタイプにとって')
    .replace(/あなたにしか/g, 'このタイプにしか')
    .replace(/あなたの/g, 'その')
    .replace(/あなたは/g, '')
    .replace(/あなたが/g, '')
    .replace(/あなたを/g, '')
    .replace(/あなたと/g, '')
    .replace(/あなたには/g, '')
    .replace(/あなたに/g, '')
    .replace(/^、/gm, '')
    .replace(/普段の、/g, '普段は、')
    .replace(/日常の、/g, '日常は、')
    .trim()
}

const GLOW_STYLE: React.CSSProperties = {
  boxShadow: '0 0 10px 2px rgba(154,120,64,0.5)',
  border: '1px solid rgba(154,120,64,0.8)',
}

export default function HamburgerMenu() {
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState<'axes' | 'types' | 'fetish'>('axes')
  const [expanded, setExpanded] = useState<Set<string>>(new Set())
  const [userResult, setUserResult] = useState<UserResult | null>(null)

  useEffect(() => {
    if (!open) return
    try {
      const raw = localStorage.getItem('smshindan_result')
      if (raw) setUserResult(JSON.parse(raw))
    } catch {}
  }, [open])

  const toggleExpand = (code: string) => {
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(code) ? next.delete(code) : next.add(code)
      return next
    })
  }
  const [highlight, setHighlight] = useState<string | null>(null)
  const [openedViaNav, setOpenedViaNav] = useState(false)
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  // URLパラメータでメニューを自動オープン
  useEffect(() => {
    const menu = searchParams.get('menu')
    const hl = searchParams.get('highlight')
    if (menu === 'axes') {
      setTab('axes')
      setOpen(true)
      setOpenedViaNav(true)
    } else if (menu === 'types') {
      setTab('types')
      setHighlight(hl)
      setOpen(true)
      setOpenedViaNav(true)
    } else if (menu === 'fetish') {
      setTab('fetish')
      setOpen(true)
      setOpenedViaNav(true)
    }
  }, [searchParams])

  const handleClose = () => {
    setOpen(false)
    setHighlight(null)
    if (openedViaNav) {
      setOpenedViaNav(false)
      const params = new URLSearchParams(searchParams.toString())
      params.delete('menu')
      params.delete('highlight')
      const query = params.toString()
      router.replace(pathname + (query ? `?${query}` : ''))
    }
  }

  // ハイライトタイプへスクロール
  useEffect(() => {
    if (open && highlight) {
      setTimeout(() => {
        document.getElementById(highlight)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 150)
    }
  }, [open, highlight])

  // スクロールロック
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  const lTypes = diagnosisTypes.filter((t) => t.code.startsWith('L'))
  const fTypes = diagnosisTypes.filter((t) => t.code.startsWith('F'))

  return (
    <>
      {/* ハンバーガーボタン */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 right-4 z-40 w-16 h-16 flex flex-col justify-center items-center gap-[7px] rounded-xl bg-luna-card/90 border border-luna-border backdrop-blur-sm hover:border-luna-gold/50 transition-all duration-200 shadow-lg"
        aria-label="メニューを開く"
      >
        <span className="w-7 h-[2px] bg-luna-text/80 rounded-full" />
        <span className="w-7 h-[2px] bg-luna-text/80 rounded-full" />
        <span className="w-7 h-[2px] bg-luna-text/80 rounded-full" />
      </button>

      {/* フルスクリーンメニューオーバーレイ */}
      {open && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-luna-bg"
        >
          <div className="max-w-lg mx-auto px-1 pt-5 pb-16">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-6 sticky top-0 py-3 z-10 bg-luna-bg">
              <p className="text-luna-gold text-sm tracking-[0.25em] uppercase font-medium">診断について</p>
              <button
                onClick={handleClose}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-luna-border text-luna-muted text-lg hover:text-luna-text hover:border-luna-gold/40 transition-all duration-200"
                aria-label="閉じる"
              >
                ✕
              </button>
            </div>

            {/* タブ */}
            <div className="flex gap-2 border-b border-luna-border mb-6">
              {[
                { key: 'axes', label: '四軸の説明' },
                { key: 'fetish', label: 'タグ一覧' },
                { key: 'types', label: '全タイプ一覧' },
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setTab(key as 'axes' | 'types' | 'fetish')}
                  className={`px-4 py-2 text-base font-medium rounded-t-lg border border-b-0 transition-colors ${
                    tab === key
                      ? 'border-luna-gold/40 bg-luna-card/60 text-luna-gold'
                      : 'border-luna-border bg-transparent text-luna-muted hover:text-luna-text'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* ===== 四軸の説明 ===== */}
            {tab === 'axes' && (
              <div className="space-y-4 animate-fade-in">
                <p className="text-luna-muted text-base leading-relaxed text-center">
                  あなたのディープタイプは、4つの軸それぞれの傾向を組み合わせて決まります。
                </p>
                <p className="text-luna-muted text-base leading-relaxed text-center">
                  相性は、第1軸（役割）だけが自分と逆で、残り3つの軸（価値観）がすべて一致する人がベストです。
                </p>
                <div className="h-6" />
                <div className="space-y-7">
                {AXES.map((ax) => (
                  <section key={ax.axis} className="rounded-xl border border-luna-border bg-luna-card/40 p-5 space-y-4">
                    <div>
                        <h2 className="font-bold text-2xl" style={{ color: '#9a7840' }}>{ax.title}</h2>
                      <p className="text-luna-muted text-base">{ax.subtitle}</p>
                    </div>
                    {(() => {
                      const axisIdx = ['LF','MB','DN','SP'].indexOf(ax.axis)
                      const userLetter = userResult ? getAxisLetters(userResult.typeCode)[axisIdx] : null
                      const leftLetter = ax.axis[0]
                      const rightLetter = ax.axis[1]
                      const leftGlow = userLetter === leftLetter
                      const rightGlow = userLetter === rightLetter
                      return (
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-lg bg-luna-bg/50 border border-luna-border p-2 space-y-1 transition-all duration-300"
                            style={leftGlow ? GLOW_STYLE : undefined}>
                            <p className={`text-base font-semibold font-cormorant ${ax.leftColor}`}>{ax.leftLabel}</p>
                            <p className="text-luna-muted text-sm leading-relaxed">{ax.leftDesc}</p>
                          </div>
                          <div className="rounded-lg bg-luna-bg/50 border border-luna-border p-2 space-y-1 transition-all duration-300"
                            style={rightGlow ? GLOW_STYLE : undefined}>
                            <p className={`text-base font-semibold font-cormorant ${ax.rightColor}`}>{ax.rightLabel}</p>
                            <p className="text-luna-muted text-sm leading-relaxed">{ax.rightDesc}</p>
                          </div>
                        </div>
                      )
                    })()}
                    {ax.note && (
                      <div className="rounded-lg bg-luna-gold/5 border border-luna-gold/20 p-3">
                        <p className="text-luna-muted text-base leading-relaxed">{ax.note}</p>
                      </div>
                    )}
                  </section>
                ))}
                </div>
              </div>
            )}

            {/* ===== フェティッシュタグ ===== */}
            {tab === 'fetish' && (
              <div className="space-y-8 animate-fade-in">
                {/* スイッチャー */}
                <section className="space-y-4">
                  <p className="text-base font-semibold tracking-wider pb-1 border-b" style={{ color: '#7040b8', borderColor: 'rgba(112,64,184,0.3)' }}>スイッチャー</p>
                  <div className="rounded-xl p-4 transition-all duration-300"
                    style={{ background: 'rgba(112,64,184,0.07)', ...(userResult?.isSwitcher ? GLOW_STYLE : { border: '1px solid rgba(112,64,184,0.25)' }) }}>
                    <p className="text-luna-muted text-base leading-relaxed">相手やその日の気分によって、主導する側と服従する側を自由に切り替えられる人の名称です。支配する快楽と、委ねる快楽をどちらも味わいたいという、多面的で好奇心旺盛なタイプです。</p>
                  </div>
                </section>

                {/* 道具系 */}
                <section className="space-y-4">
                  <p className="text-base font-semibold tracking-wider pb-1 border-b" style={{ color: '#9a7840', borderColor: 'rgba(154,120,64,0.3)' }}>道具系：シチュエーションを彩るスパイス</p>
                  {[
                    { tag: '縄・鞭', desc: '「縛られる安心感」や「弾けるような刺激」を演出する、SMの王道アイテムに惹かれる感性。道具が持つ独特の機能美や、それを使うことで生まれる非日常的な緊張感に、ワクワクする好奇心を隠し持っています。' },
                    { tag: 'レザー・ラテックス', desc: '肌に吸い付くような質感や、特有の光沢、香りに強く惹かれるタイプです。身に纏うだけで自分が別人に変わるような「変身願望」や、無機質な素材越しに感じる相手の体温に、フェティッシュな魅力を感じます。' },
                    { tag: 'SMグッズ', desc: 'アイマスクや拘束具など、本格的なガジェットを見ているだけでドキドキする収集家気質。道具を介することで、普段の自分では言えない「わがまま」や「服従」を表現できる、魔法のアイテムとして捉えています。' },
                  ].map(({ tag, desc }) => {
                    const isUserTag = userResult?.tags.includes(tag)
                    return (
                      <div key={tag} className="rounded-xl p-4 space-y-1.5 transition-all duration-300"
                        style={{ background: 'rgba(154,120,64,0.07)', ...(isUserTag ? GLOW_STYLE : { border: '1px solid rgba(154,120,64,0.25)' }) }}>
                        <p className="text-base font-semibold" style={{ color: '#9a7840' }}>{tag}</p>
                        <p className="text-luna-muted text-base leading-relaxed">{desc}</p>
                      </div>
                    )
                  })}
                </section>

                {/* 人体系 */}
                <section className="space-y-4">
                  <p className="text-base font-semibold tracking-wider pb-1 border-b" style={{ color: '#8a4060', borderColor: 'rgba(180,80,110,0.3)' }}>人体系：本能に刻まれた愛着</p>
                  {[
                    { tag: '体液', desc: '汗や唾液など、生きている証である「生っぽさ」に深く惹かれる本能的な気質。潔癖さを超えて、相手のすべてを自分の中に受け入れたい、あるいは自分のすべてを捧げたいという、深い独占欲の表れです。' },
                    { tag: '匂い', desc: '相手の首筋や肌から香る、その人だけの匂いに異常なほど安心や興奮を覚えるタイプ。嗅覚という理屈を通さない感覚で相手を求めており、動物的で嘘のない、本能的な結びつきを大切にするロマンチストです。' },
                    { tag: 'ボディパーツ', desc: '足首、手首、うなじなど、特定の部位に宿る美しさに執着する「パーツ愛好家」。全体像よりも「その一点」を愛でることで、相手をより深く、細部まで理解したいという繊細なこだわりを持っています。' },
                  ].map(({ tag, desc }) => {
                    const isUserTag = userResult?.tags.includes(tag)
                    return (
                      <div key={tag} className="rounded-xl p-4 space-y-1.5 transition-all duration-300"
                        style={{ background: 'rgba(180,80,110,0.06)', ...(isUserTag ? GLOW_STYLE : { border: '1px solid rgba(180,80,110,0.25)' }) }}>
                        <p className="text-base font-semibold" style={{ color: '#8a4060' }}>{tag}</p>
                        <p className="text-luna-muted text-base leading-relaxed">{desc}</p>
                      </div>
                    )
                  })}
                </section>

                {/* モラル系 */}
                <section className="space-y-4">
                  <p className="text-base font-semibold tracking-wider pb-1 border-b" style={{ color: '#7040b8', borderColor: 'rgba(112,64,184,0.3)' }}>モラル系：理性と背徳の境界線</p>
                  <div className="rounded-xl p-4 space-y-1.5 transition-all duration-300"
                    style={{ background: 'rgba(112,64,184,0.07)', ...(userResult?.tags.includes('露出') ? GLOW_STYLE : { border: '1px solid rgba(112,64,184,0.25)' }) }}>
                    <p className="text-base font-semibold" style={{ color: '#7040b8' }}>露出</p>
                    <p className="text-luna-muted text-base leading-relaxed">「誰かに見られるかもしれない」というリスクや、開放感に興奮を覚えるタイプ。日常のルールを少しだけ踏み外すスリルによって、眠っていた大胆な自分が目覚める瞬間に、最高の自由を感じる自由奔放な感性です。</p>
                  </div>
                  <div className="rounded-xl p-4 space-y-2.5 transition-all duration-300"
                    style={{ background: 'rgba(66,85,200,0.07)', ...(userResult?.tags.includes('NTR') ? GLOW_STYLE : { border: '1px solid rgba(66,85,200,0.25)' }) }}>
                    <p className="text-base font-semibold" style={{ color: '#4255c8' }}>NTR（寝取られ・寝取り・寝取らせ）</p>
                    <div className="space-y-1.5">
                      <p className="text-base font-semibold" style={{ color: '#4255c8' }}>寝取られ</p>
                      <p className="text-luna-muted text-base leading-relaxed">信頼していた相手が他の人に心や体を奪われていく過程に、強い嫉妬と興奮が入り混じる感覚です。「自分のものだと思っていたものが、別の誰かに染まっていく」という喪失感と背徳感が、胸の奥をざわつかせる特別な刺激になります。自分の無力さや相手の裏切りを想像するほど、逆に強い性的興奮を覚える人も少なくありません。</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-base font-semibold" style={{ color: '#4255c8' }}>寝取り</p>
                      <p className="text-luna-muted text-base leading-relaxed">大切な人のパートナーを、自分の魅力で奪っていく過程に興奮します。「他人のものを自分のものにする」という禁断の優越感と、相手を自分の色に塗り替えていく支配的な喜びが魅力です。「勝ち取った」という達成感と、道徳的にいけないことをしている背徳感が混ざり合うスリルが強いタイプです。</p>
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-base font-semibold" style={{ color: '#4255c8' }}>寝取らせ</p>
                      <p className="text-luna-muted text-base leading-relaxed">自分の大切な人を、わざと他の人に抱かせたり、奪わせたりする行為に興奮します。「一番愛している人を、他人に与える」という究極の開放感と、嫉妬を通じた強い性的刺激が特徴です。自分のパートナーが他の人に乱される姿を想像したり見たりすることで、所有物であるはずの相手を「共有」するような、複雑で深い快楽を感じるのがこのタイプです。</p>
                    </div>
                  </div>
                </section>
              </div>
            )}

            {/* ===== 全タイプ一覧 ===== */}
            {tab === 'types' && (
              <div className="space-y-8 animate-fade-in">
                {/* L系 */}
                <section className="space-y-5">
                  <div className="flex items-center gap-4 py-3 border-b-2 mb-1" style={{ borderColor: 'rgba(104,111,161,0.5)' }}>
                    <span className="text-2xl font-black font-cormorant tracking-wider" style={{ color: '#686fa1' }}>L｜Lead</span>
                    <p className="text-base font-semibold" style={{ color: '#686fa1' }}>リードする側</p>
                  </div>
                  {lTypes.map((type) => {
                    const axes = getAxisLabels(type.code)
                    const isHighlighted = highlight === type.code
                    const isUserType = userResult?.typeCode === type.code
                    const isExpanded = expanded.has(type.code)
                    return (
                      <div key={type.code} id={type.code}
                        className={`rounded-xl border transition-all duration-300 ${isHighlighted ? 'border-luna-gold bg-luna-gold/10' : 'border-luna-border bg-luna-card/40'}`}
                        style={isUserType ? GLOW_STYLE : undefined}>
                        <button className="w-full px-2 py-2 text-left" onClick={() => toggleExpand(type.code)}>
                          <div className="flex items-center gap-2">
                            {TYPE_IMAGES.has(type.code)
                              ? <img src={`/types/${type.code}.png`} alt={type.name} style={{ width: 88, height: 88, objectFit: 'contain', flexShrink: 0 }} />
                              : <span className="text-6xl leading-none" style={{ flexShrink: 0 }}>{type.emoji}</span>}
                            <div className="flex-1 min-w-0">
                              <p className="text-luna-text font-bold text-lg leading-tight">{type.name}</p>
                              <span className="text-sm font-cormorant" style={{ color: '#686fa1' }}>{type.code}</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5 shrink-0 w-20">
                              {axes.map((label) => (
                                <span key={label} className="text-xs px-1.5 py-0.5 rounded-full w-full text-center" style={{ background: 'rgba(104,111,161,0.1)', border: '1px solid rgba(104,111,161,0.2)', color: 'rgba(104,111,161,0.9)' }}>
                                  {label}
                                </span>
                              ))}
                            </div>
                            <span className="text-luna-muted text-sm shrink-0 w-8 text-center">{isExpanded ? '▲' : '▼'}</span>
                          </div>
                        </button>
                        {isExpanded && (
                          <div className="px-2 pb-4 space-y-2 border-t border-luna-border/50 pt-3">

                            <div className="space-y-4">
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>深層分析</p>
                                <p className="text-luna-muted text-base leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{cleanTypeText(type.detail.deepDesire.replace(/\*\*/g, ''))}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>日常と夜の傾向</p>
                                <p className="text-luna-muted text-base leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{cleanTypeText(type.detail.features.replace(/\*\*/g, '')).replace(/\n\n+/g, '\n')}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>相性のヒント</p>
                                <p className="text-luna-muted text-base leading-relaxed">{cleanTypeText(type.detail.relationship.replace(/\*\*/g, '')).replace(/\n+/g, '')}</p>
                              </div>
                            </div>
                            <button
                              className="w-full mt-2 py-2 text-sm text-luna-muted hover:text-luna-text border-t border-luna-border/50 flex items-center justify-center gap-1 transition-colors"
                              onClick={() => {
                                toggleExpand(type.code)
                                requestAnimationFrame(() => requestAnimationFrame(() => {
                                  const el = document.getElementById(type.code)
                                  const container = el?.closest('.overflow-y-auto') as HTMLElement | null
                                  if (el && container) {
                                    const offset = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 80
                                    container.scrollTo({ top: offset, behavior: 'instant' })
                                  }
                                }))
                              }}
                            >
                              ▲ 閉じる
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </section>

                {/* F系 */}
                <section className="space-y-5">
                  <div className="flex items-center gap-4 py-3 border-b-2 mb-1" style={{ borderColor: 'rgba(161,104,139,0.5)' }}>
                    <span className="text-2xl font-black font-cormorant tracking-wider" style={{ color: '#a1688b' }}>F｜Follow</span>
                    <p className="text-base font-semibold" style={{ color: '#a1688b' }}>委ねる側</p>
                  </div>
                  {fTypes.map((type) => {
                    const axes = getAxisLabels(type.code)
                    const isHighlighted = highlight === type.code
                    const isUserType = userResult?.typeCode === type.code
                    const isExpanded = expanded.has(type.code)
                    return (
                      <div key={type.code} id={type.code}
                        className={`rounded-xl border transition-all duration-300 ${isHighlighted ? 'border-luna-gold bg-luna-gold/10' : 'border-luna-border bg-luna-card/40'}`}
                        style={isUserType ? GLOW_STYLE : undefined}>
                        <button className="w-full px-2 py-2 text-left" onClick={() => toggleExpand(type.code)}>
                          <div className="flex items-center gap-2">
                            {TYPE_IMAGES.has(type.code)
                              ? <img src={`/types/${type.code}.png`} alt={type.name} style={{ width: 88, height: 88, objectFit: 'contain', flexShrink: 0 }} />
                              : <span className="text-6xl leading-none" style={{ flexShrink: 0 }}>{type.emoji}</span>}
                            <div className="flex-1 min-w-0">
                              <p className="text-luna-text font-bold text-lg leading-tight">{type.name}</p>
                              <span className="text-sm font-cormorant" style={{ color: '#a1688b' }}>{type.code}</span>
                            </div>
                            <div className="flex flex-col items-center gap-0.5 shrink-0 w-20">
                              {axes.map((label) => (
                                <span key={label} className="text-xs px-1.5 py-0.5 rounded-full w-full text-center" style={{ background: 'rgba(161,104,139,0.1)', border: '1px solid rgba(161,104,139,0.2)', color: 'rgba(161,104,139,0.9)' }}>
                                  {label}
                                </span>
                              ))}
                            </div>
                            <span className="text-luna-muted text-sm shrink-0 w-8 text-center">{isExpanded ? '▲' : '▼'}</span>
                          </div>
                        </button>
                        {isExpanded && (
                          <div className="px-2 pb-4 space-y-2 border-t border-luna-border/50 pt-3">

                            <div className="space-y-4">
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>深層分析</p>
                                <p className="text-luna-muted text-base leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{cleanTypeText(type.detail.deepDesire.replace(/\*\*/g, ''))}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>日常と夜の傾向</p>
                                <p className="text-luna-muted text-base leading-relaxed" style={{ whiteSpace: 'pre-line' }}>{cleanTypeText(type.detail.features.replace(/\*\*/g, '')).replace(/\n\n+/g, '\n')}</p>
                              </div>
                              <div>
                                <p className="text-sm font-semibold mb-1" style={{ color: '#9a7840' }}>相性のヒント</p>
                                <p className="text-luna-muted text-base leading-relaxed">{cleanTypeText(type.detail.relationship.replace(/\*\*/g, '')).replace(/\n+/g, '')}</p>
                              </div>
                            </div>
                            <button
                              className="w-full mt-2 py-2 text-sm text-luna-muted hover:text-luna-text border-t border-luna-border/50 flex items-center justify-center gap-1 transition-colors"
                              onClick={() => {
                                toggleExpand(type.code)
                                requestAnimationFrame(() => requestAnimationFrame(() => {
                                  const el = document.getElementById(type.code)
                                  const container = el?.closest('.overflow-y-auto') as HTMLElement | null
                                  if (el && container) {
                                    const offset = el.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop - 80
                                    container.scrollTo({ top: offset, behavior: 'instant' })
                                  }
                                }))
                              }}
                            >
                              ▲ 閉じる
                            </button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </section>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}
