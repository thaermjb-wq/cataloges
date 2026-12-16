// The AI teacher's first reference: everything this app teaches, cut into small
// searchable chunks. Built from the same content files the modules show, so the
// teacher answers from the catalogs and notes the course is built on.

import * as LEn from './lessons'
import * as LAr from './lessons.ar'
import { PRODUCTS, type Material, type Part } from './products3d'
import { localizeProduct } from './products3d.ar'
import { REFS as RefsEn } from './references'
import { REFS as RefsAr } from './references.ar'
import { FACILITIES, facilityChunks } from './facilities'
import { analyse, analyseFacility } from './facilities/analysis'
import { OG101_LONG } from './og101Long'
import { DEEP } from './deep'
import { ICV_TIPS, ME_PAGES, SALE_PATH, VENDOR_APPROVAL } from './meDepth'
import { TRAY, SERIES, B22, B22A, ATR, B409, FRP, FRP_TEMP, TRUNKING, T32, CLEAT, CLEAT_D } from './trayDesign'

// learned: 'res' = a resource the team added, 'qa' = an earlier answer, 'fix' = an expert correction
export type Chunk = { id: string; title: string; text: string; product?: string; variant?: number; lang: 'en' | 'ar'; learned?: 'res' | 'qa' | 'fix' }

const flat = (v: unknown): string =>
  typeof v === 'string' ? v
    : typeof v === 'number' ? String(v)
    : Array.isArray(v) ? v.map(flat).filter(Boolean).join(Array.isArray(v[0]) ? '\n' : ' · ')
    : v && typeof v === 'object' ? Object.values(v).map(flat).filter(Boolean).join('\n')
    : ''

const partLine = (p: Part) => `- ${p.name}${p.pn ? ` [catalog no. ${p.pn}]` : ''} (node ${p.node}; assembly step ${p.step + 1}${p.src === 'approx' ? '; shape estimated' : p.src === 'cat' ? '; sizes from the catalog' : ''}): ${p.desc}`

// Parts of every product and configuration, in the language asked.
export function productParts(key: string, variant: number, lang: 'en' | 'ar', material: Material = 'grp') {
  const p = PRODUCTS.find(x => x.key === key)!
  const parts = p.build({ variant, material })
  return lang === 'ar' ? localizeProduct(p, parts, material) : { name: p.name, sum: p.sum, variants: p.variants, parts }
}

function build(): Chunk[] {
  const out: Chunk[] = []
  const add = (c: Omit<Chunk, 'id'>) => { if (c.text.trim()) out.push({ ...c, id: 'S' + (out.length + 1) }) }

  for (const lang of ['en', 'ar'] as const) {
    const L = lang === 'en' ? LEn : LAr
    const R = lang === 'en' ? RefsEn : RefsAr
    const T = TRAY[lang] as unknown as Record<string, unknown>

    // 3D products: one chunk per product configuration
    for (const p of PRODUCTS) {
      const n = p.variants?.length ?? 1
      for (let v = 0; v < n; v++) {
        const loc = productParts(p.key, v, lang)
        const vn = loc.variants?.[v]
        add({ lang, product: p.key, variant: v, title: `3D model: ${loc.name}${vn ? ' — ' + vn : ''}`,
          text: `${loc.sum}\nParts:\n${loc.parts.map(partLine).join('\n')}` })
      }
      for (const r of R[p.key] ?? []) add({ lang, product: p.key, title: `Real product: ${r.line}`, text: r.facts.join('\n') + '\nLinks: ' + r.links.map(l => `${l.t} ${l.url}`).join(' ; ') })
    }

    // Lessons
    L.CHAPTERS.forEach(c => add({ lang, title: `Oil and gas 101: ${c.t}`, text: c.c }))
    for (const c of OG101_LONG) add({ lang, title: `Oil and gas 101 (full lecture) ${c.t[0]}`, text: c.p.map(p => (lang === 'ar' ? p[1] : p[0])).join('\n') + '\nKey terms: ' + (lang === 'ar' ? c.key[0][1] : c.key[0][0]) })
    // The in-depth library (own words from the reference books); fact tables and the supplier note included
    for (const c of DEEP) { const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
      add({ lang, title: `In depth (${c.track}): ${T(c.t)}`, text: [T(c.lead), ...c.p.map(T), ...(c.facts ? c.facts.rows.map(r => `${T(r[0])}: ${T(r[1])}`) : []), T(c.ex), c.confirm ? 'Safety rules: to confirm against the current standard.' : ''].join('\n') }) }
    for (const c of facilityChunks(lang)) add({ lang, product: 'fac', title: c.title, text: c.text })
    for (const f of FACILITIES) for (const sk of f.skids) {
      const pts = analyse(f, sk), T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
      for (const [g, ks] of [['process', [1, 2, 3, 4, 5, 6]], ['equipment', [7, 8, 9, 10]], ['electrical', [11, 12, 13, 14, 15, 16, 17]], ['business', [18, 19, 20]]] as const)
        add({ lang, product: 'fac', title: `${sk.n[0]} in ${f.n[0]}: analysis (${g}) [id ${f.id}/${sk.id}]`, text: pts.filter(p => (ks as readonly number[]).includes(p.k)).map(p => `${p.k}. ${T(p.h)}: ${T(p.v)}`).join('\n') })
    }
    for (const f of FACILITIES) {
      const pts = analyseFacility(f), T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0])
      add({ lang, product: 'fac', title: `${f.n[0]} (whole facility): 20-point analysis [id ${f.id}]`, text: pts.map(p => `${p.k}. ${T(p.h)}: ${T(p.v)}`).join('\n') })
    }
    add({ lang, title: 'Middle East: countries and buyers', text: flat(L.ME_COUNTRIES) })
    for (const c of ME_PAGES) { const T = (x: [string, string]) => (lang === 'ar' ? x[1] : x[0]); add({ lang, title: `Middle East country page: ${c.n[0]}`, text: [c.nocs, c.assets, c.specs, c.vendor, c.local, c.ex, c.tips].map(T).join('\n') }) }
    add({ lang, title: 'Middle East: how a sale moves from the NOC through the EPC to the vendor', text: SALE_PATH.map(x => `${lang === 'ar' ? x.t[1] : x.t[0]}: ${lang === 'ar' ? x.d[1] : x.d[0]}`).join('\n') })
    add({ lang, title: 'Middle East: vendor approval and in-country value', text: [...VENDOR_APPROVAL, ...ICV_TIPS].map(x => (lang === 'ar' ? x[1] : x[0])).join('\n') })
    add({ lang, title: 'Middle East: oil production, million barrels a day', text: L.PRODUCTION.map(([c, v]) => `${c}: ${v}`).join(', ') })
    L.MINDMAP.forEach(([t, d, kids]) => add({ lang, title: `Mind map: ${t}`, text: `${d}\n${kids.map(k => `${k[0]}: ${k[1]}`).join('\n')}` }))
    add({ lang, title: 'Hazardous area zones', text: L.ZONES.map(z => `${z[0]}: ${z[1]}`).join('\n') + '\nTemperature classes (max surface °C): ' + L.TCLASS.map(t => `${t[0]} ${t[1]}`).join(', ') })
    add({ lang, title: 'Reading an Ex marking', text: L.MARKING.map(m => `${m[0]}: ${m[1]}`).join('\n') })
    L.PROTECTION.forEach(r => add({ lang, title: `Protection concept ${r[0]} ${r[1]}`, text: r.join(' · ') }))
    for (const [fam, f] of Object.entries(L.ETO)) {
      const prod = FAMILY_PRODUCTS[Object.keys(LEn.ETO)[Object.keys(L.ETO).indexOf(fam)]]?.[0]
      add({ lang, product: prod, title: `ETO family: ${fam} — types`, text: f.types.join('\n') })
      add({ lang, product: prod, title: `ETO family: ${fam} — requirements and standards`, text: f.req.map(r => `${r[0]}: ${r[1]}`).join('\n') + '\nStandards: ' + f.std.join(', ') })
      add({ lang, product: prod, title: `ETO family: ${fam} — datasheet and pitfalls`, text: 'Datasheet fields: ' + f.ds.join('; ') + '\nCommon mistakes:\n' + f.pit.join('\n') })
    }
    add({ lang, title: 'ETO workflow', text: L.ETO_STEPS.map((s, i) => `${i + 1}. ${s[0]}: ${s[1]}`).join('\n') })
    add({ lang, title: 'ETO design checks and documents', text: 'Checks:\n' + L.CHECKS.join('\n') + '\nDocuments: ' + L.DOCS.join(', ') })
    L.QUIZ.forEach(q => add({ lang, title: `Quiz: ${q[0]}`, text: `Answer: ${q[1][q[2]]}. ${q[3]}` }))

    // Cable tray design text: a chunk per section (a key ending in "Title" starts one)
    let cur: { title: string; lines: string[] } | null = null
    const flush = () => { if (cur) add({ lang, product: 'ct', title: `Cable tray design: ${cur.title}`, text: cur.lines.join('\n') }) }
    for (const [k, v] of Object.entries(T)) {
      if (typeof v === 'function') continue
      if (/title$/i.test(k) || !cur) { flush(); cur = { title: typeof v === 'string' && /title$/i.test(k) ? v : k, lines: [] }; if (/title$/i.test(k)) continue }
      cur.lines.push(flat(v))
    }
    flush()
  }

  // Catalog tables (numbers, language-neutral)
  const tab = (title: string, text: string) => add({ lang: 'en', product: 'ct', title, text })
  tab('Eaton B-Line steel/aluminium ladder load table (kg/m, safety factor 1.5, NEMA BI 50015 simple beam), by span in m',
    SERIES.map(s => `Series ${s.id}: rail ${s.rail} in, load depth ${s.depth} in, ${s.gauge} ga, NEMA ${s.nema}: ` + s.pts.map(([a, b]) => `${a} m ${b}`).join(', ')).join('\n'))
  tab('Eaton fibreglass (GRP/FRP) ladder load table (kg/m, safety factor 1.5) and temperature derating',
    FRP.map(s => `${s.id}: rail ${s.rail}, NEMA ${s.nema}: ` + s.pts.map(([a, b]) => `${a} m ${b}`).join(', ')).join('\n') + '\nStrength kept at continuous temperature: ' + FRP_TEMP.map(([t, f]) => `${t} °C ${Math.round(f * 100)}%`).join(', '))
  tab('Eaton B-Line strut B22 and B22A beam loads (kN, simple span, uniform load): span mm, max, L/240, L/360',
    'B22: ' + B22.map(r => r.join('/')).join('; ') + '\nB22A (back-to-back): ' + B22A.map(r => r.join('/')).join('; '))
  tab('Strut supports: threaded rod and bracket loads', 'ATR all-thread rod recommended load (safety factor 5): ' + ATR.map(r => `${r[0]} ${r[1]} kN`).join(', ') + '\nB409 channel bracket uniform load (safety factor 2.5): ' + B409.map(r => `${r[0]} arm ${r[1]} mm ${r[2]} kN`).join(', '))
  tab('Thermal expansion: maximum spacing between expansion joints (m) for 25 mm movement (Design Guide Table 3-2): temperature range °C, steel, aluminium, stainless',
    T32.map(r => r.join(' / ')).join('; '))
  tab('Cleat spacing for single-core cables (Eaton N-4, IEC 61914): max cleat spacing mm by peak short-circuit kA, for conductor spacing ' + CLEAT_D.join(', ') + ' mm',
    CLEAT.map(([s, ks]) => `${s} mm: ` + ks.join(', ') + ' kA').join('\n'))
  tab('Eaton B-Line ordering codes (catalog J and M sections): how to build a cable tray part number',
    [
      'Steel ladder straight section: series + material + rung spacing - width - length, e.g. 464G09-24-240. Series 248/258/268/378 (series 2, rails 4/5/6/7 in), 346/356/366/476 (series 3), 444/454/464/574 (series 4). Material P = pre-galvanized (indoor), G = hot-dip galvanized after fabrication (outdoor). Rung 06, 09 or 12 in; SB = solid bottom. Width 06, 09, 12, 18, 24, 30, 36 in. Length 144 (12 ft) for series 2, 240 (20 ft) for series 3 and 4; secondary 120, 144 or 288.',
      'Splice plates 9(ZN or G)-800x (x = rail height 4-7 in), one pair ships with each straight section. Expansion splice plates 9(ZN or G)-801x: 25 mm movement, need a support within 600 mm on both sides, and two 99-N1 bonding jumpers each.',
      'Hold-down clamp 9G-1249HD / 9ZN-1249HD and expansion guide 9G-1249 / 9ZN-1249, sold per piece, two per tray. Hold down at one support per expansion segment (nearest its midpoint), guides at every other support.',
      'Steel covers: 80 solid / 81 ventilated / 82 peaked + detail (2 flanged for 248/258/268, 3 flanged for the others, 4 non-flanged) + P or G18 - width - length. HDGAF (G18) covers only in 72 (6 ft) or 60 (5 ft); 144 and 120 are pre-galvanized only. Heavy-duty cover clamp 9(P or G)-width-90x4, half the number of standard clamps (3 per 10-12 ft, 2 per 5-6 ft cover).',
      'Fibreglass ladder: 24, 36 or 46 + F (polyester) or FV (vinyl ester) + rung - width - 120 (10 ft) or 240, e.g. 24F09-24-120. Splice plates 9F-4004SS6 (4 in rail) or 9F-8006SS6 (6 in), expansion 9F-4014SS6 / 9F-8016SS6, 316 hardware. Covers FC-width-120.',
      'Steel fittings (catalog L-2, Series 2, 3, 4 and 5): side-rail height (4, 5, 6 or 7) + material (G HDGAF, P pre-galvanized, A aluminium, SS4, SS6) - width - angle (30, 45, 60, 90; only for HB, VI, VO) + type + inside radius (12, 24, 36 or 48 in), e.g. 4G-24-90HB24. Types: HB horizontal bend, HT horizontal tee, HX horizontal cross, VI vertical inside bend, VO vertical outside bend, VT vertical tee, HYL/HYR wyes, LR/RR/SR left, right and straight reducers (reducer e.g. 4G-24-SR12, from 24 to 12 in). Fittings are chosen by rail height, not series. 3 in (76 mm) straight tangents. Splice plates included: 1 pair with bends and reducers, 2 pairs with a tee, 3 pairs with a cross. Non-ventilated: 5PSB-24-90HB24.',
      'Fibreglass fittings (catalog M-13): rail height 4 or 6 + F or FV (+ SB solid bottom) - width - angle (45 or 90) + type + radius 12, 24 or 36, e.g. 4F-12-90HB12.',
      'Fitting covers: cover prefix with detail 2 (flanged, all fittings) + material - width - fitting suffix, e.g. 802P-18-90HB24; vertical outside bend covers add the rail height, e.g. 802G-24-90VO24-4. Cover clamps are ordered separately.',
      'Fitting supports (NEMA VE 2, catalog M-13): a support within 2 ft (0.6 m) of each fitting end, and for horizontal bends one at the 45° point. Choose the bend radius at least the cable minimum bending radius (cable maker; often 8 to 12 x the cable diameter for armoured power cable).',
      'Strut supports: B22 channel (B22A back-to-back for longer spans), ATR all-thread rod 3/8, 1/2, 5/8, 3/4 in (3.24, 6.0, 9.6, 14.37 kN, safety factor 5), B409 brackets for wall mounting.',
    ].join('\n'))
  tab('Metsec steel trunking standard sizes (inside width x depth mm)', TRUNKING.map(t => t.join('x')).join(', ') + '. Space factor 45% maximum.')
  return out
}

// Products shown under each ETO family (matches references.FAMILY_REFS)
const FAMILY_PRODUCTS: Record<string, string[]> = {
  'Control stations and LCS': ['st', 'exd'], 'Ex distribution boards': ['db'], 'LV switchgear and MCC': ['sg'], 'Cable tray and support': ['ct'],
}

let CHUNKS: Chunk[] | null = null
let DF: Map<string, number> | null = null
let TOK: string[][] = []
const STOP = new Set('the a an and or of to in on for is are be by with at as it this that what why how which does do can from into its their there when who where i you me my we our'.split(' '))

export function tokens(s: string): string[] {
  return (s.toLowerCase().normalize('NFKD').replace(/[ً-ٰٟ]/g, '').match(/[\p{L}\p{N}]+/gu) ?? [])
    .map(w => w.replace(/^(وال|بال|فال|كال|لل|ال)(?=\p{L}{2})/u, '').replace(/(ies)$/, 'y').replace(/(?<=\w{3})(es|s|ing|ed)$/, ''))
    .filter(w => w.length > 1 && !STOP.has(w))
}

let BASE: Chunk[] | null = null
let LEARNED: Chunk[] = []
// What the academy has learned (memory.ts): joins the index at once.
export function setLearned(cs: Chunk[]) { LEARNED = cs; CHUNKS = null }
export const learnedCount = () => LEARNED.length

function index() {
  if (CHUNKS) return
  CHUNKS = [...(BASE ??= build()), ...LEARNED]
  TOK = CHUNKS.map(c => tokens(c.title + ' ' + c.text))
  DF = new Map()
  for (const ts of TOK) for (const w of new Set(ts)) DF.set(w, (DF.get(w) ?? 0) + 1)
}

// Picks the chunks that best match the question, always starting with the model on screen.
export function retrieve(q: string, opts: { product: string; variant: number; lang: 'en' | 'ar'; budget?: number }): Chunk[] {
  index()
  const cs = CHUNKS!, N = cs.length
  const qt = [...new Set(tokens(q))]
  const scored = cs.map((c, i) => {
    let s = 0
    for (const w of qt) {
      const tf = TOK[i].filter(x => x === w).length
      if (tf) s += Math.log(1 + N / (DF!.get(w) ?? 1)) * (1 + Math.log(tf))
    }
    if (s && c.product === opts.product) s *= 1.4
    if (s && c.learned) s *= c.learned === 'fix' ? 2.2 : c.learned === 'res' ? 1.25 : 0.9
    return { c, s: s / Math.sqrt(1 + TOK[i].length / 200) }
  }).filter(x => x.s > 0).sort((a, b) => b.s - a.s)

  const budget = opts.budget ?? 24000
  const pick: Chunk[] = []
  let used = 0
  const take = (c: Chunk) => { if (pick.includes(c) || used + c.text.length > budget) return; pick.push(c); used += c.text.length + c.title.length }
  // the model on screen, in both languages' terms, comes first
  const here = cs.filter(c => c.product === opts.product && c.variant === opts.variant)
  here.filter(c => c.lang === 'en').forEach(take)
  if (opts.lang === 'ar') here.filter(c => c.lang === 'ar').forEach(take)
  cs.filter(c => c.product === opts.product && c.title.startsWith('Real product') && c.lang === 'en').forEach(take)
  // expert corrections that match always travel with the answer
  const top = scored[0]?.s ?? 0
  scored.filter(x => x.c.learned === 'fix' && x.s >= top * 0.35).slice(0, 4).forEach(x => take(x.c))
  // one configuration per other product is enough: they share most of their text
  const models = new Set<string>([opts.product])
  for (const { c } of scored.slice(0, 24)) {
    if (c.variant != null) { const k = c.product + c.lang; if (c.product === opts.product || models.has(k)) continue; models.add(k) }
    take(c)
  }
  return pick
}

// Every product and configuration with its part ids: what the teacher can show.
export function sceneCatalog(lang: 'en' | 'ar'): string {
  return PRODUCTS.map(p => {
    const n = p.variants?.length ?? 1
    const rows = Array.from({ length: n }, (_, v) => {
      const loc = productParts(p.key, v, lang)
      return `  variant ${v}${loc.variants ? ` "${loc.variants[v]}"` : ''}: ` + loc.parts.map(x => `${x.node}=${x.name}`).join('; ')
    })
    return `product "${p.key}" (${p.name}):\n${rows.join('\n')}`
  }).join('\n')
}

// What the teacher's first tier holds, by product and language (for the AI Intelligence Centre)
export function indexStats(): { product: string; lang: 'en' | 'ar'; chunks: number; chars: number; learned: number }[] {
  index()
  const m = new Map<string, { product: string; lang: 'en' | 'ar'; chunks: number; chars: number; learned: number }>()
  for (const c of CHUNKS!) {
    const k = (c.product ?? 'general') + c.lang
    const e = m.get(k) ?? { product: c.product ?? 'general', lang: c.lang, chunks: 0, chars: 0, learned: 0 }
    e.chunks++; e.chars += c.text.length; if (c.learned) e.learned++
    m.set(k, e)
  }
  return [...m.values()].sort((a, b) => b.chars - a.chars)
}
