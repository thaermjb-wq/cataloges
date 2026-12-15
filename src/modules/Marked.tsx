import type { ReactNode } from 'react'
import { MARK } from '../lib/teacher'

// Text from Claude with its source markers [R] [W] [G] shown as small badges. Plain text only.
export default function Marked({ text, tip }: { text: string; tip: Record<string, string> }) {
  const out: ReactNode[] = []
  let last = 0, k = 0
  for (const m of text.matchAll(MARK)) {
    out.push(text.slice(last, m.index).replace(/\*\*/g, ''))
    out.push(<span key={k++} className={'mk mk' + m[1]} title={tip[m[1]]}>{m[1]}</span>)
    last = m.index! + m[0].length
  }
  out.push(text.slice(last).replace(/\*\*/g, ''))
  return <>{out}</>
}
