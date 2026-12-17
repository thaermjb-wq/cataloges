// Ask & generate without an AI model: recognise the facilities and skids a question names, and build the map from
// the academy's structured knowledge (facilities, skids, electrical items, the 20-point analysis) instead of a
// keyword search. Comparisons get one branch per facility with the same sub-branches, so they line up.
import { FACILITIES, ITEMS, ZONE_TX, LOC_TX, facTotals, IT_ORDER, type Facility, type Skid } from '../content/facilities'
import { analyse } from '../content/facilities/analysis'
import type { MapNode } from './maps'

type L = 'en' | 'ar'
const ALIAS: Record<string, string[]> = {
  wellpad: ['well pad', 'wellpad', 'wellhead', 'pumpjack', 'esp', 'منصة الآبار', 'رأس البئر'],
  manifold: ['manifold', 'well test', 'gathering', 'مجمع التجميع', 'اختبار الآبار'],
  gosp: ['gosp', 'gas-oil separation', 'gas oil separation', 'cpf', 'central processing', 'معمل فصل', 'فصل الغاز'],
  offshore: ['wellhead platform', 'whp', 'offshore', 'منصة رؤوس الآبار', 'منصة بحرية', 'بحري'],
  offprod: ['production platform', 'central production', 'cpp', 'fpso', 'topsides', 'platform', 'منصة الإنتاج', 'المنصات البحرية'],
  offlq: ['living quarters', 'accommodation platform', 'helideck', 'lifeboat', 'منصة السكن', 'مهبط المروحيات'],
  gasplant: ['gas plant', 'gas processing', 'ngl', 'معمل الغاز', 'معالجة الغاز'],
  pipeline: ['pipeline', 'pump station', 'compressor station', 'أنابيب', 'خطوط الأنابيب'],
  tankfarm: ['tank farm', 'tankfarm', 'terminal', 'storage', 'مزرعة الخزانات', 'الخزانات'],
  jetty: ['jetty', 'spm', 'marine', 'berth', 'export terminal', 'loading arm', 'رصيف', 'التصدير البحرية'],
  lng: ['lng', 'liquefied natural gas', 'الغاز الطبيعي المسال', 'المسال'],
  refinery: ['refinery', 'refining', 'مصفاة', 'المصفاة', 'تكرير'],
  petchem: ['petrochemical', 'cracker', 'polymer', 'بتروكيماوي', 'البتروكيماوي'],
  power: ['substation', 'power', 'e-house', 'control building', 'المحطة الفرعية', 'الكهرباء'],
}
const T = (x: [string, string], l: L) => (l === 'ar' ? x[1] : x[0])
const has = (q: string, w: string) => new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'iu').test(q)

export function findFacilities(q: string): Facility[] {
  return FACILITIES.filter(f => (ALIAS[f.id] ?? []).some(a => has(q, a)) || has(q, f.n[0].toLowerCase()) || q.includes(f.n[1]))
}
export function findSkid(q: string, fs: Facility[]): { f: Facility; s: Skid } | null {
  let best: { f: Facility; s: Skid; sc: number } | null = null
  for (const f of fs.length ? fs : FACILITIES) for (const s of f.skids) {
    const words = s.n[0].toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3 && !['and', 'with', 'system', 'skid', 'area'].includes(w))
    const sc = words.filter(w => has(q, w)).length + (q.includes(s.n[1]) ? 3 : 0)
    if (sc > 0 && (!best || sc > best.sc)) best = { f, s, sc }
  }
  return best && best.sc >= (fs.length ? 1 : 2) ? best : null
}

function skidNode(f: Facility, s: Skid, l: L, id: string): MapNode {
  const pts = analyse(f, s)
  const grp: [string, string, number[]][] = [['Process', 'العملية', [1, 2, 3, 4, 5, 6]], ['Equipment and layout', 'المعدات والتخطيط', [7, 8, 9, 10]],
    ['Electrical', 'الكهرباء', [11, 12, 13, 14, 15, 16, 17]], ['Business', 'الأعمال', [18, 19, 20]]]
  return { id, t: T(s.n, l), icon: s.shape, link: `#og/facilities?f=${f.id}&s=${s.id}`, d: `${T(LOC_TX[s.loc], l)} · ${T(ZONE_TX[s.zone], l)}`, src: 'og',
    kids: grp.map(([en, ar, ks], g) => ({ id: `${id}.g${g}`, t: l === 'ar' ? ar : en, kids: pts.filter(p => ks.includes(p.k)).map(p => ({ id: `${id}.p${p.k}`, t: `${p.k}. ${T(p.h, l)}`, d: T(p.v, l), src: 'og' })) })) }
}
function facNode(f: Facility, l: L, id: string): MapNode {
  const tot = facTotals(f)
  return { id, t: T(f.n, l), link: `#og/facilities?f=${f.id}`, d: T(f.d[0], l).slice(0, 220), src: 'og', kids: [
    { id: id + '.h', t: l === 'ar' ? 'المناطق الخطرة' : 'Hazardous areas', icon: 'haz', d: `${f.gas} ${f.t} · ${T(f.area, l)}` },
    { id: id + '.e', t: l === 'ar' ? 'البيئة' : 'Environment', d: T(f.env, l) },
    { id: id + '.s', t: l === 'ar' ? 'ما بداخلها' : 'Inside', icon: 'skid', kids: f.skids.slice(0, 8).map(s => ({ id: `${id}.s.${s.id}`, t: T(s.n, l), icon: s.shape, link: `#og/facilities?f=${f.id}&s=${s.id}`, d: `${T(LOC_TX[s.loc], l)} · ${s.zone === 'safe' ? T(ZONE_TX.safe, l) : 'Zone ' + s.zone}` })) },
    { id: id + '.i', t: l === 'ar' ? 'المعدات الكهربائية (نموذجي)' : 'Electrical items (typical)', icon: 'lcs', kids: IT_ORDER.filter(k => tot[k]).sort((a, b) => (tot[b] ?? 0) - (tot[a] ?? 0)).slice(0, 8).map(k => ({ id: `${id}.i.${k}`, t: `${tot[k]}${k === 'tray' ? ' m' : ''} × ${T(ITEMS[k].n, l)}`, icon: k, d: ITEMS[k].ex })) },
    { id: id + '.o', t: l === 'ar' ? 'الفرص' : 'Opportunities', kids: f.opp.slice(0, 4).map((o, i) => ({ id: `${id}.o${i}`, t: T(o, l).slice(0, 70), d: T(o, l) })) },
  ] }
}

export function structMap(q: string, l: L): MapNode | null {
  const fs = findFacilities(q)
  const sk = findSkid(q, fs)
  if (sk && fs.length <= 1) return { id: 'r', t: q.slice(0, 80), kids: [skidNode(sk.f, sk.s, l, 'k')] }
  if (fs.length >= 2) return { id: 'r', t: q.slice(0, 80), kids: fs.slice(0, 5).map((f, i) => facNode(f, l, 'f' + i)) }
  if (fs.length === 1) return { id: 'r', t: q.slice(0, 80), kids: [facNode(fs[0], l, 'f0'), ...fs[0].skids.slice(0, 3).map((s, i) => skidNode(fs[0], s, l, 'k' + i))] }
  return null
}
