// Oil & gas practice: equip an area. Pick a facility and one of its areas, decide which electrical items it
// needs, check the answer against the academy's facility data (with the reason for each item), then send the
// list to the RFQs of the product sections, where it becomes part numbers, a technical offer and a live design.
// Everything stays in this browser.
import { useMemo, useState } from 'react'
import { FAC, FACILITIES, IT_ORDER, ITEMS, LOC_TX, ZONE_TX, type It, type Skid } from '../content/facilities'
import { TRAY_DEFAULT } from '../content/quoteCatalog'
import Icon from './Icon'

type L = [string, string]
const KEY = 'exa.manualRfq.v1'
// RFQ family and item kind for each facility item; items the academy does not quote are left out of the RFQ
const TO: Partial<Record<It, ['eto' | 'ex' | 'tray', string]>> = {
  lcs: ['eto', 'st'], esd: ['eto', 'st'], cs: ['eto', 'exd'], db: ['eto', 'db'], ldb: ['eto', 'db'], mcc: ['eto', 'sg'], swg: ['eto', 'sg'],
  jb: ['ex', 'jb'], ijb: ['ex', 'ijb'], light: ['ex', 'light'], flood: ['ex', 'flood'], emlt: ['ex', 'emlt'], sock: ['ex', 'sock'], gland: ['ex', 'gland'],
  mac: ['ex', 'mac'], tray: ['tray', 'tray'],
}
const TX = {
  en: { fac: 'Facility', area: 'Area / skid', pick: '— choose —', q: 'Which electrical items does this area need? Tick them, then check.', check: 'Check my answer', again: 'Try another area',
    right: 'Correct', miss: 'Missed', extra: 'Not typical here', score: (a: number, b: number) => `${a} of ${b} right`, why: 'Why', send: 'Send this area to the RFQs', sent: 'Added to the RFQs: open each one to get the part numbers, the offer and the live design.',
    open: 'Open', fam: { prod: 'ETO: the whole-project RFQ', light: 'Ex products: the lighting RFQ', tray: 'Cable tray RFQ' }, cond: 'Conditions', typical: 'typical quantity for one such skid',
    note: 'Typical items for teaching, from the academy\'s facility data; a real inquiry follows the project drawings and datasheets.' },
  ar: { fac: 'المنشأة', area: 'المنطقة / الوحدة', pick: '— اختر —', q: 'ما المعدات الكهربائية التي تحتاجها هذه المنطقة؟ علّمها ثم تحقق.', check: 'تحقق من إجابتي', again: 'جرّب منطقة أخرى',
    right: 'صحيح', miss: 'فاتك', extra: 'غير معتاد هنا', score: (a: number, b: number) => `${a} من ${b} صحيحة`, why: 'السبب', send: 'أرسل هذه المنطقة إلى طلبات العروض', sent: 'أُضيفت إلى طلبات العروض: افتح كل طلب لتحصل على أرقام القطع والعرض والتصميم الحي.',
    open: 'افتح', fam: { prod: 'ETO: طلب المشروع الكامل', light: 'منتجات Ex: طلب الإنارة', tray: 'طلب حوامل الكابلات' }, cond: 'الظروف', typical: 'الكمية المعتادة لوحدة واحدة',
    note: 'معدات نموذجية للتعليم من بيانات المنشآت في الأكاديمية؛ والطلب الحقيقي يتبع مخططات المشروع وأوراق البيانات.' },
}

const LIGHT: It[] = ['light', 'flood', 'emlt']
function seed(fac: string, s: Skid, gas: string, t: string, offshore: boolean) {
  const zone = s.zone === '0' || s.zone === '1' || s.zone === '2' ? s.zone : s.zone === 'safe' ? 'safe' : '2'
  const head = { fac, area: s.id, zone, gas: ['IIA', 'IIB', 'IIC'].includes(gas) ? gas : 'IIB', tclass: /T(\d)/.exec(t)?.[1] ?? '3', taMax: '55', ip: '66', offshore, note: '' }
  const by: Record<string, { head: typeof head; items: unknown[] }> = {}
  let n = 0
  for (const k of IT_ORDER) {
    const q = s.items[k], to = TO[k]
    if (!q || !to) continue
    const [f0, kind] = to
    const f = f0 === 'tray' ? 'tray' : 'prod'
    const st = by[f] ??= (() => { try { const o = JSON.parse(localStorage.getItem(KEY + ':' + f) ?? 'null'); if (o?.head && Array.isArray(o.items)) return { head, items: o.items } } catch { /* none */ } return { head, items: [] } })()
    st.head = head
    st.items.push({ id: 'f' + Date.now().toString(36) + (n++), tag: `${s.id.toUpperCase()}-${k.toUpperCase()}`, kind, qty: kind === 'tray' ? 1 : q, variant: 0, material: offshore ? 'ss' : 'grp',
      tray: { ...TRAY_DEFAULT, ...(kind === 'tray' ? { runM: q } : {}) } })
  }
  for (const [f, st] of Object.entries(by)) try { localStorage.setItem(KEY + ':' + f, JSON.stringify(st)) } catch { /* full */ }
  return Object.keys(by) as ('prod' | 'tray')[]
}

export default function FacDrill({ lang }: { lang: 'en' | 'ar' }) {
  const t = TX[lang], T = (x: L) => (lang === 'ar' ? x[1] : x[0])
  const [fid, setFid] = useState('')
  const [sid, setSid] = useState('')
  const [pick, setPick] = useState<Set<It>>(new Set())
  const [shown, setShown] = useState(false)
  const [sent, setSent] = useState<('prod' | 'tray')[]>([])
  const fac = fid ? FAC[fid] : null
  const s = fac?.skids.find(x => x.id === sid) ?? null
  const need = useMemo(() => new Set(s ? (Object.keys(s.items) as It[]).filter(k => (s.items[k] ?? 0) > 0 && IT_ORDER.includes(k)) : []), [s])
  const reset = () => { setPick(new Set()); setShown(false); setSent([]) }
  const right = [...pick].filter(k => need.has(k)).length
  const gas = s?.gas ?? fac?.gas ?? 'IIB', tcl = s?.t ?? fac?.t ?? 'T3'
  return <section className="card fdrill">
    <div className="qform">
      <label>{t.fac}<select value={fid} onChange={e => { setFid(e.target.value); setSid(''); reset() }}><option value="">{t.pick}</option>{FACILITIES.map(f => <option key={f.id} value={f.id}>{T(f.n)}</option>)}</select></label>
      <label>{t.area}<select value={sid} disabled={!fac} onChange={e => { setSid(e.target.value); reset() }}><option value="">{t.pick}</option>{fac?.skids.map(x => <option key={x.id} value={x.id}>{T(x.n)} · {T(LOC_TX[x.loc])}</option>)}</select></label>
    </div>
    {s && fac && <>
      <p className="note"><b>{t.cond}:</b> {T(ZONE_TX[s.zone] ?? [s.zone, s.zone])} · {gas} · {tcl} · {T(LOC_TX[s.loc])}</p>
      <p>{T(s.d)}</p>
      <h4>{t.q}</h4>
      <div className="fd-grid">{IT_ORDER.map(k => {
        const on = pick.has(k), ok = need.has(k)
        const cls = !shown ? (on ? 'on' : '') : ok && on ? 'ok' : ok ? 'miss' : on ? 'no' : 'dim'
        return <button key={k} className={'fd-it ' + cls} aria-pressed={on} disabled={shown} onClick={() => { const n = new Set(pick); if (on) n.delete(k); else n.add(k); setPick(n) }}>
          <Icon k={k} size={22} /> <span>{T(ITEMS[k].n)}</span>
          {shown && ok && <small>{s.items[k]}× · {on ? t.right : t.miss}</small>}{shown && !ok && on && <small>{t.extra}</small>}</button>
      })}</div>
      {!shown ? <div className="row"><button className="primary" disabled={!pick.size} onClick={() => setShown(true)}>{t.check}</button></div> : <>
        <p className="fd-score"><b>{t.score(right, need.size)}</b>{pick.size > right ? ` · ${pick.size - right} ${t.extra.toLowerCase()}` : ''}</p>
        {s.x && <p className="callout">{T(s.x)}</p>}
        <ul className="fd-why">{[...need].map(k => <li key={k}><Icon k={k} size={18} /> <b>{T(ITEMS[k].n)}</b> × {s.items[k]} <small>({t.typical})</small> — {T(ITEMS[k].d)}</li>)}</ul>
        <div className="row"><button className="primary" onClick={() => setSent(seed(fac.id, s, gas, tcl, fac.id === 'offshore' || fac.id === 'jetty'))}>{t.send} →</button><button onClick={reset}>{t.again}</button></div>
        {sent.length > 0 && <><p className="note">{t.sent}</p><div className="row">{sent.flatMap(f => f === 'tray' ? ['tray'] : [...(Object.keys(s.items) as It[]).some(k => s.items[k] && TO[k] && !LIGHT.includes(k)) ? ['prod'] : [], ...LIGHT.some(k => s.items[k]) ? ['light'] : []]).map(f => <a key={f} className="btn" href={f === 'tray' ? '#tray/practice' : f === 'light' ? '#ex/practice' : '#eto/practice'}>{t.open}: {t.fam[f as 'prod']} →</a>)}</div></>}
      </>}
      <p className="note">{t.note}</p>
    </>}
  </section>
}
