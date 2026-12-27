// What a section manager added to one part of a page's Overview ("ov:<key>"), shown right under that part's
// heading in the page's own design; additions for a point the overview had no heading for go at its end.
// Registers the overview's parts so the next update knows where new knowledge belongs.
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { AgentBlock, useAgentPage } from './PageAI'
import { setOvList } from '../lib/focus'

export function useOvParts(key: string, parts: { k: string; h: string; t?: string }[]) {
  const sig = parts.map(p => p.k + p.h).join('|')
  useEffect(() => { setOvList(key, parts) }, [key, sig]) // eslint-disable-line react-hooks/exhaustive-deps
}

export default function OvAdds({ k, part, known }: { k: string; part?: string; known?: string[] }) {
  const u = useAgentPage(k)
  if (!u) return null
  const bs = u.sec.blocks.filter(b => b.ch?.startsWith('ov:') && (part ? b.ch === 'ov:' + part : !known?.includes(b.ch.slice(3))))
  if (!bs.length) return null
  return <div className="ov-adds">{bs.map(b => <AgentBlock key={b.id} u={u} b={b} />)}</div>
}
// registers an overview's parts from inside conditional JSX (a hook cannot run there)
export function OvReg({ k, parts }: { k: string; parts: { k: string; h: string; t?: string }[] }): ReactNode { useOvParts(k, parts); return null }
