// The first layer's cards in the Oil & Gas shape: three big cards in the order things flow, with arrows
// between them; a card opens its members as cards, ready to enter the next layer.
import type { ReactNode } from 'react'

type Tx = [string, string]
export type Three = { k: string; n: Tx; d: Tx; c: string; names: string[]; stats: [number, Tx][]; go: Tx; kids: ReactNode }

export default function ThreeBoard({ parts, flow, lead, back, open, setOpen, ar }: { parts: Three[]; flow: Tx[]; lead: Tx; back: Tx; open: string | null; setOpen: (k: string | null) => void; ar: boolean }) {
  const T = (x: Tx) => (ar ? x[1] : x[0])
  const cur = parts.find(p => p.k === open)
  if (!cur) return <div className="vc">
    <p className="vc-lead">{T(lead)}</p>
    <div className="vc-locs">{parts.map((p, n) => <div key={p.k} className="vc-locw">
      <button className="vc-loc" style={{ ['--sc' as string]: p.c }} onClick={() => setOpen(p.k)}>
        <small>{n + 1}</small><b>{T(p.n)}</b><span className="vc-locd">{T(p.d)}</span>
        <span className="vc-locf">{p.names.join(' · ')}</span>
        <span className="vc-ex">{p.stats.map(([v, lab]) => v ? <span key={lab[0]}><strong>{v}</strong> {T(lab)}</span> : null)}</span>
        <span className="vc-go">{T(p.go)}</span>
      </button>
      {n < parts.length - 1 && flow[n] && <div className="vc-arrow" aria-hidden="true"><span>{T(flow[n])}</span></div>}
    </div>)}</div>
  </div>
  return <div className="vc">
    <div className="vc-nav">
      <button onClick={() => setOpen(null)}>{ar ? '→ ' : '← '}{T(back)}</button>
      {parts.map(p => <button key={p.k} className={p.k === open ? 'on' : ''} style={{ ['--sc' as string]: p.c }} onClick={() => setOpen(p.k)}>{T(p.n)}</button>)}
    </div>
    <div className="vc-col" style={{ ['--sc' as string]: cur.c }}><h4>{T(cur.n)}</h4><p className="note">{T(cur.d)}</p>{cur.kids}</div>
  </div>
}
