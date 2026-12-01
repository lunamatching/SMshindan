import { getCategoryForTag } from '@/data/fetishTags'

interface Props {
  tags: string[]
}

const CATEGORY_STYLE: Record<string, { bg: string; border: string; color: string }> = {
  '道具':     { bg: 'rgba(154,120,64,0.1)',  border: 'rgba(154,120,64,0.35)',  color: '#9a7840' },
  '感覚美学': { bg: 'rgba(180,80,110,0.08)', border: 'rgba(180,80,110,0.3)',   color: '#8a4060' },
  '羞恥':     { bg: 'rgba(112,64,184,0.1)',  border: 'rgba(112,64,184,0.35)',  color: '#7040b8' },
  'NTR':      { bg: 'rgba(100,105,160,0.1)', border: 'rgba(100,105,160,0.35)', color: '#6469a0' },
}

export default function FetishTagDisplay({ tags }: Props) {
  if (tags.length === 0) return null

  return (
    <>
      {tags.map((tag) => {
        const category = getCategoryForTag(tag)
        const s = CATEGORY_STYLE[category] ?? { bg: 'rgba(112,64,184,0.08)', border: 'rgba(112,64,184,0.3)', color: '#7040b8' }
        return (
          <span
            key={tag}
            className="text-base px-2.5 py-0.5 rounded-full"
            style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.color }}
          >
            {tag}
          </span>
        )
      })}
    </>
  )
}
