// Opportunity identification: typical quantities of each electrical item type in every example facility.
import { useState } from 'react'
import { FACILITIES, ITEMS, IT_ORDER, SEG, facTotals, type It } from '../content/facilities'
import { useLang } from '../i18n'
import Icon from './Icon'

export default function Opportunities() {
  const { lang } = useLang()
  const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
  const [ours, setOurs] = useState(true)
  const [open, setOpen] = useState<string | null>(null)
  const cols = IT_ORDER.filter(k => (!ours || ITEMS[k].ours) && FACILITIES.some(f => facTotals(f)[k]))
  const max: Partial<Record<It, number>> = Object.fromEntries(cols.map(k => [k, Math.max(...FACILITIES.map(f => facTotals(f)[k] ?? 0))]))
  return <div className="opp">
    <label className="chk2"><input type="checkbox" checked={ours} onChange={e => setOurs(e.target.checked)} /> {lang === 'ar' ? 'منتجات الأكاديمية فقط' : 'Academy products only'}</label>
    <div className="oppscroll">
      <table className="opptab">
        <thead><tr><th>{lang === 'ar' ? 'المنشأة' : 'Facility'}</th>{cols.map(k => <th key={k} title={T(ITEMS[k].n)}><Icon k={k} size={22} /><small>{T(ITEMS[k].n).split(' (')[0]}</small></th>)}</tr></thead>
        <tbody>{FACILITIES.map(f => { const tot = facTotals(f); return <tr key={f.id}>
          <th><a href={`#og/facilities?f=${f.id}`} style={{ borderInlineStartColor: SEG[f.seg].c }}>{T(f.n)}</a><button className="linkish" onClick={() => setOpen(open === f.id ? null : f.id)}>{open === f.id ? '−' : '+'}</button>
            {open === f.id && <ul className="rules">{f.opp.map((o, i) => <li key={i}>{T(o)}</li>)}</ul>}</th>
          {cols.map(k => { const n = tot[k] ?? 0, a = n && max[k] ? n / max[k]! : 0; return <td key={k} style={{ background: n ? `color-mix(in srgb, ${ITEMS[k].c} ${Math.round(12 + a * 55)}%, transparent)` : undefined }}>{n ? (k === 'tray' ? n.toLocaleString(lang) + ' m' : n) : ''}</td> })}
        </tr> })}</tbody>
      </table>
    </div>
    <p className="note">{lang === 'ar' ? 'كميات نموذجية للمنشآت التمثيلية في هذه الأكاديمية، للتعليم وتحديد الفرص. أي مشروع حقيقي يُقدَّر من قوائم معداته ومخططاته.' : 'Typical quantities for the academy\'s representative facilities, for teaching and spotting opportunities. A real project is estimated from its own equipment lists and drawings.'}</p>
  </div>
}
