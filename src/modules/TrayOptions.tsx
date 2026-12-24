// Every B-Line option for the part opened in the tray route window, with its catalogue numbers from the register.
// The numbers are filled in for this route (width, side-rail height, finish) where the catalogue pattern allows;
// a letter the catalogue leaves open stays marked. Choosing an option that the route can draw (series, rung, width,
// length, finish, bend radius) rebuilds the route; any other option replaces the part's number and the 3D keeps
// the standard shape, marked to confirm.
import { useEffect, useMemo, useState } from 'react'
import { FAMS, KIND_CODE, SYSTEMS, type RFam } from '../lib/blineLookup'
import { KIND_ORDER } from '../content/tray/kinds'
import { SERIES } from '../content/trayDesign'
import { SYS_SERIES, SYS_RAD, type SysSpec, type TraySys } from '../content/traySystem'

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
// the B-Line tray systems (product lines of the catalogue); Series 2-5 fittings are shared by steel, aluminium and stainless
export const TRAY_SYS = ['ST', 'S1', 'AL', 'SS', 'KR', 'FG', 'FX', 'KS', 'CC']
const famsOf = (sys: string) => FAMS.filter(f => f.s === sys || (f.s === 'FT' && (sys === 'ST' || sys === 'AL' || sys === 'SS')))
// which kind of component each part of the route is
const PART_KIND: Record<string, string> = { s1: 'STR', straights: 'STR', riser: 'STR', branch: 'STR', tier2: 'STR', vo: 'FIT', vo2: 'FIT', hb: 'FIT', tee: 'FIT', red: 'FIT',
  splice: 'SPL', exp: 'SPL', jumper: 'GND', earth: 'GND', holddown: 'HDG', guide: 'HDG', trapeze: 'SUP', riserpost: 'SUP', cover: 'COV', cover2: 'COV', barrier: 'BAR' }
// the fitting type a part of the route is, by the letters in the catalogue number
const PART_RE: Record<string, RegExp> = { hb: /HB/, vo: /VO|VI|\d0\(\*\)/, vo2: /VO|VI|\d0\(\*\)/, tee: /HT|HX|HY|VT/, red: /SR|RR|LR|OFSP/ }
const SYS_KEYS: Record<string, string[]> = { AL: ['XCT-STR-0014', 'XCT-STR-0015', 'XCT-STR-0016', 'XCT-STR-0017', 'XCT-STR-0018'], SS: ['XCT-STR-0023', 'XCT-STR-0024', 'XCT-STR-0025'] }
const STRAIGHT = new Set(['s1', 'straights', 'riser', 'branch', 'tier2'])
const MAIN = new Set(['s1', 'straights', 'riser'])
export const hasOptions = (id: string) => STRAIGHT.has(id) || !!OPTS[id] || !!PART_KIND[id]

const TT = {
  en: { h: 'B-Line options', now: 'In the route now', pick: 'Choose', chosen: 'chosen', page: 'page', ours: 'Our no.', open: 'still open in the catalogue pattern: fill it from the catalogue page',
    drawn: 'The route is rebuilt with this option.', kept: 'Number changed; the 3D keeps the standard shape of this part: confirm the fit on the catalogue page.', reset: 'Back to the route\'s own number',
    none: 'The register has no catalogue numbers for this part.', key: 'Straight section: build the number', series: 'Series', mat: 'Finish', type: 'Type', width: 'Width', len: 'Length',
    route: 'The route draws steel, aluminium and stainless sections 12–36 in wide, as ladder (rungs) or solid bottom; other choices change the number only.', tap: 'Tap a part in the window above, or in Parts of the route, to see its B-Line options with catalogue numbers.', opts0: 'B-Line options',
    all: 'All rows', fits: 'For this route', sys: 'Tray system', comps: 'Components of', fam: 'families', nos: 'catalogue numbers', noRows: 'numbered on the catalogue page (no number list in the register)',
    other: 'The 3D window above shows a run of this cable channel with its own catalogue numbers; all its parts and numbers are listed below.', fx: 'The 3D window above shows a Flextray wire basket route, with supports every 2.4 m (its 8 ft load-chart limit). Its parts and catalogue numbers are listed below.', parts: 'Parts of the route' },
  ar: { h: 'خيارات B-Line', now: 'في المسار الآن', pick: 'اختر', chosen: 'مختار', page: 'صفحة', ours: 'رقمنا', open: 'ما زال مفتوحًا في نمط الكتالوج: أكمله من صفحة الكتالوج',
    drawn: 'أُعيد بناء المسار بهذا الخيار.', kept: 'تغيّر الرقم؛ يبقى الشكل ثلاثي الأبعاد هو الشكل القياسي لهذه القطعة: أكّد الملاءمة من صفحة الكتالوج.', reset: 'العودة إلى رقم المسار',
    none: 'لا أرقام كتالوج لهذه القطعة في السجل.', key: 'المقطع المستقيم: ركّب الرقم', series: 'السلسلة', mat: 'التشطيب', type: 'النوع', width: 'العرض', len: 'الطول',
    route: 'المسار يرسم مقاطع الفولاذ والألمنيوم والفولاذ المقاوم للصدأ بعروض 12–36 بوصة، سلّمًا (درجات) أو حوضًا مصمت القاع؛ الخيارات الأخرى تغيّر الرقم فقط.', tap: 'انقر قطعة في النافذة أعلاه أو في قطع المسار لترى خيارات B-Line لها بأرقام الكتالوج.', opts0: 'خيارات B-Line',
    all: 'كل الصفوف', fits: 'لهذا المسار', sys: 'منظومة الحامل', comps: 'مكونات', fam: 'عائلة', nos: 'رقم كتالوج', noRows: 'مرقّمة في صفحة الكتالوج (لا قائمة أرقام في السجل)',
    other: 'تعرض النافذة أعلاه مسارًا لقناة الكابلات هذه بأرقام كتالوجها الخاصة؛ كل أجزائها وأرقامها مدرجة أدناه.', fx: 'تعرض النافذة أعلاه مسار سلال Flextray السلكية، بدعامات كل 2.4 م (حد جدول أحمالها 8 أقدام). أجزاؤها وأرقام كتالوجها مدرجة أدناه.', parts: 'قطع المسار' },
}

export type Pick = { pn: string; fam: string; page: string; ours: string }
// fill the catalogue pattern for this route; what stays open is still in brackets
// the material letters each system puts in a catalogue number (fittings L-3, M-14, KR-17; hardware 9(*))
const ss = (sp: SysSpec) => sp.ss ?? 'SS6'
const prefixOf = (sp: SysSpec) => ({ ST: `${sp.rail}${sp.finish}`, S1: `1${sp.rail}${sp.finish}`, AL: `${sp.rail}A`, SS: `${sp.rail}${ss(sp)}`, FG: `${sp.rail}FV`, KR: `KR${sp.rail}A09` })[sp.sys ?? 'ST']
const hwOf = (sp: SysSpec) => ({ ST: sp.finish === 'G' ? 'G' : 'ZN', S1: sp.finish === 'G' ? 'G' : 'ZN', AL: 'A', SS: ss(sp), FG: 'SS6', KR: 'A' })[sp.sys ?? 'ST']
function fill(pn: string, sp: SysSpec, part: string) {
  return pn.replace(/^9\(\*\)/, '9' + hwOf(sp)).replace(/^\((?:Prefix|Pre)\)/, prefixOf(sp)).replace(/90\(\*\)/, part === 'vo' || part === 'vo2' ? '90VO' : '90(*)')
}
const sysName = (x: string) => SYSTEMS[x] ?? x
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

export default function TrayOptions({ part, name, pnNow, spec, lang, chosen, onChoose, onSpec, sys, onSys }: {
  sys: string; onSys: (s: string) => void
  part: string | null; name: string; pnNow?: string; spec: SysSpec; lang: 'en' | 'ar'; chosen?: Pick
  onChoose: (p: Pick | null) => void; onSpec: (s: Partial<SysSpec>) => void
}) {
  const t = TT[lang]
  const [keys, setKeys] = useState<Record<string, Key> | null>(null)
  const [all, setAll] = useState(false)
  const [msg, setMsg] = useState('')
  useEffect(() => { let on = true; keysP ??= fetch('eaton/traykeys.json').then(r => (r.ok ? r.json() : null)).catch(() => null); keysP.then(k => { if (on) setKeys(k) }); return () => { on = false } }, [])
  useEffect(() => { setMsg('') }, [part])
  const steel = sys === 'ST'
  // the route is drawn in this system: its numbers are filled in for the route
  const routeSys = (spec.sys ?? 'ST') === sys
  const fams = useMemo(() => (!part ? [] : steel ? (OPTS[part] ?? []).map(x => FAMS.find(f => f.x === x)).filter((f): f is RFam => !!f)
    : famsOf(sys).filter(f => f.k === PART_KIND[part] && f.v.some(v => !PART_RE[part] || PART_RE[part].test(v[0])))
      .map(f => (PART_RE[part] ? { ...f, v: f.v.filter(v => PART_RE[part].test(v[0])) } : f))), [part, sys, steel])
  const mine = useMemo(() => famsOf(sys), [sys])
  const head = <details className="tro-sysd">
    <summary><b>{t.sys}:</b> {sysName(sys)}</summary>
    <div className="tro-sys" role="group" aria-label={t.sys}>{TRAY_SYS.filter(x => SYSTEMS[x]).map(x => { const fs = FAMS.filter(f => f.s === x)
      return <button key={x} className={x === sys ? 'on' : ''} aria-pressed={x === sys} onClick={() => onSys(x)}><b>{sysName(x)}</b><small>{fs.length} {t.fam} · {fs.reduce((a, f) => a + f.v.length, 0)} {t.nos}</small></button> })}</div>
  </details>
  const comps = <details className="tro-comps">
    <summary><b>{t.comps} {SYSTEMS[sys]}</b></summary>
    {KIND_ORDER.map(k => { const fs = mine.filter(f => f.k === k); return fs.length ? <details key={k} className="tro-fam">
      <summary><b>{lang === 'ar' ? KIND_CODE[k]?.[1] : KIND_CODE[k]?.[0]}</b> <small>{fs.length} {t.fam}</small></summary>
      {fs.map(f => <div key={f.x} className="tro-cf"><p><b>{f.n}</b> <small>{t.page} {f.p}</small></p>
        {f.v.length ? <div className="tro-codes">{f.v.map(v => <code key={v[1]}>{v[0]}</code>)}</div> : <p className="note">{t.noRows}</p>}</div>)}
    </details> : null })}
  </details>

  if (!part) return <section className="dcard tro">
    <h3>{t.opts0}</h3>
    {head}
    {(sys === 'KS' || sys === 'CC') && <p className="note">{t.other}</p>}{sys === 'FX' && <p className="note">{t.fx}</p>}
    {comps}
    <p className="note">{t.tap}</p>
  </section>

  // straight sections: the catalogue's numbering key for the four steel side-rail heights
  const keyList = steel ? STEEL_KEYS : SYS_KEYS[sys] ?? []
  const keyFor = (series: string) => keyList.map(k => keys?.[k]).find(k => k && series in k.series)
  // the boxes show the chosen number when one is chosen, else the route's own
  const cm = chosen ? /^(H?\d{2,3})(SS4|SS6|A|G|P)(SB|VB|\d{2})-(\d{2})-(\d{3})$/.exec(chosen.pn) : null
  const k0 = keyList.map(k => keys?.[k]).find(Boolean)
  const cur = { series: cm?.[1] ?? (routeSys ? spec.series : Object.keys(k0?.series ?? {})[0] ?? ''), mat: cm?.[2] ?? (steel ? spec.finish : sys === 'SS' && routeSys ? ss(spec) : k0?.mat[0]?.[0] ?? ''), type: cm?.[3] ?? (spec.bottom && spec.bottom !== 'lad' ? spec.bottom.toUpperCase() : pad2(spec.rung)), width: cm?.[4] ?? pad2(part === 'branch' || part === 'tier2' ? 12 : spec.w) }
  const K = keyFor(cur.series)
  const lens = K?.series[cur.series] ?? []
  const curLen = cm ? +cm[5] : spec.len ?? (spec.series.startsWith('2') ? 144 : 240)
  const setStr = (o: { series?: string; mat?: string; type?: string; width?: string; len?: string }) => {
    const series = o.series ?? cur.series, mat = o.mat ?? cur.mat, type = o.type ?? cur.type
    const width = o.width ?? cur.width
    const kk = keyFor(series), len = o.len ?? (kk?.series[series]?.includes(String(curLen)) ? String(curLen) : kk?.series[series]?.[0] ?? String(curLen))
    const pn = `${series}${mat}${type}-${width}-${len}`
    const sy: TraySys = mat === 'A' ? 'AL' : mat.startsWith('SS') ? 'SS' : 'ST'
    const rail = sy === 'ST' ? SERIES.find(s => s.id === series)?.rail : SYS_SERIES[sy].find(s => s.id === series)?.rail
    const lad = /^\d{2}$/.test(type), drawable = !!rail && MAIN.has(part) && (lad || type === 'SB' || (sy === 'ST' && type === 'VB')) && +width >= 12 && +width <= 36
    if (drawable) {
      onSpec({ sys: sy, series, rail, ...(sy === 'ST' ? { finish: mat as 'G' | 'P' } : {}), ...(sy === 'SS' ? { ss: mat as 'SS4' | 'SS6' } : {}), rung: lad ? +type : spec.rung, bottom: lad ? 'lad' : (type.toLowerCase() as 'vb' | 'sb'), w: +width, len: +len }); onChoose(null); setMsg(t.drawn)
    } else { onChoose({ pn, fam: 'Straight Section Part Numbering', page: kk?.page ?? '', ours: '' }); setMsg(t.kept) }
  }
  const choose = (f: RFam, v: [string, string, string]) => {
    const pn = routeSys ? fill(v[0], spec, part) : v[0]
    // a 90° bend or tee of this width at another radius: the route can draw it
    const m = /^(?:\d(?:G|P|A|SS4|SS6|FV)|1\d[GP]|KR\dA09)-(\d{2})-(90HB|90VO|HT)(\d{2})$/.exec(pn)
    if (routeSys && m && (part === 'hb' || part === 'vo' || part === 'tee') && +m[1] === spec.w && SYS_RAD[spec.sys ?? 'ST'].includes(+m[3]) && ((m[2] === 'HT') === (part === 'tee'))) {
      onSpec({ rad: +m[3] }); onChoose(null); setMsg(t.drawn); return
    }
    onChoose({ pn, fam: f.n, page: f.p, ours: v[1] }); setMsg(t.kept)
  }
  return <section className="dcard tro" aria-live="polite">
    {head}
    <h3>{t.h}: {name}</h3>
    <p className="tro-now">{t.now}: <code>{chosen?.pn ?? pnNow ?? '—'}</code>{chosen && <> <b className="px-cf">{t.chosen}</b> <button className="linkish" onClick={() => { onChoose(null); setMsg('') }}>{t.reset}</button></>}</p>
    {chosen && <p className="note">{t.kept} {chosen.fam}{chosen.page && ` · ${t.page} ${chosen.page}`}</p>}
    {msg && !chosen && <p className="note" role="status">{msg}</p>}
    {STRAIGHT.has(part) && keyList.length > 0 && <div className="tro-key">
      <h4>{t.key}{K && ` · ${t.page} ${K.page}`}</h4>
      {!keys ? <p className="note">{t.none}</p> : <div className="row">
        <label>{t.series}<select value={cur.series} onChange={e => setStr({ series: e.target.value })}>{keyList.flatMap(k => Object.keys(keys[k]?.series ?? {})).map(s => <option key={s} value={s}>{s} ({SERIES.find(x => x.id === s)?.rail ?? '?'}" rail)</option>)}</select></label>
        <label>{t.mat}<select value={cur.mat} onChange={e => setStr({ mat: e.target.value })}>{(K?.mat ?? []).map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select></label>
        <label>{t.type}<select value={cur.type} onChange={e => setStr({ type: e.target.value })}>{(K?.type ?? []).map(([c, n]) => <option key={c} value={c}>{c} · {n}</option>)}</select></label>
        <label>{t.width}<select value={cur.width} onChange={e => setStr({ width: e.target.value })}>{(K?.width ?? []).map(w => <option key={w} value={w}>{w}"</option>)}</select></label>
        <label>{t.len}<select value={String(curLen)} onChange={e => setStr({ len: e.target.value })}>{lens.map(l => <option key={l} value={l}>{l} · {K?.len[l] ?? ''}</option>)}</select></label>
      </div>}
      <p className="note">{t.route}</p>
    </div>}
    {fams.length > 0 && <label className="chk tro-all"><input type="checkbox" checked={all} onChange={e => setAll(e.target.checked)} /> {all ? t.all : t.fits}</label>}
    {fams.map((f, i) => {
      const fit = f.v.filter(v => routeSys ? suits(v[0], part, spec) : !/^\((?:Prefix|Pre)\)-(\d{2})-/.test(v[0]) || suits(v[0], part, spec))
      const rows = all || !fit.length ? f.v : fit
      return <details key={f.x} className="tro-fam" open={i === 0}>
        <summary><b>{f.n}</b> <small>{t.page} {f.p} · {rows.length}</small></summary>
        <div className="tro-rows">{rows.map(v => { const pn = routeSys ? fill(v[0], spec, part) : v[0], on = chosen?.pn === pn || (!chosen && pnNow === pn)
          return <button key={v[1]} className={on ? 'on' : ''} aria-pressed={on} onClick={() => choose(f, v)} title={isOpen(pn) ? t.open : ''}>
            <code>{pn}</code>{isOpen(pn) && <small className="px-cf">{t.open}</small>}</button> })}</div>
      </details> })}
    {!fams.length && !(STRAIGHT.has(part) && keyList.length) && <p className="note">{t.none}</p>}
  </section>
}
