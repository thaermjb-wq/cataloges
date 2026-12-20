// The Academy Master Maps: generated from the academy's own content, so they grow when the content grows.
// Every node links back to the lecture, facility or product page it summarises.
import { FACILITIES, ITEMS, IT_ORDER, SEG, facTotals, type It } from './facilities'
import { ETO as ETO_EN, MINDMAP as MM_EN, ME_COUNTRIES as ME_EN, ETO_STEPS as STEPS_EN, ZONES as Z_EN, PROTECTION as P_EN } from './lessons'
import { ETO as ETO_AR, MINDMAP as MM_AR, ME_COUNTRIES as ME_AR, ETO_STEPS as STEPS_AR, ZONES as Z_AR, PROTECTION as P_AR } from './lessons.ar'
import { FAMS, SYSTEMS } from '../lib/blineLookup'
import type { MapNode } from '../lib/maps'
import { memory } from '../lib/memory'
import { marketMap as liveMarket } from '../lib/market'

type L = 'en' | 'ar'
const ar = (l: L, en: string, a: string) => (l === 'ar' ? a : en)
const cut = (s: string, n = 160) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s)
const T = (x: [string, string], l: L) => (l === 'ar' ? x[1] : x[0])

export const MASTER_KEYS = ['og', 'eto', 'tray', 'ex', 'market', 'mi', 'rfq'] as const
export type MasterKey = (typeof MASTER_KEYS)[number]
export const MASTER_TITLE: Record<MasterKey, [string, string]> = {
  og: ['Oil & gas facilities and their electrical needs', 'منشآت النفط والغاز واحتياجاتها الكهربائية'],
  eto: ['ETO products: stations, LCS, DBs, LV switchgear', 'منتجات التصنيع حسب الطلب: المحطات ولوحات التوزيع والمفاتيح'],
  tray: ['Cable management systems', 'أنظمة إدارة الكابلات'],
  ex: ['Hazardous areas and other Ex products', 'المناطق الخطرة ومنتجات Ex الأخرى'],
  market: ['Middle East business', 'الأعمال في الشرق الأوسط'],
  mi: ['Market Intelligence: live register', 'استخبارات السوق: السجل الحي'],
  rfq: ['RFQ lessons learned', 'دروس طلبات عروض الأسعار'],
}

function ogMap(l: L): MapNode {
  return { id: 'og', t: T(MASTER_TITLE.og, l), icon: 'flare', link: '#og/facilities', kids: (['up', 'mid', 'down', 'util'] as const).map(sg => ({
    id: 'og.' + sg, t: T(SEG[sg].n, l), c: SEG[sg].c, d: cut(T(SEG[sg].d, l)), kids: FACILITIES.filter(f => f.seg === sg).map(f => {
      const tot = facTotals(f)
      const top = IT_ORDER.filter(k => tot[k] && ITEMS[k].ours && k !== 'tray').sort((a, b) => (tot[b] ?? 0) - (tot[a] ?? 0)).slice(0, 5)
      return { id: 'og.' + f.id, t: T(f.n, l), icon: f.skids[0]?.shape, link: `#og/facilities?f=${f.id}`, d: cut(T(f.d[0], l)), kids: [
        { id: `og.${f.id}.in`, t: ar(l, 'Inside', 'بداخلها'), icon: 'skid', kids: f.skids.map(s => ({ id: `og.${f.id}.${s.id}`, t: T(s.n, l), icon: s.shape, link: `#og/facilities?f=${f.id}&s=${s.id}`, d: cut(T(s.d, l), 120) })) },
        { id: `og.${f.id}.z`, t: ar(l, 'Hazardous areas', 'المناطق الخطرة'), icon: 'zone', d: cut(T(f.area, l), 200) },
        { id: `og.${f.id}.e`, t: ar(l, 'Electrical opportunity', 'الفرصة الكهربائية'), icon: 'market', kids: [
          ...top.map(k => ({ id: `og.${f.id}.${k}`, t: `${tot[k]} × ${T(ITEMS[k].n, l)}`, icon: k, d: ITEMS[k].ex })),
          ...(tot.tray ? [{ id: `og.${f.id}.tray`, t: `${tot.tray.toLocaleString()} m ${ar(l, 'cable tray', 'حوامل كابلات')}`, icon: 'tray' }] : []),
          ...f.opp.slice(0, 3).map((o, i) => ({ id: `og.${f.id}.o${i}`, t: cut(T(o, l), 90), d: T(o, l) })),
        ] },
      ] }
    }),
  })) }
}

function etoMap(l: L): MapNode {
  const E = l === 'ar' ? ETO_AR : ETO_EN, S = l === 'ar' ? STEPS_AR : STEPS_EN
  const icon: Record<number, string> = { 0: 'lcs', 1: 'db', 2: 'mcc', 3: 'tray' }
  return { id: 'eto', t: T(MASTER_TITLE.eto, l), icon: 'cs', link: '#eto/3d', kids: [
    ...Object.entries(E).slice(0, 3).map(([name, f], i) => ({ id: 'eto.' + i, t: name, icon: icon[i], link: '#eto/rules', kids: [
      { id: `eto.${i}.t`, t: ar(l, 'Types', 'الأنواع'), kids: f.types.map((x, j) => ({ id: `eto.${i}.t${j}`, t: cut(x.split(':')[0], 70), d: x })) },
      { id: `eto.${i}.r`, t: ar(l, 'What to specify', 'ما يجب تحديده'), kids: f.req.map(([a, b], j) => ({ id: `eto.${i}.r${j}`, t: a, d: b })) },
      { id: `eto.${i}.s`, t: ar(l, 'Standards', 'المواصفات'), d: f.std.join(' · ') },
      { id: `eto.${i}.p`, t: ar(l, 'Pitfalls', 'أخطاء شائعة'), kids: f.pit.map((x, j) => ({ id: `eto.${i}.p${j}`, t: cut(x, 80), d: x })) },
    ] })),
    { id: 'eto.flow', t: ar(l, 'ETO workflow', 'مسار التنفيذ'), icon: 'rfq', link: '#eto/flow', kids: S.map(([a, b], j) => ({ id: 'eto.flow.' + j, t: `${j + 1}. ${a}`, d: b })) },
  ] }
}

function trayMap(l: L): MapNode {
  const KIND: Record<string, [string, string]> = { STR: ['Straight sections', 'المقاطع المستقيمة'], FIT: ['Fittings', 'الوصلات الاتجاهية'], SPL: ['Splice plates', 'ألواح الوصل'], SUP: ['Supports', 'الدعامات'], HWR: ['Hardware (bolts, nuts)', 'البراغي والصواميل'], COV: ['Covers', 'الأغطية'], BAR: ['Barriers', 'الفواصل'], DRP: ['Drop-outs', 'مخارج الكابلات'], GND: ['Earthing', 'التأريض'], ACC: ['Accessories', 'الملحقات'], HDG: ['Hold-downs and guides', 'المثبتات والموجهات'], CBL: ['Cable cleats and channel', 'مثبتات الكابلات'] }
  const sys = Object.entries(SYSTEMS)
  return { id: 'tray', t: T(MASTER_TITLE.tray, l), icon: 'tray', link: '#tray/project', kids: [
    { id: 'tray.sys', t: ar(l, 'Systems in the catalog register', 'الأنظمة في سجل الكتالوج'), link: '#tray/catalog', kids: sys.map(([k, n]) => ({ id: 'tray.sys.' + k, t: n, d: `${FAMS.filter(f => f.s === k).length} ${ar(l, 'families', 'عائلة')}` })) },
    { id: 'tray.kind', t: ar(l, 'Every component kind', 'كل أنواع المكونات'), link: '#tray/parts', kids: Object.entries(KIND).map(([k, n]) => {
      const fs = FAMS.filter(f => f.k === k)
      return { id: 'tray.k.' + k, t: `${T(n, l)} (${fs.length})`, kids: fs.slice(0, 6).map(f => ({ id: 'tray.f.' + f.x, t: f.n, pn: f.x, d: `${SYSTEMS[f.s] ?? f.s} · ${ar(l, 'catalog page', 'صفحة الكتالوج')} ${f.p}` })) }
    }) },
    { id: 'tray.design', t: ar(l, 'Design rules', 'قواعد التصميم'), link: '#tray/design', kids: [
      { id: 'tray.d1', t: ar(l, 'Load class and span', 'فئة الحمل والبحر'), d: ar(l, 'Pick the side rail and rung spacing from the cable weight per metre and the support span (NEMA VE 1 / IEC 61537 load tests).', 'اختر الجانب وتباعد الدرجات من وزن الكابلات لكل متر وبحر الدعامات (اختبارات الحمل NEMA VE 1 / IEC 61537).') },
      { id: 'tray.d2', t: ar(l, 'Fill and width', 'الإشغال والعرض'), d: ar(l, 'Cable fill per NEC 392 / client spec, with spare capacity (often 20–30 %).', 'نسبة الإشغال وفق NEC 392 أو مواصفات العميل مع احتياطي (غالبًا 20–30 %).') },
      { id: 'tray.d3', t: ar(l, 'Material and finish', 'المادة والتشطيب'), d: ar(l, 'Hot-dip galvanised after fabrication onshore; 316L stainless or GRP offshore and in corrosive areas; aluminium where weight matters.', 'جلفنة بالغمس الساخن بعد التصنيع في البر؛ ستانلس 316L أو GRP في البحر والمناطق الأكالة؛ الألمنيوم حيث يهم الوزن.') },
      { id: 'tray.d4', t: ar(l, 'Earthing and segregation', 'التأريض والفصل'), d: ar(l, 'Bonding jumpers across joints where the tray is an earth path; barriers between power, control and instrument cables.', 'وصلات ربط عبر الوصلات حيث يكون الحامل مسار تأريض؛ فواصل بين كابلات القدرة والتحكم والأجهزة.') },
    ] },
  ] }
}

function exMap(l: L): MapNode {
  const MM = l === 'ar' ? MM_AR : MM_EN, Z = l === 'ar' ? Z_AR : Z_EN, P = l === 'ar' ? P_AR : P_EN
  const others: It[] = ['light', 'flood', 'emlt', 'sock', 'jb', 'gland', 'mac']
  return { id: 'ex', t: T(MASTER_TITLE.ex, l), icon: 'zone', link: '#og/haz', kids: [
    { id: 'ex.z', t: ar(l, 'Zones', 'المناطق'), icon: 'zone', kids: Z.map(([a, b], i) => ({ id: 'ex.z' + i, t: a, d: b })) },
    { id: 'ex.p', t: ar(l, 'Protection concepts', 'طرق الحماية'), kids: P.slice(0, 10).map((r, i) => ({ id: 'ex.p' + i, t: r[0], d: r.slice(1).join(' · ') })) },
    ...MM.slice(3, 5).map(([a, b, kids], i) => ({ id: 'ex.m' + i, t: a, d: b, kids: kids.map(([x, y], j) => ({ id: `ex.m${i}.${j}`, t: x, d: y })) })),
    { id: 'ex.o', t: ar(l, 'Other hazardous-area products', 'منتجات المناطق الخطرة الأخرى'), link: '#ex/products', kids: others.map(k => ({ id: 'ex.o.' + k, t: T(ITEMS[k].n, l), icon: k, d: `${ITEMS[k].ex}. ${cut(T(ITEMS[k].d, l), 140)}`, link: '#ex/products?i=' + k })) },
  ] }
}

function marketMap(l: L): MapNode {
  const ME = l === 'ar' ? ME_AR : ME_EN
  return { id: 'market', t: T(MASTER_TITLE.market, l), icon: 'market', link: '#og/me', kids: ME.map(([a, b, c], i) => ({ id: 'mk.' + i, t: a, d: cut(c, 220), kids: [{ id: `mk.${i}.who`, t: b }] })) }
}

// Section 4: drawn from the live register RADAR and the Section Manager keep (updates itself after every hunt)
function miMap(l: L): MapNode {
  const m = liveMarket(l === 'ar')
  return { ...m, id: 'mi', t: T(MASTER_TITLE.mi, l), icon: 'market', src: 'mi', kids: m.kids?.length ? m.kids : [{ id: 'mi.none', t: ar(l, 'Empty until RADAR runs: press Activate RADAR in Market Intelligence.', 'فارغة حتى يعمل RADAR: اضغط «فعّل RADAR» في استخبارات السوق.'), link: '#mi/practice' }] }
}

function rfqMap(l: L): MapNode {
  const m = memory()
  const lessons = m.ql.slice(-30)
  return { id: 'rfq', t: T(MASTER_TITLE.rfq, l), icon: 'rfq', link: '#ai/memory', src: 'rfq', kids: lessons.length ? lessons.map((x, i) => ({ id: 'rfq.' + i, t: cut(x.item, 60), d: `${x.field}: ${x.from} → ${x.to}`, src: 'rfq' })) : [{ id: 'rfq.none', t: ar(l, 'No RFQ lessons yet: each change an estimator makes in a draft quote becomes a lesson here.', 'لا دروس بعد: كل تعديل يجريه المقدّر في مسودة العرض يصبح درسًا هنا.') }] }
}

export function masterMap(key: MasterKey, l: L): MapNode {
  switch (key) {
    case 'og': return ogMap(l)
    case 'eto': return etoMap(l)
    case 'tray': return trayMap(l)
    case 'ex': return exMap(l)
    case 'market': return marketMap(l)
    case 'mi': return miMap(l)
    case 'rfq': return rfqMap(l)
  }
}
export const masterAll = (l: L): MapNode => ({ id: 'all', t: ar(l, 'Engineering Intelligence Academy', 'أكاديمية الذكاء الهندسي'), kids: MASTER_KEYS.map(k => masterMap(k, l)) })
