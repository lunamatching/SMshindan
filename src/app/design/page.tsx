export default function DesignIndex() {
  const patterns = [
    {
      id: 'a',
      name: 'A — 洗練カード',
      desc: '現状に近い構成で情報優先度を整理。安定感あり。',
      tags: ['バランス型', '読みやすい'],
      category: 'base',
    },
    {
      id: 'b',
      name: 'B — ヒーロー全面型',
      desc: 'タイプ名・絵文字を画面の主役に。視覚インパクト重視。',
      tags: ['インパクト大', 'SNS映え'],
      category: 'base',
    },
    {
      id: 'c',
      name: 'C — エディトリアル',
      desc: '余白多め・ナンバリング・雑誌風の上品さ。',
      tags: ['ミニマル', '高級感'],
      category: 'base',
    },
    {
      id: 'd',
      name: 'D — MBTI / 16P風',
      desc: '他ユーザー結果チラ見せ＋シェア前提のカード形式。ターゲットが一番なじみのある構成。',
      tags: ['ターゲット向け', '16P好き', 'シェア前提'],
      category: 'target',
    },
    {
      id: 'e',
      name: 'E — 占い・星座アプリ風',
      desc: '「啓示を受ける」「運命の相性タイプ」など占い言語を活用。ターゲットの占い好きに刺さる。',
      tags: ['ターゲット向け', '占い好き', '神秘系'],
      category: 'target',
    },
    {
      id: 'f',
      name: 'F — グラスモーフィズム × ローズ',
      desc: 'ローズ×ゴールドのガラス質カード。キュート寄り、インスタネイティブ世代向け。',
      tags: ['完全別方向', 'キュート系', 'ローズカラー'],
      category: 'different',
    },
    {
      id: 'g',
      name: 'G — タイポグラフィ × モノクローム',
      desc: '文字の大きさと重さだけで語る。ファッション誌・アート誌感。',
      tags: ['完全別方向', 'アート系', '文字だけ'],
      category: 'different',
    },
    {
      id: 'h',
      name: 'H — くすみブルー ダッシュボード型',
      desc: '統計カード（4軸・29問・12タイプ）が最初に来る。結果は横並びグリッドで情報を並列表示。',
      tags: ['くすみ系', 'データ重視', 'グリッド'],
      category: 'color',
    },
    {
      id: 'i',
      name: 'I — くすみセージ ステップ番号型',
      desc: '「診断の流れ」を01/02/03で説明するオンボーディング。結果も章番号で縦スクロール。',
      tags: ['くすみ系', 'ステップ', '章立て'],
      category: 'color',
    },
    {
      id: 'j',
      name: 'J — くすみモーヴ タイポグラフィ型',
      desc: 'カード枠ゼロ。文字の大きさと余白・横罫線だけで情報を構成するミニマルスタイル。',
      tags: ['くすみ系', 'タイポグラフィ', 'ミニマル'],
      category: 'color',
    },
    {
      id: 'k',
      name: 'K — アイボリー × クリムゾン',
      desc: 'アイボリー背景。カード枠なし・横罫線区切りの雑誌エディトリアルスタイル。',
      tags: ['白系', 'レッド', 'エディトリアル'],
      category: 'color',
    },
    {
      id: 'l',
      name: 'L — ペールシアン × ネイビー',
      desc: '薄いシアン白背景。2カラムグリッド＋丸バッジのモダンアプリUI風。',
      tags: ['白系', 'シアン', 'モダン'],
      category: 'color',
    },
    {
      id: 'm',
      name: 'M — ラベンダー × インディゴ',
      desc: '淡いラベンダー背景。角丸強め・ソフトシャドウのロマンティックデザイン。',
      tags: ['白系', 'ラベンダー', 'ロマンティック'],
      category: 'color',
    },
  ]

  const categories = [
    { key: 'base', label: '基本3パターン' },
    { key: 'target', label: 'ターゲット向け', color: 'text-[#60a5fa]' },
    { key: 'different', label: '全く別方向（レイアウト）', color: 'text-[#f472b6]' },
    { key: 'color', label: '全く別カラー', color: 'text-[#34d399]' },
  ]

  return (
    <div className="space-y-6 py-6 animate-fade-in">
      <div className="text-center space-y-2">
        <p className="text-luna-gold text-xs tracking-widest uppercase">Design Review</p>
        <h1 className="text-2xl font-bold text-luna-text font-serif-ja">デザインパターン比較</h1>
        <p className="text-luna-muted text-xs">スタート画面・結果画面を各リンクから確認できます</p>
      </div>

      {categories.map(({ key, label, color }) => (
        <div key={key} className="space-y-2">
          <p className={`text-xs font-semibold tracking-wider uppercase px-1 ${color ?? 'text-luna-gold'}`}>
            {label}
          </p>
          {patterns.filter((p) => p.category === key).map(({ id, name, desc, tags }) => (
            <a
              key={id}
              href={`/design/${id}`}
              className="block rounded-xl border border-luna-border bg-luna-card/40 p-4 hover:border-luna-gold/40 hover:bg-luna-card/60 transition-all duration-200 space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <p className="text-luna-gold font-semibold text-sm">{name}</p>
                <span className="text-luna-muted text-xs">→</span>
              </div>
              <p className="text-luna-muted text-xs leading-relaxed">{desc}</p>
              <div className="flex gap-1.5 flex-wrap">
                {tags.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-luna-gold/10 border border-luna-gold/20 text-luna-gold/80">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      ))}

      <div className="text-center">
        <a href="/" className="text-luna-muted text-xs hover:text-luna-gold transition-colors">← ホームに戻る</a>
      </div>
    </div>
  )
}
