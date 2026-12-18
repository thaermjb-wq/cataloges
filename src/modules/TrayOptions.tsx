// Every B-Line option for the part opened in the tray route window, with its catalogue numbers from the register.
// The numbers are filled in for this route (width, side-rail height, finish) where the catalogue pattern allows;
// a letter the catalogue leaves open stays marked. Choosing an option that the route can draw (series, rung, width,
// length, finish, bend radius) rebuilds the route; any other option replaces the part's number and the 3D keeps
// the standard shape, marked to confirm.
import { useEffect, useMemo, useState } from 'react'
import { FAMS, type RFam } from '../lib/blineLookup'
import { SERIES } from '../content/trayDesign'
import type { SysSpec } from '../content/traySystem'

type Key = { page: string; series: Record<string, string[]>; mat: [string, string][]; type: [string, string][]; width: string[]; len: Record<string, string> }
let keysP: Promise<Record<string, Key> | null> | null = null
const STEEL_KEYS = ['XCT-STR-0019', 'XCT-STR-0020', 'XCT-STR-0021', 'XCT-STR-0022']
const pad2 = (n: number) => String(n).padStart(2, '0')

// which catalogue families are options for each part of the route
const OPTS: Record<string, string[]> = {
  vo: ['XCT-FIT-0041', 'XCT-FIT-0042', 'XCT-FIT-0043', 'XCT-FIT-0044'], vo2: ['XCT-FIT-0041', 'XCT-FIT-0042', 'XCT-FIT-0043', 'XCT-FIT-0044'],
  hb: ['XCT-FIT-0031', 'XCT-FIT-0032'], tee: ['XCT-FIT-0033', 'XCT-FIT-0037', 'XCT-FIT-0038', 'XCT-FIT-0034', 'XCT-FIT-0039', 'XCT-FIT-0040', 'XCT-FIT-0045'],
  red: ['XCT-FIT-0035', 'XCT-FIT-0036'],
  splice: ['XCT-SPL-0071', 'XCT-SPL-0073', 'XCT-SPL-0074', 'XCT-SPL-0075', 'XCT-SPL-0077', 'XCT-SPL-0078', 'XCT-SPL-0076', 'XCT-SPL-0079', 'XCT-SPL-0080', 'XCT-SPL-0081'],
  exp: ['XCT-SPL-0072', 'XCT-SPL-0071'], jumper: ['XCT-GND-0011', 'XCT-GND-0012'],
  holddown: ['XCT-HDG-0014', 'XCT-HDG-0013', 'XCT-HDG-0016', 'XCT-HDG-0017'], guide: ['XCT-HDG-0015', 'XCT-HDG-0013'],
  trapeze: ['XCT-SUP-0073', 'XCT-SUP-0074', 'XCT-SUP-0075', 'XCT-SUP-0071', 'XCT-SUP-0070'],
  riserpost: ['XCT-SPL-0085', 'XCT-SUP-0076', 'XCT-SUP-0077', 'XCT-SUP-0078', 'XCT-SUP-0079', 'XCT-SUP-0080', 'XCT-SUP-0081', 'XCT-SUP-0082', 'XCT-SUP-0083'],
  earth: ['XCT-GND-0013', 'XCT-GND-0012', 'XCT-GND-0011'],
  cover: ['XCT-COV-0018', 'XCT-COV-0019', 'XCT-COV-0020', 'XCT-COV-0021', 'XCT-COV-0022'], cover2: ['XCT-COV-0018', 'XCT-COV-0019', 'XCT-COV-0020', 'XCT-COV-0021', 'XCT-COV-0022'],
  barrier: ['XCT-BAR-0014', 'XCT-BAR-0015', 'XCT-BAR-0016', 'XCT-BAR-0017', 'XCT-BAR-0018'],
}
const STRAIGHT = new Set(['s1', 'straights', 'riser', 'branch', 'tier2'])
const MAIN = new Set(['s1', 'straights', 'riser'])
export const hasOptions = (id: string) => STRAIGHT.has(id) || !!OPTS[id]

const TT = {
  en: { h: 'B-Line options', now: 'In the route now', pick: 'Choose', chosen: 'chosen', page: 'page', ours: 'Our no.', open: 'still open in the catalogue pattern: fill it from the catalogue page',
    drawn: 'The route is rebuilt with this option.', kept: 'Number changed; the 3D keeps the standard shape of this part: confirm the fit on the catalogue page.', reset: 'Back to the route\'s own number',
    none: 'The register has no catalogue numbers for this part.', key: 'Straight section: build the number', series: 'Series', mat: 'Finish', type: 'Type', width: 'Width', len: 'Length',
    route: 'Only widths 12–36 in, ladder rungs and steel are drawn in the route; other choices change the number only.', tap: 'Tap a part of the route, or a name below, to see every B-Line option for it with its catalogue numbers.',
    all: 'All rows', fits: 'For this route' },
  ar: { h: 'خيارات B-Line', now: 'في المسار الآن', pick: 'اختر', chosen: 'مختار', page: 'صفحة', ours: 'رقمنا', open: 'ما زال مفتوحًا في نمط الكتالوج: أكمله من صفحة الكتالوج',
    drawn: 'أُعيد بناء المسار بهذا الخيار.', kept: 'تغيّر الرقم؛ يبقى الشكل ثلاثي الأبعاد هو الشكل القياسي لهذه القطعة: أكّد الملاءمة من صفحة الكتالوج.', reset: 'العودة إلى رقم المسار',
    none: 'لا أرقام كتالوج لهذه القطعة في السجل.', key: 'المقطع المستقيم: ركّب الرقم', series: 'السلسلة', mat: 'التشطيب', type: 'النوع', width: 'العرض', len: 'الطول',
    route: 'المسار يرسم فقط عروض 12–36 بوصة والدرجات والفولاذ؛ الخيارات الأخرى تغيّر الرقم فقط.', tap: 'انقر قطعة في المسار أو اسمًا بالأسفل لترى كل خيارات B-Line لها بأرقام الكتالوج.',
    all: 'كل الصفوف', fits: 'لهذا المسار' },
}

export type Pick = { pn: string; fam: string; page: string; ours: string }
// fill the catalogue pattern for this route; what stays open is still in brackets
function fill(pn: string, sp: SysSpec, part: string) {
  const fin = sp.finish === 'G' ? 'G' : 'ZN'
  return pn.replace(/^9\(\*\)/, '9' + fin).replace(/^\((?:Prefix|Pre)\)/, `${sp.rail}${sp.finish}`).replace(/90\(\*\)/, part === 'vo' || part === 'vo2' ? '90VO' : '90(*)')
}
const isOpen = (pn: string) => /[(][^)]*[)]|‡|†/.test(pn)
// rows that suit this route: the width of the run, and the side-rail height where the code carries it
function suits(pn: string, part: string, sp: SysSpec) {
  const w = part === 'vo2' || part === 'branch' ? 12 : sp.w
  const fw = /^\((?:Prefix|Pre)\)-(\d{2})-/.exec(pn)
  if (fw) return +fw[1] === w
  const rail = /^9\(\*\)-(80|82|90)\d([4-7])(?:$|-)/.exec(pn)
  if (rail) return +rail[2] === sp.rail
  const tr = /^9\(\*\)-55(\d{2})-/.exec(pn)
  if (tr) return +tr[1] === w
  return true
}

export default function TrayOptions({ part, name, pnNow, spec, lang, chosen, onChoose, onSpec, parts, onOpen }: {
  part: string | null; name: string; pnNow?: string; spec: SysSpec; lang: 'en' | 'ar'; chosen?: Pick
  onChoose: (p: Pick | null) => void; onSpec: (s: Partial<SysSpec>) => void
  parts: { id: string; n: string; pn?: string }[]; onOpen: (id: string) => void
}) {
  const t = TT[lang]
  const [keys, setKeys] = useState<Record<string, Key> | null>(null)
  const [all, setAll] = useState(false)
  const [msg, setMsg] = useState('')
  useEffect(() => { let on = true; keysP ??= fetch('eaton/traykeys.json').then(r => (r.ok ? r.json() : null)).catch(() => null); keysP.then(k => { if (on) setKeys(k) }); return () => { on = false } }, [])
  useEffect(() => { setMsg('') }, [part])
  const fams = useMemo(() => (part ? (OPTS[part] ?? []).map(x => FAMS.find(f => f.x === x)).filter((f): f is RFam => !!f) : []), [part])

  if (!part) return <section className="dcard tro">
    <h3>{t.h}</h3><p className="note">{t.tap}</p>
    <div className="tro-parts">{parts.filter(p => hasOptions(p.id)).map(p => <button key={p.id} onClick={() => onOpen(p.id)}>{p.n}{p.pn && <code>{p.pn}</code>}</button>)}</div>
  </section>

  // straight sections: the catalogue's numbering key for the four steel side-rail heights
  const keyFor = (series: string) => STEEL_KEYS.map(k => keys?.[k]).find(k => k && series in k.series)
  // the boxes show the chosen number when one is chosen, else the route's own
  const cm = chosen ? /^(\d{3})(SS4|SS6|G|P)(SB|\d{2})-(\d{2})-(\d{3})$/.exec(chosen.pn) : null
  const cur = { series: cm?.[1] ?? spec.series, mat: cm?.[2] ?? spec.finish, type: cm?.[3] ?? pad2(spec.rung), width: cm?.[4] ?? pad2(part === 'branch' || part === 'tier2' ? 12 : spec.w) }
  const K = keyFor(cur.series)
  const lens = K?.series[cur.series] ?? []
  const curLen = cm ? +cm[5] : spec.len ?? (spec.series.startsWith('2') ? 144 : 240)
  const setStr = (o: { series?: string; mat?: string; type?: string; width?: string; len?: string }) => {
    const series = o.series ?? cur.series, mat = o.mat ?? cur.mat, type = o.type ?? cur.type
    const width = o.width ?? cur.width
    const kk = keyFor(series), len = o.len ?? (kk?.series[series]?.includes(String(curLen)) ? String(curLen) : kk?.series[series]?.[0] ?? String(curLen))
    const pn = `${series}${mat}${type}-${width}-${len}`
    const drawable = MAIN.has(part) && type !== 'SB' && +width >= 12 && +width <= 36 && (mat === 'G' || mat === 'P')
    if (drawable) {
      onSpec({ series, rail: SERIES.find(s => s.id === series)?.rail ?? spec.rail, finish: mat as 'G' | 'P', rung: +type, w: +width, len: +len }); onChoose(null); setMsg(t.drawn)
    } else { onChoose({ pn, fam: 'Straight Section Part Numbering', page: kk?.page ?? '', ours: '' }); setMsg(t.kept) }
  }
  const choose = (f: RFam, v: [string, string, string]) => {
    const pn = fill(v[0], spec, part)
    // a 90° bend or tee of this width at another radius: the route can draw it
    const m = /^\d[GP]-(\d{2})-(90HB|90VO|HT)(\d{2})$/.exec(pn)
    if (m && (part === 'hb' || part === 'vo' || part === 'tee') && +m[1] === spec.w && [12, 24, 36, 48].includes(+m[3]) && ((m[2] === 'HT') === (part === 'tee'))) {
      onSpec({ rad: +m[3] }); onChoose(null); setMsg(t.drawn); return
    }
    onChoose({ pn, fam: f.n, page: f.p, ours: v[1] }); setMsg(t.kept)
  }
  return <section className="dcard tro" aria-live="polite">
    <h3>{t.h}: {name}</h3>
    <p className="tro-now">{t.now}: <code>{chosen?.pn ?? pnNow ?? '—'}</code>{chosen && <> <b className="px-cf">{t.chosen}</b> <button className="linkish" onClick={() => { onChoose(null); setMsg('') }}>{t.reset}</button></>}</p>
    {chosen && <p className="note">{t.kept} {chosen.fam}{chosen.page && ` · ${t.page} ${chosen.page}`}</p>}
    {msg && !chosen && <p className="note" role="status">{msg}</p>}
    {STRAIGHT.has(part) && <div className="tro-key">
      <h4>{t.key}{K && ` · ${t.page} ${K.page}`}</h4>
      {!keys ? <p className="note">{t.none}</p> : <div className="row">
        <label>{t.series}<select value={cur.series} onChange={e => setStr({ series: e.target.value })}>{STEEL_KEYS.flatMap(k => Object.keys(keys[k]?.series ?? {})).map(s => <option key={s} value={s}>{s} ({SERIES.find(x => x.id === s)?.rail ?? '?'}" rail)</option>)}</select></label>
        <label>{t.mat}<select value={cur.mat} onChange={e => setStr({ mat: e.target.value })}>{(K?.mat ?? []).map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select></label>
        <label>{t.type}<select value={cur.type} onChange={e => setStr({ type: e.target.value })}>{(K?.type ?? []).map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select></label>
        <label>{t.width}<select value={cur.width} onChange={e => setStr({ width: e.target.value })}>{(K?.width ?? []).map(w => <option key={w} value={w}>{w}"</option>)}</select></label>
        <label>{t.len}<select value={String(curLen)} onChange={e => setStr({ len: e.target.value })}>{lens.map(l => <option key={l} value={l}>{l} · {K?.len[l] ?? ''}</option>)}</select></label>
      </div>}
      <p className="note">{t.route}</p>
    </div>}
    {fams.length > 0 && <label className="chk tro-all"><input type="checkbox" checked={all} onChange={e => setAll(e.target.checked)} /> {all ? t.all : t.fits}</label>}
    {fams.map((f, i) => {
      const rows = f.v.filter(v => all || suits(v[0], part, spec))
      return <details key={f.x} className="tro-fam" open={i === 0}>
        <summary><b>{f.n}</b> <small>{t.page} {f.p} · {rows.length}</small></summary>
        <div className="tro-rows">{rows.map(v => { const pn = fill(v[0], spec, part), on = chosen?.pn === pn || (!chosen && pnNow === pn)
          return <button key={v[1]} className={on ? 'on' : ''} aria-pressed={on} onClick={() => choose(f, v)} title={isOpen(pn) ? t.open : ''}>
            <code>{pn}</code>{isOpen(pn) && <small className="px-cf">{t.open}</small>}</button> })}</div>
      </details> })}
    {!STRAIGHT.has(part) && !fams.length && <p className="note">{t.none}</p>}
  </section>
}
