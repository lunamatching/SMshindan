'use client'
import { useState } from 'react'

const C = {
  bg: '#f6f2f9', tag: '#e8e0f0', border: '#c8b8d8',
  accent: '#7040b8', muted: '#5a4570', sub: '#a090b0',
}

interface Props {
  typeCode: string
  typeName: string
  description: string
  rarity: number
  url: string
  axisScores?: string
}

export default function ShareButton({ typeCode, typeName, description, rarity, url, axisScores }: Props) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const shareText = `【診断結果】\n私の深層欲求は、\n『${typeName}（${typeCode}）』。\n${description}\n\nあなたも覗いてみて。\n#深層欲求ディープタイプ診断`
  const twitterUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* ignore */ }
  }

  return (
    <div className="space-y-2">
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="w-full py-3 rounded-2xl font-semibold text-base transition-opacity hover:opacity-80"
          style={{ background: C.tag, border: `1px solid ${C.border}`, color: C.accent }}
        >
          ✨ シェアする
        </button>
      ) : (
        <>
          <div className="flex gap-2">
            <a
              href={twitterUrl}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl text-base font-semibold transition-opacity hover:opacity-85"
              style={{ background: '#120828', color: '#fff' }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 rounded-2xl text-base font-semibold transition-opacity hover:opacity-85"
              style={{ background: C.tag, border: `1px solid ${C.border}`, color: C.accent }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
              </svg>
              {copied ? 'コピーしました' : 'リンクをコピー'}
            </button>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-full text-base py-1 hover:opacity-70 transition-opacity"
            style={{ color: C.sub }}
          >
            閉じる
          </button>
        </>
      )}
    </div>
  )
}
