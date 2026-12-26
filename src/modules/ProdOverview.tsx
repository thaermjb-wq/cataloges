// The Overview of one product range, written for someone new to the subject: what it is and why it is
// explosion-protected, the members of the range, the facts a seller quotes, how to choose, and one thing to
// remember. Written from the range's own catalogue pages (public/eaton/ov.json, private); the full catalogue
// text is in In depth. A section agent's rewritten introduction takes the place of the first paragraph.
import { useEffect, useState, type ReactNode } from 'react'
import { AgentOv } from './PageAI'

type Tx = [string, string]
export type OvEntry = { intro: Tx; types: { n: Tx; d: Tx }[]; glance: { k: Tx; v: string }[]; choose: Tx[]; tip: Tx; src: string }
type OvFile = { keys: Record<string, string>; e: Record<string, OvEntry> }

let ovP: Promise<OvFile | null> | null = null
export function useOv(ref?: string): OvEntry | undefined {
  const [f, setF] = useState<OvFile | null>(null)
  useEffect(() => { let on = true; (ovP ??= fetch('eaton/ov.json').then(r => (r.ok ? r.json() as Promise<OvFile> : null)).catch(() => null)).then(x => { if (on) setF(x) }); return () => { on = false } }, [])
  const k = ref && f?.keys[ref]
  return k ? f?.e[k] : undefined
}

// facts: the verified rows the page already holds (marking, zones, ambient, source) — they join "At a glance"
export default function ProdOverview({ ov, ar, agentKey, fallback, facts }: { ov?: OvEntry; ar: boolean; agentKey: string; fallback: ReactNode; facts: ReactNode }) {
  const T = (x: Tx) => (ar ? x[1] : x[0])
  return <div className="pov">
    <AgentOv k={agentKey}>{ov ? <p className="pov-intro">{T(ov.intro)}</p> : fallback}</AgentOv>
    {!!ov?.types.length && <><h4>{ar ? 'أنواع هذه المجموعة' : 'The range'}</h4>
      <div className="pov-types">{ov.types.map((x, i) => <div key={i} className="pov-type"><b>{T(x.n)}</b><span>{T(x.d)}</span></div>)}</div></>}
    <h4>{ar ? 'نظرة سريعة' : 'At a glance'}</h4>
    <table className="facts pov-glance"><tbody>
      {ov?.glance.map((g, i) => <tr key={i}><th>{T(g.k)}</th><td dir="auto">{g.v}</td></tr>)}
      {facts}
    </tbody></table>
    {!!ov?.choose.length && <><h4>{ar ? 'كيف تختار' : 'How to choose'}</h4><ol className="pov-choose">{ov.choose.map((c, i) => <li key={i}>{T(c)}</li>)}</ol></>}
    {ov && T(ov.tip) && <p className="pov-tip"><b>{ar ? 'تذكّر: ' : 'Remember: '}</b>{T(ov.tip)}</p>}
  </div>
}
