// Builds a facility's and a unit's Overview and In depth in the owner's structure (see structure.ts).
// In depth = the facility's written chapters, each placed under the question it answers, plus chapters composed
// from the academy's own facility data where no written chapter answers a question (the units area by area, how
// the units connect, the electrical items unit by unit). Nothing here adds facts: every line comes from the
// facility register, the 20-point analysis or a written chapter. Quantities are the register's typical counts.
import { FACILITIES, IT_ORDER, ITEMS, LOC_TX, ZONE_TX, itemName, skidCount, facTotals, type Facility, type Skid, type It } from './facilities'
import { analyse, POINT_NAMES } from './facilities/analysis'
import { DEEP, type DeepChapter, type Tx } from './deep'
import { FAC_CH } from './deep/fac'
import { COMP, compOf } from './deep/fac/comp'
import { SHAPE_HIST } from './facilities/shapeHist'
import { PART_N, QS, facChQ, facChAlso, qIndex, type QK } from './structure'

export type QAns = { k: QK; text: Tx[]; chs: string[]; figs?: { f: import('./deep').Fig; look: Tx }[] }
export type Struct = { chapters: DeepChapter[]; parts: { n: Tx; ids: string[] }[]; qOf: Record<string, QK>; ans: QAns[] }

const tx = (en: string, ar: string): Tx => [en, ar]
const first = (s: string) => { const m = /^(.+?[.!?؟])(\s|$)/.exec(s); return m ? m[1] : s }
const join = (xs: string[], ar: boolean) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(ar ? '، ' : ', ') + (ar ? ' و' : ' and ') + xs[xs.length - 1])
const fname = (id: string) => FACILITIES.find(f => f.id === id)?.n
const zoneLine = (f: Facility, s: Skid, ar: boolean) => s.zone === 'safe' ? ZONE_TX.safe[ar ? 1 : 0] : `${ZONE_TX[s.zone][ar ? 1 : 0]} · ${s.gas ?? f.gas} ${s.t ?? f.t}`
const itemsOf = (s: Skid, ar: boolean) => IT_ORDER.filter(k => s.items[k]).map(k => `${s.items[k]} ${itemName(k, ar ? 'ar' : 'en', s.zone === 'safe')}`)
const base = (id: string, t: Tx, lead: Tx, p: Tx[], ex: Tx, facts?: DeepChapter['facts']): DeepChapter =>
  ({ id, track: 'og', t, lead, p: p.filter((x, i) => x[0] && x[0] !== lead[0] && p.findIndex(y => y[0] === x[0]) === i), ex, src: [], cite: 'Ex Academy facility register (typical teaching data; the project\'s own documents decide)', ...(facts ? { facts } : {}) })

// ---- chapters composed from the register ------------------------------------------------------------------
function unitsCh(f: Facility): DeepChapter {
  return base(`g-${f.id}-units`, tx(`The units of the ${f.n[0]}, area by area`, `وحدات ${f.n[1]}، منطقة منطقة`),
    tx(`The ${f.n[0]} is built from ${f.skids.length} main areas: ${join(f.skids.map(s => s.n[0]), false)}.`, `تتكون ${f.n[1]} من ${f.skids.length} مناطق رئيسية: ${join(f.skids.map(s => s.n[1]), true)}.`),
    f.skids.map(s => tx(`${s.n[0]}${skidCount(s) > 1 ? ` (typically ${skidCount(s)})` : ''}: ${s.d[0]} Location: ${LOC_TX[s.loc][0]}. Area: ${zoneLine(f, s, false)}.`,
      `${s.n[1]}${skidCount(s) > 1 ? ` (نموذجيًا ${skidCount(s)})` : ''}: ${s.d[1]} الموقع: ${LOC_TX[s.loc][1]}. المنطقة: ${zoneLine(f, s, true)}.`)),
    tx('Each area is a separate scope of supply: its own lights, boxes, stations and boards, rated for its own zone.', 'كل منطقة نطاق توريد مستقل: إنارتها وصناديقها ومحطاتها ولوحاتها، مصنّفة لمنطقتها.'),
    { h: [['Unit', 'الوحدة'], ['Where · area', 'الموقع · المنطقة']], rows: f.skids.map(s => [s.n, tx(`${LOC_TX[s.loc][0]} · ${zoneLine(f, s, false)}`, `${LOC_TX[s.loc][1]} · ${zoneLine(f, s, true)}`)] as [Tx, Tx]) })
}
function linksCh(f: Facility): DeepChapter {
  return base(`g-${f.id}-links`, tx(`How the units connect, and what each contributes`, `كيف ترتبط الوحدات، وما الذي تسهم به كل منها`),
    tx(`Each unit of the ${f.n[0]} takes something in and passes something on; together they do the facility's job.`, `كل وحدة في ${f.n[1]} تستقبل شيئًا وتمرّر شيئًا؛ ومعًا تؤدي عمل المنشأة.`),
    f.skids.map(s => { const a = analyse(f, s); return tx(`${s.n[0]}: ${first(s.d[0])} ${a[2].v[0]}`, `${s.n[1]}: ${first(s.d[1])} ${a[2].v[1]}`) }),
    tx('Where one unit hands over to the next, the cables, boxes and stations of both meet: that is where interfaces and shared scope appear in an inquiry.', 'حيث تسلّم وحدة إلى التالية تلتقي كابلات الوحدتين وصناديقهما ومحطاتهما: هناك تظهر الواجهات والنطاق المشترك في الطلب.'))
}
function worksCh(f: Facility): DeepChapter {
  return base(`g-${f.id}-works`, tx(`How the ${f.n[0]} operates, unit by unit`, `كيف تعمل ${f.n[1]}، وحدة وحدة`),
    tx(`${first(f.d[0][0])} Each unit does one step of that job; this is how each one works.`, `${first(f.d[0][1])} كل وحدة تؤدي خطوة من هذا العمل؛ وهكذا تعمل كل منها.`),
    f.skids.map(s => { const a = analyse(f, s); return tx(`${s.n[0]}: ${a[3].v[0]} ${a[4].v[0]}`, `${s.n[1]}: ${a[3].v[1]} ${a[4].v[1]}`) }),
    tx('Every running unit needs power, control and light where people operate it: the operating steps show where those items sit.', 'كل وحدة عاملة تحتاج قدرة وتحكمًا وإنارة حيث يشغّلها الناس: خطوات التشغيل تبيّن أين تقع هذه المعدات.'))
}
function prodsCh(f: Facility): DeepChapter {
  const tot = facTotals(f), ks = IT_ORDER.filter(k => tot[k])
  return base(`g-${f.id}-prods`, tx('The electrical items each unit needs', 'المعدات الكهربائية التي تحتاجها كل وحدة'),
    tx(`Across a typical ${f.n[0]}: ${ks.slice(0, 5).map(k => `${tot[k]} ${ITEMS[k].n[0]}`).join(', ')}${ks.length > 5 ? ' and more' : ''}.`,
      `في ${f.n[1]} نموذجية: ${ks.slice(0, 5).map(k => `${tot[k]} ${ITEMS[k].n[1]}`).join('، ')}${ks.length > 5 ? ' وغيرها' : ''}.`),
    f.skids.filter(s => itemsOf(s, false).length).map(s => tx(`${s.n[0]}${skidCount(s) > 1 ? ` (each of ${skidCount(s)})` : ''}: ${itemsOf(s, false).join(', ')}. Area: ${zoneLine(f, s, false)}.`,
      `${s.n[1]}${skidCount(s) > 1 ? ` (لكل واحدة من ${skidCount(s)})` : ''}: ${itemsOf(s, true).join('، ')}. المنطقة: ${zoneLine(f, s, true)}.`)),
    tx('These are typical teaching counts from the academy register; the project\'s drawings and datasheets give the real quantities.', 'هذه أعداد تعليمية نموذجية من سجل الأكاديمية؛ مخططات المشروع وصحائف بياناته تعطي الكميات الفعلية.'),
    { h: [['Item', 'البند'], ['Typical total', 'المجموع النموذجي']], rows: ks.map(k => [ITEMS[k].n, tx(String(tot[k]), String(tot[k]))] as [Tx, Tx]) })
}

const facChapter = (id: string) => DEEP.find(c => c.id === id)

// ---- a facility ---------------------------------------------------------------------------------------------
export function facStruct(f: Facility): Struct | null {
  const ids = FAC_CH[f.id]
  if (!ids) return null
  const written = ids.map(facChapter).filter((c): c is DeepChapter => !!c)
  const hist = facChapter(`${ids[0].split('-')[0]}-hist`)
  if (hist && !written.includes(hist)) written.splice(1, 0, hist)
  const qOf: Record<string, QK> = Object.fromEntries(written.map(c => [c.id, facChQ(c.id)]))
  const has = (k: QK) => written.some(c => qOf[c.id] === k)
  const gen: DeepChapter[] = []
  if (!has('units')) gen.push(unitsCh(f))
  if (!has('links')) gen.push(linksCh(f))
  if (!written.some(c => qOf[c.id] === 'works' && !/-(safe|4)$/.test(c.id))) gen.push(worksCh(f))
  gen.push(prodsCh(f))
  gen.forEach(c => { qOf[c.id] = c.id.endsWith('-units') ? 'units' : c.id.endsWith('-links') ? 'links' : c.id.endsWith('-works') ? 'works' : 'prods' })
  // in question order; inside one question the written order is kept
  // every unit's own deep chapter, in the facility's unit order: what each component is, how it works and connects
  const comps = f.skids.map(s => compOf(f.id, s.id)).filter((c): c is NonNullable<typeof c> => !!c)
  comps.forEach(c => { qOf[c.id] = 'parts' })
  const all = [...written, ...comps, ...gen]
  const order = (c: DeepChapter) => qIndex(qOf[c.id]) * 1000 + all.indexOf(c)
  const chapters = [...all].sort((a, b) => order(a) - order(b))
  const parts = PART_N.map((n, i) => ({ n, ids: chapters.filter(c => QS[qIndex(qOf[c.id])].part === i).map(c => c.id) }))
  const chsFor = (k: QK) => chapters.filter(c => qOf[c.id] === k || facChAlso(c.id).includes(k) || (k === 'found' && c.id === 'ln-why')).map(c => c.id)
  // a section's explanation: the chapter's one-line summary, then the opening of its first paragraph
  const sents = (t: string, n: number) => t.split(/(?<=[.!?؟])\s+/).slice(0, n).join(' ')
  const lead = (k: QK): Tx[] => {
    const ids = chsFor(k), pick = k === 'works' ? ids.find(id => !/-(safe|4)$/.test(id)) ?? ids[0] : k === 'found' ? ids.find(id => /-hist$/.test(id)) ?? ids[0] : ids[0]
    const c = pick ? chapters.find(x => x.id === pick) : undefined
    if (!c) return []
    const p0 = (k === 'hist' && /^Where (\w+ )*found:/i.test(c.p[0]?.[0] ?? '') ? c.p[1] : c.p[0]) ?? ['', '']
    if (k === 'found' && /^Where (\w+ )*found:/i.test(p0[0])) return [tx(sents(p0[0].replace(/^Where (\w+ )*found:\s*/i, ''), 3).replace(/^./, m => m.toUpperCase()), sents(p0[1].replace(/^[^:]{0,30}:\s*/, ''), 3))]
    const more = tx(sents(p0[0], 2), sents(p0[1], 2))
    return more[0] && !more[0].startsWith(c.lead[0].slice(0, 40)) ? [c.lead, more] : [c.lead]
  }
  const feeds = f.feeds.map(fname).filter((x): x is Tx => !!x), from = FACILITIES.filter(x => x.feeds.includes(f.id)).map(x => x.n)
  const ans: QAns[] = QS.map(({ k }) => {
    const t: Tx[] = [...lead(k)]
    if (k === 'why' && !t.length) t.push(f.d[0])
    if (k === 'interact' && (feeds.length || from.length)) t.push(tx(`${from.length ? `It receives from: ${join(from.map(x => x[0]), false)}. ` : ''}${feeds.length ? `It sends to: ${join(feeds.map(x => x[0]), false)}.` : ''}`,
      `${from.length ? `تستقبل من: ${join(from.map(x => x[1]), true)}. ` : ''}${feeds.length ? `وترسل إلى: ${join(feeds.map(x => x[1]), true)}.` : ''}`))
    if (k === 'inout') { const g = (l: string) => f.skids.filter(s => s.loc === l).map(s => s.n); const o = g('out'), sh = g('shelter'), i = g('in')
      t.push(tx([o.length && `Outdoors: ${join(o.map(x => x[0]), false)}.`, sh.length && `Under shelter: ${join(sh.map(x => x[0]), false)}.`, i.length && `Indoors: ${join(i.map(x => x[0]), false)}.`].filter(Boolean).join(' '),
        [o.length && `في الخارج: ${join(o.map(x => x[1]), true)}.`, sh.length && `تحت مظلة: ${join(sh.map(x => x[1]), true)}.`, i.length && `داخل المباني: ${join(i.map(x => x[1]), true)}.`].filter(Boolean).join(' '))) }
    if (k === 'zones') t.push(f.area)
    if (k === 'specs') t.push(f.env)
    if (k === 'size' && f.opp.length) t.push(...f.opp.slice(0, 2))
    return { k, text: t, chs: chsFor(k) }
  })
  return { chapters, parts, qOf, ans }
}

// ---- one unit of a facility ----------------------------------------------------------------------------------
// Its own chapters come from its 20-point analysis, grouped by question; the facility chapters that explain it
// (found by its name) follow under their questions.
const UNIT_Q: [QK, number[]][] = [['why', [1]], ['interact', [3]], ['parts', [8]], ['works', [4, 5]], ['links', [10]],
  ['units', [9]], ['inout', [7]], ['where', [6]], ['serves', [2]],
  ['prods', [11]], ['whyprod', [12, 13]], ['install', [16]], ['zones', [14, 15]], ['specs', [17]], ['newtech', [20]], ['size', [18, 19]]]

// the unit's own deep chapter gives the Overview its opening sentences, paragraph by paragraph
const CC_P: Partial<Record<QK, number>> = { why: 0, parts: 1, works: 2, links: 3, serves: 4, where: 5, prods: 6 }
const two = (t: string) => t.split(/(?<=[.!?؟])\s+/).slice(0, 2).join(' ')
export function unitStruct(f: Facility, s: Skid, related: DeepChapter[]): Struct {
  const pts = analyse(f, s), P = (k: number) => pts.find(p => p.k === k)!
  // the generic 'skid' shape stands for many different units: its text would describe a frame, not the unit
  const sh = s.shape === 'skid' && compOf(f.id, s.id) ? undefined : SHAPE_HIST[s.shape]
  const own: DeepChapter[] = []
  const qOf: Record<string, QK> = {}
  const add = (k: QK, c: DeepChapter) => { own.push(c); qOf[c.id] = k }
  if (sh && (sh.found[0] || sh.hist[0])) add('hist', { ...base(`u-${f.id}-${s.id}-hist`, tx(`Where ${s.n[0].toLowerCase()} is found, and how it evolved`, `أين توجد ${s.n[1]}، وكيف تطورت`),
    sh.found[0] ? sh.found : sh.hist, [...(sh.found[0] ? [sh.found] : []), ...(sh.hist[0] ? [sh.hist] : [])],
    tx('The installed base of older designs is a replacement and retrofit market alongside new projects.', 'القاعدة المركّبة من التصاميم الأقدم سوق استبدال وتحديث إلى جانب المشاريع الجديدة.')), cite: undefined, srcText: sh.src })
  for (const [k, ns] of UNIT_Q) {
    const ps = ns.map(P)
    add(k, base(`u-${f.id}-${s.id}-${k}`, ps.length > 1 ? tx(ps.map(p => p.h[0]).join(' and '), ps.map(p => p.h[1]).join(' و')) : ps[0].h,
      tx(first(ps[0].v[0]), first(ps[0].v[1])), ps.map(p => p.v),
      k === 'prods' ? tx(`On this unit (typical): ${itemsOf(s, false).join(', ') || 'no Ex items'}.`, `في هذه الوحدة (نموذجيًا): ${itemsOf(s, true).join('، ') || 'لا معدات Ex'}.`)
        : tx('', ''),
      k === 'prods' && itemsOf(s, false).length ? { h: [['Item', 'البند'], ['Typical count', 'العدد النموذجي']], rows: IT_ORDER.filter(x => s.items[x]).map(x => [ITEMS[x as It].n, tx(String(s.items[x]), String(s.items[x]))] as [Tx, Tx]) } : undefined))
  }
  const cc = compOf(f.id, s.id)
  if (cc) { own.unshift(cc); qOf[cc.id] = 'why' }
  related.forEach(c => { if (!qOf[c.id]) qOf[c.id] = facChQ(c.id) })
  const all = [...own, ...related.filter(c => !own.includes(c))]
  const order = (c: DeepChapter) => qIndex(qOf[c.id]) * 1000 + all.indexOf(c)
  const chapters = [...all].sort((a, b) => order(a) - order(b))
  const parts = PART_N.map((n, i) => ({ n, ids: chapters.filter(c => QS[qIndex(qOf[c.id])].part === i).map(c => c.id) }))
  const ans: QAns[] = QS.map(({ k }) => {
    const chs = chapters.filter(c => qOf[c.id] === k).map(c => c.id)
    const t: Tx[] = []
    if (k === 'found') t.push(...(sh?.found[0] ? [sh.found] : []))
    else if (k === 'hist') { if (sh?.hist[0]) t.push(sh.hist) }
    else if (cc && CC_P[k] !== undefined) { const x = cc.p[CC_P[k]!]; if (x) t.push(tx(two(x[0]), two(x[1]))) }
    else { const pair = UNIT_Q.find(x => x[0] === k); if (pair) t.push(...pair[1].map(n => tx(first(P(n).v[0]), first(P(n).v[1])))) }
    if (k === 'why' && !cc && !t.some(x => x[0].startsWith(first(s.d[0])))) t.unshift(s.d)
    if (k === 'prods' && itemsOf(s, false).length) t.push(tx(`Typical here: ${itemsOf(s, false).join(', ')}${skidCount(s) > 1 ? `, on each of ${skidCount(s)}` : ''}.`, `النموذجي هنا: ${itemsOf(s, true).join('، ')}${skidCount(s) > 1 ? `، لكل واحدة من ${skidCount(s)}` : ''}.`))
    const seen = new Set<string>(); const tt = t.filter(x => x[0] && !seen.has(x[0]) && !!seen.add(x[0]))
    return { k, text: tt, chs: k === 'found' ? chapters.filter(c => qOf[c.id] === 'hist').map(c => c.id) : chs }
  })
  return { chapters, parts, qOf, ans }
}
export { POINT_NAMES, COMP }
