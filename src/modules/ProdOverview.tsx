// The Overview of one product range, written for someone new to the subject: what it is and why it is
// explosion-protected, the members of the range, the facts a seller quotes, how to choose, and one thing to
// remember. Written from the range's own catalogue pages (public/eaton/ov.json, private); the full catalogue
// text is in In depth. A section agent's rewritten introduction takes the place of the first paragraph.
import { useEffect, useState, type ReactNode } from 'react'
import { AgentOv } from './PageAI'
import OvAdds, { OvReg } from './OvAdds'
import { SecFig } from './AnsLesson'
import ProdOv from './ProdStructUI'
import { QS } from '../content/structure'
import type { EType } from '../content/eng'
import type { DeepChapter } from '../content/deep'
import { conceptParts, markParts } from '../content/ovPics'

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
// title and mark: the range's name and its verified Ex marking, for the map and the two pictures that explain it
export default function ProdOverview({ ov, ar, agentKey, fallback, facts, title, mark, ty, chapters, onRead, onAsk }: { ov?: OvEntry; ar: boolean; agentKey: string; fallback: ReactNode; facts: ReactNode; title?: string; mark?: string
  ty?: EType | null; chapters?: DeepChapter[]; onRead: (id: string) => void; onAsk: (q: string) => void }) {
  const T = (x: Tx) => (ar ? x[1] : x[0])
  const lang = ar ? 'ar' : 'en'
  const m = mark ?? '', cp = conceptParts(m), id = (k: string) => `pov-${agentKey.replace(/\W/g, '_')}-${k}`
  // the owner's structure: each of the range's own pieces sits in the question it answers
  return <div className="pov">
    <OvReg k={agentKey} parts={[...QS.map(q => ({ k: q.k, h: q.s[0] })), { k: 'range', h: ar ? 'أنواع هذه المجموعة' : 'The range' }, { k: 'glance', h: ar ? 'نظرة سريعة' : 'At a glance' }, { k: 'choose', h: ar ? 'كيف تختار' : 'How to choose' }]} />
    <AgentOv k={agentKey}>{ov ? <p className="pov-intro">{T(ov.intro)}</p> : fallback}</AgentOv>
    <ProdOv ty={ty ?? null} name={[title ?? '', title ?? '']} chapters={chapters} lang={lang} onRead={onRead} onAsk={onAsk} idp={id('so')} extra={{
      prods: <>{!!ov?.types.length && <><h4 id={id('range')}>{ar ? 'أنواع هذه المجموعة' : 'The range'}</h4>
        <div className="pov-types">{ov.types.map((x, i) => <div key={i} className="pov-type"><b>{T(x.n)}</b><span>{T(x.d)}</span></div>)}</div></>}<OvAdds k={agentKey} part="range" /><OvAdds k={agentKey} part="prods" /></>,
      zones: <>{cp.length > 0 && <SecFig s={{ fig: 's.concepts', parts: cp, look: ar ? 'طريقة الحماية التي تذكرها علامة هذا المنتج: الرسم يشير إليها.' : 'The protection method this product\'s marking names: the drawing points to it.' }} lang={lang} />}
        <h4 id={id('glance')}>{ar ? 'نظرة سريعة' : 'At a glance'}</h4>
        <table className="facts pov-glance"><tbody>{ov?.glance.map((g, i) => <tr key={i}><th>{T(g.k)}</th><td dir="auto">{g.v}</td></tr>)}{facts}</tbody></table>
        {m && <SecFig s={{ fig: 's.marking', parts: markParts(m), look: ar ? 'كيف تُقرأ علامة مثل علامة هذا المنتج: يشير الرسم إلى الأجزاء الموجودة فيها.' : 'How to read a marking like this product\'s: the drawing points to the parts it has.' }} lang={lang} />}
        <OvAdds k={agentKey} part="glance" /><OvAdds k={agentKey} part="zones" /></>,
      specs: <>{!!ov?.choose.length && <><h4 id={id('choose')}>{ar ? 'كيف تختار' : 'How to choose'}</h4><ol className="pov-choose">{ov.choose.map((c, i) => <li key={i}>{T(c)}</li>)}</ol></>}
        {ov && T(ov.tip) && <p id={id('tip')} className="pov-tip"><b>{ar ? 'تذكّر: ' : 'Remember: '}</b>{T(ov.tip)}</p>}<OvAdds k={agentKey} part="choose" /><OvAdds k={agentKey} part="specs" /></>,
      ...Object.fromEntries(QS.map(q => q.k).filter(k => !['prods', 'zones', 'specs'].includes(k)).map(k => [k, <OvAdds key={k} k={agentKey} part={k} />])),
    }} />
    <OvAdds k={agentKey} known={['range', 'glance', 'choose', 'tip', ...QS.map(q => q.k)]} />
  </div>
}
