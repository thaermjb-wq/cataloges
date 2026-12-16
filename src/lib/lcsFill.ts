// Control-station design from the operators of an inquiry, using the manufacturer's order-code system for
// individually configured stations (Code 1 enclosure, Code 2 component per mounting area, Code 3 labels and
// padlocking, Code 4 cable entries). Every code is assembled from the catalogue's own code tables; options the
// tables do not list are not offered. Stations are checked for mounting areas and cable entries per size.
import type { SizeFam, SizeRow } from './sizes'
import { glandFor, type FillReq } from './gboxFill'
import type { Op, StPlan } from '../content/eaton3d'

export type CompCat = { n: string; page: number; fmt: string; labels?: boolean; two?: boolean; two_ma?: boolean; tech?: string; fn?: Record<string, string>; systems?: Record<string, string>; sctc?: Record<string, string>; ins?: Record<string, string>; sls?: Record<string, string>; lab?: Record<string, string>; col?: Record<string, string>; volt?: Record<string, string>; res?: Record<string, string>; mv?: Record<string, string>; rng?: Record<string, string> }
export type LcsCat = { src: string; rule: string; contacts: Record<string, [number, number]>; comps: Record<string, CompCat>; pb_labels: Record<string, string>; zub: Record<string, string>; entry: Record<string, string>; entry_side: Record<string, string>; cph?: Record<string, string> }
// one operator: component type + its option codes
export type Opr = { t: string; ct?: string; gold?: boolean; d1?: string; d2?: string; fn?: string; sys?: string; sct?: string; ins?: string; sls?: string; lab?: string; col?: string; volt?: string; res?: string; mv?: string; rng?: string; zub?: string; legend?: string }
export type LcsReq = { ops: Opr[]; cables: { qty: number; od: number }[]; gland: 'GK' | 'GM'; side: string; minT?: number }
export type LcsCheck = { k: 'code' | 'areas' | 'entries'; ok: boolean; msg: string }
export type LcsVerdict = { row: SizeRow; status: 'ok' | 'fail'; checks: LcsCheck[]; codes: { ma: number; code: string; desc: string; ok: boolean }[]; entries: { thread?: string; pn?: string; od: number }[]; areas: number }

export const LCS_TYPES = ['DRT', 'DDT', 'SGTE', 'SGT', 'SLT', 'SLS', 'SCT', 'SIL', 'POT', 'AM45', 'AM72', 'BLV']
export const defaultLcs = (): LcsReq => ({ ops: [{ t: 'DDT', ct: '1NO+1NC', d1: '007', d2: '006' }, { t: 'SIL', col: '5', volt: '10' }], cables: [{ qty: 1, od: 12 }], gland: 'GK', side: '1' })
const isFour = (o: Opr) => !!o.ct && o.ct.replace(/\D/g, '').split('').reduce((a, b) => a + +b, 0) === 4
export const areasOf = (o: Opr, cat: LcsCat) => (cat.comps[o.t]?.two_ma || isFour(o) ? 2 : 1)
export const capOf = (r: SizeRow) => r.areas ?? 1

// order code of one component, or the reason it cannot be built from the tables
export function codeOf(cat: LcsCat, o: Opr): { code?: string; desc: string; why?: string } {
  const c = cat.comps[o.t]
  if (!c) return { desc: o.t, why: 'unknown component' }
  const ct = o.ct ? cat.contacts[o.ct] : undefined
  const C = ct ? String(ct[o.gold ? 1 : 0]) : ''
  const need = (v: string | undefined, tab: Record<string, string> | undefined, what: string) => (v && tab?.[v] ? null : `${what} not chosen`)
  let why: string | null = null
  if (c.fmt.includes('{c}') && !ct) why = 'contacts not chosen'
  if (c.labels && !why) why = need(o.d1, cat.pb_labels, 'label')
  if (c.two && !why) why = need(o.d2, cat.pb_labels, 'second label')
  if (c.fn && !why) why = need(o.fn, c.fn, 'key function')
  if (c.systems && !why) why = need(o.sys, c.systems, 'switching system') ?? need(o.sct, c.sctc, 'contact system') ?? need(o.ins, c.ins, 'inscription')
  if (c.sls && !why) why = need(o.sls, c.sls, 'contact system') ?? need(o.lab, c.lab, 'label')
  if (c.col && !why) why = need(o.col, c.col, 'lens colour') ?? need(o.volt, c.volt, 'voltage')
  if (c.res && !why) why = need(o.res, c.res, 'resistance')
  const am = o.t === 'AM72' ? cat.comps.AM45 : c
  if (am.mv && !why) why = need(o.mv, am.mv, 'movement') ?? need(o.rng, am.rng, 'range')
  if (why) return { desc: c.n, why }
  const code = c.fmt.replace('{c}', C).replace('{d1}', o.d1 ?? '').replace('{d2}', o.d2 ?? '').replace('{fn}', o.fn ?? '').replace('{sys}', o.sys ?? '').replace('{sct}', o.sct ?? '').replace('{ins}', o.ins ?? '')
    .replace('{sls}', o.sls ?? '').replace('{lab}', o.lab ?? '').replace('{col}', o.col ?? '').replace('{volt}', o.volt ?? '').replace('{res}', o.res ?? '').replace('{mv}', o.mv ?? '').replace('{rng}', o.rng ?? '').replace(/\s+/g, ' ').trim()
  const bits = [c.n, o.ct && `${o.ct.replace('+', ' + ')} ${o.gold ? 'gold' : 'silver'} contacts`, o.d1 && `label "${cat.pb_labels[o.d1]}"`, o.d2 && `"${cat.pb_labels[o.d2]}"`, o.fn && c.fn?.[o.fn], o.sys && c.systems?.[o.sys], o.ins && `"${c.ins?.[o.ins]}"`,
    o.lab && `"${c.lab?.[o.lab]}"`, o.col && `${c.col?.[o.col]} lens`, o.volt && c.volt?.[o.volt], o.res && c.res?.[o.res], o.mv && am.mv?.[o.mv], o.rng && am.rng?.[o.rng]].filter(Boolean)
  return { code, desc: bits.join(', ') }
}

const thN = (t?: string) => +(t ?? 'M20').slice(1)
export function judgeLcs(f: SizeFam, r: SizeRow, req: LcsReq): LcsVerdict {
  const cat = f.lcscat as LcsCat
  const checks: LcsCheck[] = [], codes: LcsVerdict['codes'] = []
  let ma = 1
  for (const o of req.ops) { const c = codeOf(cat, o); codes.push({ ma, code: c.code ?? '', desc: c.why ? `${c.desc}: ${c.why}` : c.desc, ok: !!c.code }); ma += areasOf(o, cat) }
  const areas = ma - 1, bad = codes.filter(c => !c.ok)
  checks.push({ k: 'code', ok: !bad.length, msg: bad.length ? bad.map(b => `area ${b.ma}: ${b.desc}`).join('; ') : `${codes.length} components coded from the catalogue tables` })
  checks.push({ k: 'areas', ok: areas <= capOf(r), msg: `${areas} of ${capOf(r)} mounting area${capOf(r) > 1 ? 's' : ''}` })
  const fr = { gland: 'plastic', minT: req.minT, lines: [], faces: ['Y'], wpt: 1, tc: 'T6', amb: 40 } as unknown as FillReq
  const entries: LcsVerdict['entries'] = []
  for (const c of req.cables) for (let k = 0; k < c.qty; k++) { const g = glandFor(f.glandcat, fr, { qty: 1, cores: 3, cs: '1.5', amps: 1, od: c.od }); entries.push({ thread: g.thread, pn: g.pn, od: c.od }) }
  const gl = (r as SizeRow & { gl?: Record<string, number> }).gl ?? {}
  const maxTh = Math.max(0, ...entries.map(e => thN(e.thread)))
  const lim = maxTh > 20 ? gl.M25 : gl.M20
  const okE = entries.every(e => !!e.thread) && maxTh <= (gl.M25 ? 25 : 20) && entries.length <= (lim ?? 0)
  checks.push({ k: 'entries', ok: okE, msg: entries.some(e => !e.thread) ? 'a cable OD has no listed gland' : maxTh > (gl.M25 ? 25 : 20) ? `M${maxTh} is larger than this enclosure takes` : `${entries.length} × ${[...new Set(entries.map(e => e.thread))].join('/')}; catalogue max ${Object.entries(gl).map(([t, n]) => `${n} × ${t}`).join(' or ')}` })
  return { row: r, status: checks.every(c => c.ok) ? 'ok' : 'fail', checks, codes, entries, areas }
}
export function judgeLcsAll(f: SizeFam, req: LcsReq) {
  const all = f.sizes.map(r => judgeLcs(f, r, req))
  return { all, best: all.find(v => v.status === 'ok') ?? null }
}

export type LcsLine = { pn: string; desc: string; qty: number; status: 'cat' | 'confirm'; src: string; why: string }
export function designLcs(f: SizeFam, r: SizeRow, req: LcsReq, v: LcsVerdict): LcsLine[] {
  const cat = f.lcscat as LcsCat, c1 = (r as SizeRow & { code1?: string }).code1 ?? r.id
  const src = 'CEAG master catalogue 2.4.36-2.4.80'
  const out: LcsLine[] = [{ pn: `Code 1: ${c1}`, qty: 1, status: 'cat', src: `${f.dsrc.replace(/\.pdf$/, '')} p. ${Array.isArray(r.page) ? r.page[0] : r.page}`, desc: `${f.name}: ${r.id}, ${r.w} × ${r.h} × ${r.d} mm, ${capOf(r)} mounting area${capOf(r) > 1 ? 's' : ''}`, why: 'enclosure, ordered together with the codes below as one configured station' }]
  v.codes.forEach((c, i) => { const o = req.ops[i]; out.push({ pn: `Code 2 MA${c.ma}: ${c.code || '?'}`, qty: 1, status: c.ok ? 'cat' : 'confirm', src: `${src} p. ${cat.comps[o.t]?.page ?? ''}`, desc: c.desc, why: [cat.comps[o.t]?.tech, o.legend && `legend "${o.legend}"`].filter(Boolean).join(' · ') }) })
  req.ops.forEach((o, i) => { if (o.zub) out.push({ pn: `Code 3 MA${v.codes[i].ma}: ${o.zub}${o.zub === 'ZUB 19' || o.zub === 'ZUB 20' ? ' 1' : ''}`, qty: 1, status: 'cat', src: `${src} p. 343`, desc: cat.zub[o.zub] ?? o.zub, why: o.legend ? `text: ${o.legend}` : '' }) })
  const byTh = new Map<string, number>(); v.entries.forEach(e => e.thread && byTh.set(e.thread, (byTh.get(e.thread) ?? 0) + 1))
  for (const [t, n] of byTh) out.push({ pn: `Code 4: GEH ${req.side} ${req.gland} ${t} ${String(n).padStart(2, '0')}`, qty: 1, status: 'cat', src: `${src} p. 344`, desc: `${n} × ${cat.entry[req.gland]} ${t}, ${cat.entry_side[req.side]}, entry direct in the enclosure`, why: req.gland === 'GK' ? v.entries.filter(e => e.thread === t && e.pn).map(e => `OD ${e.od} mm → ${e.pn}`).join('; ') : 'metal gland type: confirm' })
  if (v.areas < capOf(r)) for (let k = v.areas + 1; k <= capOf(r); k++) out.push({ pn: `Code 2 MA${k}: BLV`, qty: 1, status: 'cat', src: `${src} p. 303`, desc: 'Blanking element for the unused mounting area', why: '' })
  return out
}

// 3D plan of a configured station: operator per mounting area (blanking elements fill the rest), labels, lamp colours, glands
const OP3: Record<string, Op> = { DRT: 'DRT', DDT: 'DDT', SGTE: 'SGTE', SGT: 'SGTE', SLT: 'SLS', SLS: 'SLS', SCT: 'SCT', SIL: 'SIL', POT: 'POT', AM45: 'AM72', AM72: 'AM72', BLV: 'BLV' }
const LAMP: Record<string, string> = { '1': '#f4f4ef', '2': '#f2c230', '3': '#e0322c', '4': '#2f6fd6', '5': '#38c26a' }
export function labelOf(cat: LcsCat, o: Opr): string | undefined {
  if (o.legend) return o.legend
  if (o.t === 'DDT' && o.d1 && o.d2) return `${cat.pb_labels[o.d1] ?? ''} / ${cat.pb_labels[o.d2] ?? ''}`.slice(0, 28)
  if (o.d1) return cat.pb_labels[o.d1]?.split(',')[0]
  if (o.t === 'SCT' && o.ins) return cat.comps.SCT.ins?.[o.ins]
  if (o.t === 'SLS' && o.lab) return cat.comps.SLS.lab?.[o.lab]
  if (o.t === 'SGTE') return 'EMERGENCY STOP'
  return undefined
}
export function stationPlan(cat: LcsCat, req: LcsReq, v: LcsVerdict, cap: number): { ops: Op[]; plan: StPlan } {
  const ops: Op[] = [], labels: string[] = [], lamps: string[] = [], span: number[] = []
  let used = 0
  for (const o of req.ops) {
    const a = areasOf(o, cat)
    if (used + a > cap) break
    ops.push(OP3[o.t] ?? 'BLV'); labels.push(labelOf(cat, o) ?? ''); lamps.push(o.t === 'SIL' && o.col ? LAMP[o.col] ?? '' : ''); span.push(a); used += a
  }
  while (used < cap) { ops.push('BLV'); labels.push(''); lamps.push(''); span.push(1); used++ }
  return { ops, plan: { glands: v.entries.map(e => ({ thread: e.thread ?? 'M20', od: e.od })), labels, lamps, span, metal: req.gland === 'GM' } }
}
