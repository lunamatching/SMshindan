import Link from 'next/link'
import Image from 'next/image'
import { diagnosisTypes } from '@/data/types'
import { TYPE_IMAGES } from '@/lib/typeImages'

const C = {
  bg:     '#f6f2f9',
  tag:    '#e8e0f0',
  border: '#c8b8d8',
  accent: '#7040b8',
  text:   '#201535',
  muted:  '#5a4570',
  gold:   '#9a7840',
}

export default function StartPage() {
  const leadTypes = diagnosisTypes.filter(t => t.code.startsWith('L'))
  const followTypes = diagnosisTypes.filter(t => t.code.startsWith('F'))

  return (
    <div className="space-y-10 animate-fade-in">
      {/* アイコン */}
      <div className="flex justify-center items-end pt-4">
        <img src="/types/LMDS.png" alt="" style={{ width: 140, height: 140, objectFit: 'contain', marginRight: -24 }} />
        <img src="/types/FMDS.png" alt="" style={{ width: 140, height: 140, objectFit: 'contain', marginLeft: -24, position: 'relative', top: 1 }} />
      </div>

      {/* ヘッダー */}
      <header className="text-center -mt-6">
        <h1 className="text-3xl font-bold font-serif-ja leading-none whitespace-nowrap" style={{ color: C.text }}>
          深層欲求ディープタイプ診断
        </h1>
      </header>

      {/* 年齢確認バナー */}
      <div className="text-center">
        <p className="text-sm" style={{ color: C.muted }}>⚠️ 本診断は <strong>18歳以上</strong> を対象としています。</p>
      </div>

      {/* 診断開始ボタン */}
      <div className="py-6">
      <Link
        href="/shindan"
        className="block w-full py-8 rounded-2xl text-center font-bold text-2xl transition-all duration-300"
        style={{
          background: 'linear-gradient(135deg, #c9a84c 0%, #f5d98b 50%, #c9a84c 100%)',
          color: '#fff',
          textShadow: '0 0 8px rgba(0,0,0,0.6), 1px 1px 0 rgba(0,0,0,0.4)',
          boxShadow: '0 0 32px rgba(201,168,76,0.5)',
        }}
      >
        診断スタート
      </Link>
      </div>

      {/* 説明 */}
      <section className="rounded-xl px-3 py-6 space-y-3"
        style={{ border: `1px solid ${C.border}`, background: C.tag }}>
        <h2 className="font-semibold text-base" style={{ color: C.text }}>ディープタイプ診断とは？</h2>
        <p className="text-base leading-relaxed" style={{ color: C.muted }}>
          あなたの恋愛・性愛における欲求パターンを「主導／従属」「精神／肉体」<span style={{whiteSpace:'nowrap'}}>「日常／非日常」</span>「ストレート／倒錯」の4軸で分析し、
          12種類のタイプに分類します。
        </p>
        <p className="text-base leading-relaxed" style={{ color: C.muted }}>
          無料・匿名・登録なし。
        </p>
      </section>

      {/* タイプ一覧 */}
      <section className="space-y-4">
        <h2 className="font-semibold text-lg" style={{ color: C.text }}>タイプ一覧</h2>

        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide" style={{ color: C.muted }}>L｜Lead　リードする側</p>
          <div className="grid grid-cols-3 gap-2">
            {leadTypes.map(type => (
              <div key={type.code}
                className="flex flex-col items-center gap-1 py-3 px-1 text-center"
                style={{ background: C.tag }}>
                {TYPE_IMAGES.has(type.code)
                  ? <img src={`/types/${type.code}.png`} alt={type.name} style={{ width: 48, height: 48, objectFit: 'contain' }} />
                  : <span className="text-2xl">{type.emoji}</span>}
                <span className="text-xs font-semibold leading-tight" style={{ color: C.text }}>
                  {type.name.includes('・') && type.code !== 'FBNP'
                    ? <>{type.name.split('・')[0]}・<br />{type.name.split('・')[1]}</>
                    : type.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-sm font-semibold tracking-wide" style={{ color: C.muted }}>F｜Follow　委ねる側</p>
          <div className="grid grid-cols-3 gap-2">
            {followTypes.map(type => (
              <div key={type.code}
                className="flex flex-col items-center gap-1 py-3 px-1 text-center"
                style={{ background: C.tag }}>
                {TYPE_IMAGES.has(type.code)
                  ? <img src={`/types/${type.code}.png`} alt={type.name} style={{ width: 48, height: 48, objectFit: 'contain' }} />
                  : <span className="text-2xl">{type.emoji}</span>}
                <span className="text-xs font-semibold leading-tight" style={{ color: C.text }}>
                  {type.name.includes('・') && type.code !== 'FBNP'
                    ? <>{type.name.split('・')[0]}・<br />{type.name.split('・')[1]}</>
                    : type.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="flex flex-col items-center gap-3 pb-8">
        <a href="https://luna-match.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
          <Image src="/luna-logo-wide-t.png" alt="Luna" width={160} height={90} />
        </a>
        <p className="text-sm" style={{ color: C.muted }}>© Luna, Inc. All Rights Reserved.</p>
      </footer>
    </div>
  )
}
