// What the inquiry must state, per product type in the RFQ: one question per characteristic (from the
// engineering knowledge base). The site data already entered answers some; the rest become a clarification
// list to send back before quoting.
import { useState } from 'react'
import { CHARS, ETYPES } from '../content/eng'

const KIND_TYPE: Record<string, string> = { st: 'lcs', exd: 'lcs', mac: 'lcs', db: 'db', sg: 'db', tray: 'tray', light: 'light', flood: 'light', emlt: 'light', sock: 'plug', jb: 'jb', ijb: 'jb', gland: 'gland' }
export type SiteHead = { zone?: string; gas?: string; tclass?: string; taMax?: string; ip?: string; offshore?: boolean }

export default function InquiryAsk({ kinds, head, lang }: { kinds: string[]; head: SiteHead; lang: 'en' | 'ar' }) {
  const ar = lang === 'ar', T = (x: [string, string]) => (ar ? x[1] : x[0])
  const [done, setDone] = useState<Record<string, boolean>>({})
  const [copied, setCopied] = useState(false)
  const types = [...new Set(kinds.map(k => KIND_TYPE[k]).filter(Boolean))].map(id => ETYPES[id]).filter(Boolean)
  if (!types.length) return null
  // what the site header already states
  const known: Record<string, string> = {
    ...(head.zone ? { epl: ar ? `المنطقة ${head.zone}` : `Zone ${head.zone}` } : {}),
    ...(head.gas ? { gas: head.gas } : {}),
    ...(head.tclass ? { tclass: 'T' + head.tclass } : {}),
    ...(head.taMax ? { amb: `≤ +${head.taMax} °C` } : {}),
    ...(head.ip ? { ip: 'IP' + head.ip } : {}),
    ...(head.offshore ? { mat: ar ? 'بحري' : 'offshore' } : {}),
  }
  const open = types.flatMap(ty => ty.chars.filter(c => CHARS[c] && !known[c] && !done[ty.id + c]).map(c => `${T(ty.n)}: ${T(CHARS[c].ask)}`))
  const copy = async () => { try { await navigator.clipboard.writeText(open.map((x, i) => `${i + 1}. ${x}`).join('\n')); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* blocked */ } }
  return <section className="iqa">
    <h4>{ar ? 'ما يجب أن يذكره الطلب' : 'What the inquiry must state'}</h4>
    <p className="note">{ar ? 'سؤال لكل خاصية تحدد رقم القطعة. ما يذكره رأس الموقع مُعلَّم؛ علّم ما وجدته في الطلب، وأرسل الباقي استيضاحًا قبل التسعير.' : 'One question per characteristic that decides the part number. What the site header states is ticked; tick what you find in the inquiry, and send the rest as clarifications before quoting.'}</p>
    {types.map(ty => <details key={ty.id} open={types.length === 1}><summary>{T(ty.n)} · {ty.chars.filter(c => CHARS[c] && !known[c] && !done[ty.id + c]).length} {ar ? 'مفتوحة' : 'open'}</summary>
      <ul className="iqa-l">{ty.chars.filter(c => CHARS[c]).map(c => { const k = known[c], d = !!k || !!done[ty.id + c]
        return <li key={c} className={d ? 'ok' : ''}><label><input type="checkbox" checked={d} disabled={!!k} onChange={e => setDone(s => ({ ...s, [ty.id + c]: e.target.checked }))} />
          <span><b>{T(CHARS[c].n)}</b>{k ? <> · <em>{k}</em></> : null}<br /><small>{T(CHARS[c].ask)}</small></span></label></li> })}</ul></details>)}
    <div className="row"><button onClick={copy} disabled={!open.length}>{copied ? '✓' : (ar ? `انسخ قائمة الاستيضاح (${open.length})` : `Copy the clarification list (${open.length})`)}</button></div>
  </section>
}
