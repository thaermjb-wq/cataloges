// The overview of a subject, always in the same order, as idea cards. Topics 1-5, 8 and 10 are written
// (content/overview.ts); topics 6, 7, 9 and 11 are built from the facility data, so every quantity
// shown comes with how it was counted: items per skid x skids per facility x facilities you count.
import { useMemo, useState, type ReactNode } from 'react'
import { useLang } from '../i18n'
import { FAC, FACILITIES, ITEMS, IT_ORDER, LOC_TX, ZONE_TX, facTotals, type Facility, type It } from '../content/facilities'
import { SUBJECTS, type GroupId, type OCard, type SubjectId } from '../content/overview'
import { useGroupData, type GFam } from '../lib/groupData'
import { IdeaFlow, Topic, type Idea, type Tx } from './Ideas'
import { InLearn } from '../lib/embed'

const H: Record<string, [Tx, Tx, Tx?]> = {
  // [title for a segment, title for a product subject, one-line lead]
  out: [['What it produces', 'ماذا ينتج'], ['What it does', 'ماذا يفعل']],
  where: [['Where it is found', 'أين يوجد'], ['Where it is used', 'أين يُستخدم']],
  hist: [['A short history', 'تاريخ موجز'], ['A short history', 'تاريخ موجز']],
  parts: [['What it consists of, and how each part works', 'مما يتكون، وكيف يعمل كل جزء'], ['What it consists of, and how each part works', 'مما يتكون، وكيف يعمل كل جزء']],
  link: [['How the parts connect', 'كيف ترتبط الأجزاء'], ['How the parts connect', 'كيف ترتبط الأجزاء'], ['Read the arrows: each step feeds the next.', 'اتبع الأسهم: كل خطوة تغذي التالية.']],
  fac: [['The facilities there', 'المنشآت هناك'], ['Where they are installed, facility by facility', 'أين تُركّب، منشأةً بمنشأة']],
  inout: [['Opportunities indoors and outdoors, and where exactly', 'الفرص في الداخل والخارج، وأين بالضبط'], ['Indoors and outdoors, and where exactly', 'في الداخل والخارج، وأين بالضبط'], ['Outdoors means the process area, usually a hazardous zone; indoors means buildings and shelters, usually a safe area.', 'الخارج يعني منطقة العملية وغالبًا نطاقًا خطرًا، والداخل يعني المباني والمظلات وغالبًا منطقة آمنة.']],
  serve: [['How it serves other places', 'كيف يخدم الأماكن الأخرى'], ['How it serves the site', 'كيف يخدم الموقع']],
  need: [['What each area needs, why, and its zone rating', 'ماذا تحتاج كل منطقة، ولماذا، وتصنيف نطاقها'], ['What each facility needs, why, and its zone rating', 'ماذا تحتاج كل منشأة، ولماذا، وتصنيف نطاقها'], ['First the need and why, then the product: the gas group and temperature class set the rating the product must have.', 'الحاجة وسببها أولًا ثم المنتج: مجموعة الغاز وفئة الحرارة تحددان التصنيف المطلوب للمنتج.']],
  tech: [['New technology, and what it requires', 'التقنيات الجديدة وما تتطلبه'], ['New technology, and what it requires', 'التقنيات الجديدة وما تتطلبه']],
  fams: [['The catalogue families', 'عائلات الكتالوج'], ['The catalogue families: IECEx / ATEX and NEC / CEC', 'عائلات الكتالوج: IECEx / ATEX وNEC / CEC'], ['From the manufacturer catalogues and the team\'s research, split by the two philosophies. Always check the latest catalogue revision and certificate before quoting.', 'من كتالوجات الصانع وبحث الفريق، مقسمة حسب الفلسفتين. تحقق دائمًا من أحدث إصدار للكتالوج والشهادة قبل التسعير.']],
  size: [['The opportunity size, and the logic behind it', 'حجم الفرصة والمنطق وراءه'], ['The opportunity size, and the logic behind it', 'حجم الفرصة والمنطق وراءه'], ['No guesses: quantities are counted from the facility models, and you set how many facilities you are looking at. Money is left out on purpose: prices come from your own commercial offer.', 'بلا تخمين: تُعد الكميات من نماذج المنشآت، وأنت تحدد عدد المنشآت التي تدرسها. والمال مستبعد عمدًا: الأسعار تأتي من عرضك التجاري.']],
}
const ORDER = ['out', 'where', 'hist', 'parts', 'fams', 'link', 'fac', 'inout', 'serve', 'need', 'tech', 'size'] as const
const GROUPS: SubjectId[] = ['lcs', 'db', 'comp', 'jb', 'light']

// which detail of the illustration window each written card stands for (same order as content/overview.ts)
const F = (fac: string, skid?: string) => ['fac:' + fac, ...(skid ? ['skid:' + skid] : [])]
const VIEWS: Partial<Record<SubjectId, Partial<Record<'parts' | 'link' | 'out', (string[] | null)[]>>>> = {
  up: { parts: [F('wellpad'), F('wellpad', 'tree'), F('wellpad', 'pumpjack'), F('manifold'), F('gosp'), F('offshore'), F('gosp', 'sub')],
    link: [F('wellpad'), F('wellpad', 'tree'), F('manifold'), F('gosp'), F('gosp', 'crudepumps')] },
  mid: { parts: [F('gasplant'), F('pipeline'), F('tankfarm'), F('jetty'), F('lng')],
    link: [F('gasplant', 'slug'), F('gasplant'), F('pipeline'), F('tankfarm'), F('jetty')] },
  down: { parts: [F('refinery', 'cdu'), F('refinery', 'fcc'), F('refinery', 'sulfur'), F('refinery', 'ccr'), F('refinery', 'blend'), F('petchem')],
    link: [F('refinery', 'blend'), F('refinery', 'cdu'), F('refinery', 'hcu'), F('refinery', 'blend'), F('refinery', 'blend')] },
  lcs: { out: [['prod:st'], ['prod:st'], ['prod:st']], parts: [['prod:st'], ['prod:st'], ['prod:st'], ['prod:st'], ['prod:st'], ['prod:exd']],
    link: [null, null, ['prod:st'], null] },
  db: { out: [['prod:db'], ['prod:sg'], ['prod:db']], parts: [['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], null],
    link: [['prod:sg'], ['prod:db'], ['prod:db'], null] },
  comp: { parts: [['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], ['prod:db']], link: [['prod:db'], ['prod:db'], ['prod:db'], ['prod:db'], ['prod:db']] },
  jb: { out: [['item:jb'], ['item:ijb'], ['item:ijb']], parts: [['item:jb'], ['item:jb'], ['item:jb'], ['item:jb'], ['item:jb'], ['item:ijb']],
    link: [null, ['item:jb'], null, null] },
  light: { out: [['item:light'], ['item:emlt'], null], parts: [['item:light'], ['item:flood'], ['item:light'], ['item:emlt'], ['item:light'], ['item:flood']],
    link: [null, null, ['item:light'], ['item:emlt']] },
  tray: { parts: [['part:s1'], ['part:hb'], ['part:trapeze'], ['part:splice'], null],
    link: [null, ['part:s1'], ['part:branch'], ['part:vo']] },
}
const first = (s: string) => (s.match(/^.*?[.!?؟](\s|$)/)?.[0] ?? s).trim()
const toIdeas = (cs: OCard[], pre: string, vs?: (string[] | null)[]): Idea[] => cs.map((x, i) => ({ id: `${pre}${i}`, t: x.t, g: x.g, b: [x.b], v: vs?.[i] ?? undefined }))
const sum = (t: Partial<Record<It, number>>, ks: It[]) => ks.reduce((a, k) => a + (t[k] ?? 0), 0)

function ItemTable({ rows, lang }: { rows: [It, number][]; lang: 'en' | 'ar' }) {
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  return <div className="scroll-x"><table className="otab"><thead><tr><th>{lang === 'ar' ? 'المنتج' : 'Product'}</th><th>{lang === 'ar' ? 'العدد' : 'Qty'}</th><th>{lang === 'ar' ? 'لماذا يلزم' : 'Why it is needed'}</th><th>{lang === 'ar' ? 'الحماية المطلوبة' : 'Protection it needs'}</th></tr></thead>
    <tbody>{rows.map(([k, n]) => <tr key={k}><td><b>{T(ITEMS[k].n)}</b></td><td>{n}</td><td>{T(ITEMS[k].d)}</td><td dir="ltr">{ITEMS[k].ex}</td></tr>)}</tbody></table></div>
}

export default function Overview({ subject, visual, visualAt = 'fac' }: { subject: SubjectId | SubjectId[]; visual?: ReactNode; visualAt?: string }) {
  const { lang } = useLang()
  const T = (x: Tx) => (lang === 'ar' ? x[1] : x[0])
  const list = Array.isArray(subject) ? subject : [subject]
  const [sid, setSid] = useState<SubjectId>(list[0])
  const S = SUBJECTS[sid]
  const isSeg = !!S.facs
  const facs: Facility[] = useMemo(() => (S.facs ? S.facs.map(id => FAC[id]).filter(Boolean) : FACILITIES), [S])
  const keys: It[] = useMemo(() => (S.items ?? IT_ORDER) as It[], [S])
  // units are counted without tray metres (unless the subject is the tray itself)
  const uk: It[] = useMemo(() => (keys.length > 1 ? keys.filter(k => k !== 'tray') : keys), [keys])
  const unit: Tx = sid === 'tray' ? ['m of tray', 'م من الحوامل'] : ['products', 'منتجًا']
  const [count, setCount] = useState<Record<string, number>>({})
  const n = (id: string) => count[id] ?? 1

  // facility cards
  const facIdeas: Idea[] = useMemo(() => {
    const fs = isSeg ? facs : [...facs].sort((a, b) => sum(facTotals(b), uk) - sum(facTotals(a), uk)).filter(f => sum(facTotals(f), keys) > 0)
    return fs.map(f => {
      const tot = facTotals(f)
      return { id: 'f-' + f.id, t: f.n, v: isSeg ? F(f.id) : undefined, g: isSeg ? [first(f.d[0][0]), first(f.d[0][1])] as Tx : [`${sum(tot, uk)} ${unit[0]} in one typical facility`, `${sum(tot, uk)} ${unit[1]} في منشأة نموذجية واحدة`] as Tx,
        b: f.d.slice(0, 2),
        extra: <>
          {f.feeds.length > 0 && <p><b>{lang === 'ar' ? 'يرسل المنتج إلى: ' : 'Sends product to: '}</b>{f.feeds.map(x => FAC[x] ? T(FAC[x].n) : x).join(lang === 'ar' ? '، ' : ', ')}</p>}
          <p><b>{lang === 'ar' ? 'ما بداخلها: ' : 'What is inside: '}</b>{f.skids.map(s => `${T(s.n)}${(s.n2 ?? 1) > 1 ? ` ×${s.n2}` : ''}`).join(lang === 'ar' ? '، ' : ' · ')}</p>
          {!isSeg && <ItemTable lang={lang} rows={keys.filter(k => tot[k]).map(k => [k, tot[k]!])} />}
        </> }
    })
  }, [facs, isSeg, keys, uk, unit, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  // indoor / outdoor
  const ioIdeas: Idea[] = useMemo(() => facs.map(f => {
    const side = (loc: 'out' | 'in') => f.skids.filter(s => (loc === 'out' ? s.loc === 'out' : s.loc !== 'out'))
    const tally = (sk: Facility['skids']) => { const t: Partial<Record<It, number>> = {}; for (const s of sk) for (const [k, v] of Object.entries(s.items) as [It, number][]) if (keys.includes(k)) t[k] = (t[k] ?? 0) + v * (s.n2 ?? 1); return t }
    const o = tally(side('out')), i = tally(side('in'))
    const so = sum(o, uk), si = sum(i, uk)
    if (!isSeg && so + si === 0) return null
    const line = (sk: Facility['skids']) => <ul className="oio">{sk.map(s => { const its = keys.filter(k => s.items[k]); return its.length ? <li key={s.id}><b>{T(s.n)}{(s.n2 ?? 1) > 1 ? ` ×${s.n2}` : ''}</b> <small>{T(LOC_TX[s.loc])} · {s.zone === 'safe' ? (lang === 'ar' ? 'منطقة آمنة' : 'safe area') : `Zone ${s.zone}`}</small><br />{its.map(k => `${s.items[k]! * (s.n2 ?? 1)} × ${T(ITEMS[k].n)}`).join(lang === 'ar' ? '، ' : ', ')}</li> : null })}</ul>
    return { id: 'io-' + f.id, t: f.n, v: isSeg ? F(f.id) : undefined, g: [`Outdoors ${so} · indoors ${si} ${unit[0]}`, `في الخارج ${so} · في الداخل ${si} ${unit[1]}`] as Tx,
      extra: <div className="ocols"><div><h5>{lang === 'ar' ? 'في الخارج (منطقة العملية)' : 'Outdoors (process area)'}</h5>{line(side('out'))}</div><div><h5>{lang === 'ar' ? 'في الداخل والمظلات' : 'Indoors and shelters'}</h5>{line(side('in'))}</div></div>,
      b: f.opp.slice(0, 2) } as Idea
  }).filter(Boolean) as Idea[], [facs, keys, isSeg, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  // needs, why, zone rating
  const needIdeas: Idea[] = useMemo(() => facs.map(f => {
    const tot = facTotals(f)
    const rows = keys.filter(k => tot[k] && ITEMS[k]).map(k => [k, tot[k]!] as [It, number])
    if (!rows.length) return null
    const zones = [...new Set(f.skids.map(s => s.zone))].sort()
    return { id: 'n-' + f.id, t: f.n, v: isSeg ? F(f.id) : undefined, g: [`Gas group ${f.gas}, ${f.t} · ${zones.map(z => z === 'safe' ? 'safe area' : 'Zone ' + z).join(', ')}`, `مجموعة الغاز ${f.gas}، ${f.t} · ${zones.map(z => z === 'safe' ? 'منطقة آمنة' : 'النطاق ' + z).join('، ')}`] as Tx,
      b: [f.area], warn: zones.includes('0') || zones.includes('1'),
      extra: <>
        <ul className="oz">{zones.map(z => <li key={z}><b>{z === 'safe' ? (lang === 'ar' ? 'منطقة آمنة' : 'Safe area') : T(ZONE_TX[z] ?? [z, z])}</b>: {f.skids.filter(s => s.zone === z).map(s => T(s.n)).join(lang === 'ar' ? '، ' : ', ')}</li>)}</ul>
        <p className="note">{lang === 'ar' ? `المنتجات في هذه المنشأة يجب أن تكون مصنّفة على الأقل ${f.gas} و${f.t} للنطاق الذي تُركّب فيه (للتأكيد مع تصنيف المناطق في المشروع).` : `Products here must be rated at least ${f.gas} and ${f.t} for the zone they sit in (to confirm against the project's area classification).`}</p>
        <ItemTable lang={lang} rows={rows} />
      </> } as Idea
  }).filter(Boolean) as Idea[], [facs, keys, lang]) // eslint-disable-line react-hooks/exhaustive-deps

  // opportunity size: counted, with the logic shown
  const sizeKeys = keys.filter(k => facs.some(f => facTotals(f)[k]))
  const total: Partial<Record<It, number>> = {}
  for (const f of facs) { const t = facTotals(f); for (const k of sizeKeys) total[k] = (total[k] ?? 0) + (t[k] ?? 0) * n(f.id) }
  const top = [...sizeKeys].sort((a, b) => (total[b] ?? 0) - (total[a] ?? 0))
  const ex = facs[0], exSk = ex?.skids.find(s => s.items[sizeKeys[0]]), k0 = sizeKeys[0]
  const sizeIdeas: Idea[] = [
    { id: 'z-logic', t: ['How the size is counted', 'كيف يُحسب الحجم'], g: ['Items per skid × skids per facility × facilities you count.', 'المنتجات لكل وحدة × الوحدات لكل منشأة × عدد المنشآت.'],
      b: [['Each facility model lists its skids and buildings, how many of each, and the electrical items one skid needs (from typical layouts: one control station per motor, a light every 6 to 10 m of walkway, sockets every 30 to 50 m, a DB per area). Adding them gives one facility; multiplying by the number of facilities gives the opportunity in units.', 'يسرد نموذج كل منشأة وحداتها ومبانيها وعدد كل منها والمعدات الكهربائية التي تحتاجها الوحدة الواحدة (من ترتيبات نموذجية: محطة تحكم لكل محرك، وإنارة كل 6 إلى 10 م من الممر، ومقابس كل 30 إلى 50 م، ولوحة لكل منطقة). جمعها يعطي منشأة واحدة، وضربها في عدد المنشآت يعطي الفرصة بالوحدات.']],
      extra: ex && exSk && k0 ? <p className="ologic">{lang === 'ar' ? 'مثال: ' : 'Example: '}{T(ex.n)} · {T(exSk.n)}: {exSk.items[k0]} × {T(ITEMS[k0].n)} × {exSk.n2 ?? 1} {lang === 'ar' ? 'وحدة' : 'skids'} = <b>{exSk.items[k0]! * (exSk.n2 ?? 1)}</b>; {lang === 'ar' ? 'مجموع المنشأة' : 'whole facility'} = <b>{facTotals(ex)[k0]}</b></p> : null },
    { id: 'z-calc', t: ['Your count', 'عدّك أنت'], g: ['Set how many of each facility you are looking at; the totals follow.', 'حدد عدد كل منشأة تدرسها، وتتبعها المجاميع.'],
      extra: <div className="ocalc">
        <div className="ocalc-in">{facs.map(f => <label key={f.id}>{T(f.n)}<input type="number" min={0} max={999} value={n(f.id)} onChange={e => setCount(c => ({ ...c, [f.id]: Math.max(0, Math.min(999, +e.target.value || 0)) }))} /></label>)}</div>
        <div className="scroll-x"><table className="otab"><thead><tr><th>{lang === 'ar' ? 'المنتج' : 'Product'}</th>{facs.map(f => <th key={f.id}>{T(f.n)}<small> ×{n(f.id)}</small></th>)}<th>{lang === 'ar' ? 'المجموع' : 'Total'}</th></tr></thead>
          <tbody>{top.map(k => <tr key={k}><td>{T(ITEMS[k].n)}</td>{facs.map(f => <td key={f.id}>{(facTotals(f)[k] ?? 0) * n(f.id) || '—'}</td>)}<td><b>{total[k]}</b></td></tr>)}</tbody></table></div>
        <p className="note">{lang === 'ar' ? 'كميات نموذجية للتعليم: مخططات المشروع وجداول الكابلات تحدد الأرقام الفعلية.' : 'Typical quantities for teaching: the project\'s drawings and cable schedules decide the real numbers.'}</p>
      </div> },
    { id: 'z-where', t: ['Where the volume is, and why', 'أين الحجم ولماذا'], g: [`Largest: ${top.filter(k => uk.includes(k)).slice(0, 3).map(k => ITEMS[k].n[0]).join(', ')}.`, `الأكبر: ${top.filter(k => uk.includes(k)).slice(0, 3).map(k => ITEMS[k].n[1]).join('، ')}.`],
      b: facs.flatMap(f => f.opp.slice(0, 1)),
      extra: <ul className="oz">{[...facs].sort((a, b) => sum(facTotals(b), uk) * n(b.id) - sum(facTotals(a), uk) * n(a.id)).slice(0, 6).map(f => <li key={f.id}><b>{T(f.n)}</b>: {sum(facTotals(f), uk) * n(f.id)} {T(unit)}</li>)}</ul> },
  ]

  // the catalogue families (private library) and the group's reference tables
  const gd = useGroupData(GROUPS.includes(sid) ? (sid as GroupId) : undefined)
  const famTab = (fs: GFam[]) => <div className="scroll-x"><table className="otab"><thead><tr><th>{lang === 'ar' ? 'العائلة' : 'Family'}</th><th>{lang === 'ar' ? 'الاستخدام' : 'What it is for'}</th></tr></thead>
    <tbody>{fs.map(f => <tr key={f[0]}><td dir="ltr"><b>{f[0]}</b></td><td>{lang === 'ar' ? f[2] : f[1]}</td></tr>)}</tbody></table></div>
  const famIdeas: Idea[] = !GROUPS.includes(sid) ? [] : gd === undefined ? [{ id: 'fm-wait', t: ['Loading the catalogue families…', 'جارٍ تحميل عائلات الكتالوج…'], g: ['', ''] }]
    : !gd ? [{ id: 'fm-none', t: ['Catalogue families: in the private library', 'عائلات الكتالوج: في المكتبة الخاصة'], g: ['The family list comes from the private catalogue files, which are not part of this build.', 'قائمة العائلات تأتي من ملفات الكتالوج الخاصة، وليست ضمن هذا الإصدار.'] }]
    : [
      { id: 'fm-iec', t: ['IECEx / ATEX families (zones)', 'عائلات IECEx / ATEX (النطاقات)'], g: [`${gd.iec.length} families: ${gd.iec.slice(0, 4).map(f => f[0]).join(', ')}…`, `${gd.iec.length} عائلة: ${gd.iec.slice(0, 4).map(f => f[0]).join('، ')}…`], extra: famTab(gd.iec), tag: ['IEC', 'IEC'] },
      { id: 'fm-nec', t: ['NEC / CEC families (Class / Division)', 'عائلات NEC / CEC (الفئة / القسم)'], g: [`${gd.nec.length} families: ${gd.nec.slice(0, 4).map(f => f[0]).join(', ')}…`, `${gd.nec.length} عائلة: ${gd.nec.slice(0, 4).map(f => f[0]).join('، ')}…`], extra: famTab(gd.nec), tag: ['NEC', 'NEC'] },
      ...gd.tables.map((tb, i) => ({ id: 'fm-t' + i, t: tb.t, g: tb.g,
        extra: <div className="scroll-x"><table className="otab"><thead><tr>{tb.h.map((h, k) => <th key={k}>{T(h)}</th>)}</tr></thead><tbody>{tb.rows.map((r, k) => <tr key={k}>{r.map((x, j) => <td key={j} dir={j ? 'ltr' : undefined}>{x}</td>)}</tr>)}</tbody></table></div> }) as Idea),
    ]
  const ideas: Record<string, Idea[]> = {
    fams: famIdeas,
    out: toIdeas(S.out, 'o', VIEWS[sid]?.out), where: toIdeas(S.where, 'w'), hist: toIdeas(S.hist, 'h'), parts: toIdeas(S.parts, 'p', VIEWS[sid]?.parts), link: toIdeas(S.link, 'l', VIEWS[sid]?.link),
    fac: facIdeas, inout: ioIdeas, serve: toIdeas(S.serve, 's'), need: needIdeas, tech: toIdeas(S.tech, 't'), size: sizeIdeas,
  }
  const chain = new Set(['hist', 'link'])
  const OD = ORDER.filter(k => k !== 'fams' || GROUPS.includes(sid))
  const ctx = S.n
  return <div className="overview">
    {list.length > 1 && <div className="osub" role="tablist">{list.map(x => <button key={x} role="tab" aria-selected={x === sid} className={x === sid ? 'on' : ''} onClick={() => setSid(x)}>{T(SUBJECTS[x].n)}</button>)}</div>}
    <p className="olead">{T(S.lead)}</p>
    <nav className="otoc" aria-label={lang === 'ar' ? 'محتويات النظرة العامة' : 'Overview contents'}>{OD.map((k, i) => <a key={k} href={`#ov-${k}`} onClick={e => { e.preventDefault(); document.getElementById(`ov-${sid}-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }}><span>{i + 1}</span>{T(H[k][isSeg ? 0 : 1])}</a>)}</nav>
    {OD.map((k, i) => <Topic key={sid + k} id={`ov-${sid}-${k}`} n={i + 1} t={H[k][isSeg ? 0 : 1]} lead={H[k][2]}>
      {k === visualAt && visual && <div className="ovis"><InLearn.Provider value={true}>{visual}</InLearn.Provider></div>}
      {ideas[k].length ? <IdeaFlow key={sid + k} ideas={ideas[k]} chain={chain.has(k)} ctx={ctx} /> : <p className="note">—</p>}
    </Topic>)}
  </div>
}
