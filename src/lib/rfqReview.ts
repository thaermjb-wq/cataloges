// RFQ review: extract the requirements, then check them against the course resources
// (catalogs, standards notes), the web if allowed, and general knowledge.
import { PRODUCTS } from '../content/products3d'
import { retrieve, productParts, type Chunk } from '../content/knowledge'
import type { SampleFn } from './teacher'
import { TRAY_DEFAULT, WIDTHS, type Quote, type Site, type TraySpec } from '../content/quoteCatalog'

export type Status = 'ok' | 'check' | 'gap' | 'info'
export type Req = { name: string; value: string; ref?: string }
export type Item = { id: string; tag?: string; qty?: string; family: string; title: string; requirements: Req[] }
export type Extract = {
  project: { name?: string; client?: string; location?: string; rfqNo?: string; due?: string; summary?: string }
  site: Req[]; standards: string[]; documents: string[]; tests: string[]; items: Item[]
}
export type Check = { req: string; rfq: string; status: Status; note: string }
export type ItemReview = { id: string; product?: string; variant?: number; offer: string; status: Status; checks: Check[] }
export type General = {
  overall: string; site: Check[]; clarifications: { q: string; why: string }[]; deviations: { item: string; text: string }[]
  documents: { doc: string; note: string }[]; risks: string[]
}
export type Source = { url: string; title: string }

const FAMILIES = 'st = Ex e / Ex de control station, LCS, pushbutton or emergency-stop station; exd = Ex d flameproof control station; db = distribution board, panelboard, lighting / small-power / heat-tracing DB; sg = LV switchgear, switchboard, PCC, MCC; ct = cable tray, ladder, trunking, supports, cleats, bonding; other = anything else'

const str = (x: unknown, max = 600) => (typeof x === 'string' ? x : typeof x === 'number' ? String(x) : '').slice(0, max)
const arr = (x: unknown) => (Array.isArray(x) ? x : [])
const status = (x: unknown): Status => (x === 'ok' || x === 'check' || x === 'gap' ? x : 'info')
const req = (r: unknown): Req => { const o = (r ?? {}) as Record<string, unknown>; return { name: str(o.name, 120), value: str(o.value), ref: str(o.ref, 60) || undefined } }
const check = (c: unknown): Check => { const o = (c ?? {}) as Record<string, unknown>; return { req: str(o.req, 160), rfq: str(o.rfq, 400), status: status(o.status), note: str(o.note, 1500) } }

const langLine = (ar: boolean) => ar ? 'Write all your own text (summaries, notes, questions) in Arabic (Modern Standard); keep standards, Ex markings, units and catalog numbers in Latin script. Quote RFQ values as written.' : 'Write your own text in plain, short English. Quote RFQ values as written.'

export function extractPrompt(text: string, hasImages: boolean, ar: boolean) {
  return `You are reading a request for quotation (RFQ) or enquiry package for hazardous-area (Ex) electrical equipment for the oil and gas industry. ${hasImages ? 'Some or all of it is attached as page images.' : ''}
Extract what the client asks for. Do not judge it yet and do not add anything that is not written.
${langLine(ar)}

Reply with only one JSON object of this shape:
{"project":{"name":"","client":"","location":"","rfqNo":"","due":"","summary":"2-3 sentences: scope of supply"},
 "site":[{"name":"Area classification","value":"Zone 1, IIB T3","ref":"p.4"}],
 "standards":["IEC 60079-0", "client spec XYZ"],
 "documents":["GA drawing", "IECEx certificate"],
 "tests":["FAT witnessed by client"],
 "items":[{"id":"1","tag":"LCS-101","qty":"12","family":"st","title":"Local control station Start/Stop with ammeter","requirements":[{"name":"Enclosure material","value":"GRP","ref":"datasheet 3"}]}]}
"site" holds conditions that apply to every item: area classification, gas group, temperature class, ambient range, ingress, environment (salt, H2S, UV, desert), power supply, certification scheme (IECEx, ATEX, ECAS-Ex, SASO, NEMA/UL). "family" is one of: ${FAMILIES}. "ref" is the page, section or sheet where you found it (short). One item per distinct product line or tag group. At most 30 items and 15 requirements per item. Leave out keys you have no value for.

RFQ TEXT:
${text}`
}

function resources(chunks: Chunk[]) { return chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n') }

function header(web: boolean, ar: boolean, chunks: Chunk[]) {
  return `You are a senior application engineer for Ex electrical equipment (control stations, LCS, Ex d stations, Ex de distribution boards, LV switchgear / MCC, cable tray and supports). You are reviewing a client's RFQ for a manufacturer that will bid it, and teaching a junior engineer as you go.

SOURCE ORDER (strict):
1. The course resources below (S1, S2, …): taken from the manufacturers' catalogs the course is built on (Eaton Crouse-Hinds and B-Line, Legrand Swifts, ABB Thomas & Betts, Metsec), the standards notes (IEC 60079 series, IEC 61439, IEC 61537, NEMA, NEC) and the ETO checklists. Use them first and prefer their numbers.
2. ${web ? 'Web search for what the resources do not cover (current standard editions, product data). Search only for standards and product facts: never put client names, project names, RFQ numbers or tag numbers into search terms.' : 'No web search in this review.'}
3. Your general engineering knowledge of the standards, only where 1${web ? ' and 2' : ''} do not cover it.
End every note with a marker: [R] resources, ${web ? '[W] web, ' : ''}[G] general knowledge. Never invent catalog numbers, ratings or certificate numbers; say when something must be confirmed against the current datasheet or certificate.
Status meanings: "ok" = can be met (say how); "check" = must be confirmed (certificate, datasheet, more information); "gap" = conflicts with a standard, is inconsistent, or cannot be met as written (say why and what to propose); "info" = for information only.
${langLine(ar)}

COURSE RESOURCES:
${resources(chunks)}`
}

export function generalPrompt(x: Extract, web: boolean, ar: boolean) {
  const q = [...x.site.map(r => r.name + ' ' + r.value), ...x.standards, ...x.documents, ...x.tests, 'Ex marking zone gas group temperature class certificate documents FAT'].join(' ')
  const chunks = retrieve(q, { product: '', variant: -1, lang: ar ? 'ar' : 'en', budget: 18000 })
  return header(web, ar, chunks) + `

TASK: review the RFQ as a whole (the items are reviewed separately).
RFQ EXTRACT (JSON):
${JSON.stringify({ project: x.project, site: x.site, standards: x.standards, documents: x.documents, tests: x.tests, items: x.items.map(i => ({ id: i.id, tag: i.tag, qty: i.qty, title: i.title })) })}

Reply with only one JSON object:
{"overall":"4-6 sentences: what is asked, how well it fits standard Ex practice, the biggest risks [R]",
 "site":[{"req":"Area classification","rfq":"Zone 1 IIB T3","status":"ok","note":"why, what equipment protection level and marking this means [R]"}],
 "clarifications":[{"q":"technical query to send to the client","why":"reason [R]"}],
 "deviations":[{"item":"item id or General","text":"proposed deviation or exception with reason [G]"}],
 "documents":[{"doc":"document, certificate or test","note":"what it must contain or which standard [R]"}],
 "risks":["technical or schedule risk [G]"]${web ? ',\n "sources":[{"url":"https://…","title":"…"}]' : ''}}
Check every site condition against the standards (zone vs EPL, gas group, T-class vs ambient, IP, certification scheme). Ask about everything missing or ambiguous that a manufacturer needs before quoting (for example ambient, gas group, cable OD for glands, CT ratio, fault level). At most 15 clarifications.`
}

export function itemsPrompt(x: Extract, items: Item[], web: boolean, ar: boolean, quotes: Record<string, ReturnType<typeof quoteBrief>> = {}) {
  const lang = ar ? 'ar' : 'en'
  const fam = items.find(i => PRODUCTS.some(p => p.key === i.family))?.family ?? ''
  const chunks = retrieve(items.map(i => i.title + ' ' + i.requirements.map(r => r.name + ' ' + r.value).join(' ')).join(' ') + ' ' + x.site.map(r => r.value).join(' '),
    { product: fam, variant: 0, lang, budget: 22000 })
  const models = PRODUCTS.map(p => `"${p.key}" ${p.name}: ` + (p.variants ?? ['standard']).map((v, i) => `${i}=${v}`).join('; ')).join('\n')
  return header(web, ar, chunks) + `

3D MODELS IN THE COURSE (product key, variant index = name), to show the learner a similar product:
${models}

SITE CONDITIONS FOR ALL ITEMS: ${JSON.stringify(x.site)}
STANDARDS ASKED: ${JSON.stringify(x.standards)}

TASK: review these RFQ items one by one:
${JSON.stringify(items)}
${Object.keys(quotes).length ? `
QUOTATION DRAFTED BY THE CATALOG ENGINE (part numbers built from the Eaton ordering rules and load tables; "confirm" lines need the manufacturer's configurator). Explain in "offer" which part numbers to quote and WHY, line by line in plain words, tied to the RFQ requirements; point out anything in the draft that does not fit the RFQ:
${JSON.stringify(quotes)}
` : ''}
Reply with only one JSON object:
{"items":[{"id":"same id","product":"st","variant":1,"offer":"3-6 sentences: what to quote (part numbers) and why, e.g. 464G09-24-240 because … [R]","status":"check",
 "checks":[{"req":"requirement","rfq":"value asked","status":"ok","note":"how it is met or what to confirm, with the standard or catalog fact [R]"}]}]}
Check each requirement of the item and the site conditions that matter for it (marking vs zone, T-class with heat dissipation, ambient, IP, material vs environment, entries and glands, ratings, standards). Add checks for important things the RFQ forgot. At most 10 checks per item. "product"/"variant" = the closest 3D model, or leave them out if none is close. Item "status" = the worst of its checks.`
}

export function cleanExtract(v: unknown): Extract {
  const o = (v ?? {}) as Record<string, unknown>
  const p = (o.project ?? {}) as Record<string, unknown>
  return {
    project: { name: str(p.name, 200), client: str(p.client, 200), location: str(p.location, 200), rfqNo: str(p.rfqNo, 100), due: str(p.due, 100), summary: str(p.summary, 1200) },
    site: arr(o.site).map(req).filter(r => r.name).slice(0, 30),
    standards: arr(o.standards).map(s => str(s, 200)).filter(Boolean).slice(0, 40),
    documents: arr(o.documents).map(s => str(s, 200)).filter(Boolean).slice(0, 40),
    tests: arr(o.tests).map(s => str(s, 200)).filter(Boolean).slice(0, 30),
    items: arr(o.items).map((it, n) => {
      const i = (it ?? {}) as Record<string, unknown>
      return { id: str(i.id, 20) || String(n + 1), tag: str(i.tag, 120) || undefined, qty: str(i.qty, 40) || undefined, family: str(i.family, 10) || 'other', title: str(i.title, 300), requirements: arr(i.requirements).map(req).filter(r => r.name).slice(0, 15) }
    }).filter(i => i.title).slice(0, 30),
  }
}

export function cleanGeneral(v: unknown): General & { sources: Source[] } {
  const o = (v ?? {}) as Record<string, unknown>
  return {
    overall: str(o.overall, 3000), site: arr(o.site).map(check).filter(c => c.req).slice(0, 30),
    clarifications: arr(o.clarifications).map(c => { const x = (c ?? {}) as Record<string, unknown>; return { q: str(x.q, 600), why: str(x.why, 800) } }).filter(c => c.q).slice(0, 20),
    deviations: arr(o.deviations).map(c => { const x = (c ?? {}) as Record<string, unknown>; return { item: str(x.item, 60), text: str(x.text, 800) } }).filter(c => c.text).slice(0, 20),
    documents: arr(o.documents).map(c => { const x = (c ?? {}) as Record<string, unknown>; return { doc: str(x.doc, 200), note: str(x.note, 600) } }).filter(c => c.doc).slice(0, 30),
    risks: arr(o.risks).map(s => str(s, 600)).filter(Boolean).slice(0, 12),
    sources: sources(o.sources),
  }
}

export function cleanItems(v: unknown): { items: ItemReview[]; sources: Source[] } {
  const o = (v ?? {}) as Record<string, unknown>
  return {
    items: arr(o.items).map(it => {
      const i = (it ?? {}) as Record<string, unknown>
      const product = PRODUCTS.some(p => p.key === i.product) ? String(i.product) : undefined
      const nv = PRODUCTS.find(p => p.key === product)?.variants?.length ?? 1
      const variant = typeof i.variant === 'number' && Number.isInteger(i.variant) && i.variant >= 0 && i.variant < nv ? i.variant : 0
      return { id: str(i.id, 20), product, variant: product ? variant : undefined, offer: str(i.offer, 1500), status: status(i.status), checks: arr(i.checks).map(check).filter(c => c.req).slice(0, 14) }
    }),
    sources: sources(o.sources),
  }
}

function sources(x: unknown): Source[] {
  return arr(x).map(s => { const o = (s ?? {}) as Record<string, unknown>; return { url: str(o.url, 500), title: str(o.title, 200) } }).filter(s => /^https:\/\//.test(s.url))
}

// The question the 3D lab's teacher receives for one RFQ item.
export function labQuestion(it: Item, r: ItemReview | undefined, ar: boolean) {
  const name = (it.tag ? it.tag + ' — ' : '') + it.title
  const q = ar
    ? `اشرح على النموذج ثلاثي الأبعاد البند "${name}" من طلب عرض السعر الخاص بي: أي الأجزاء تهم متطلباته، وماذا نعرض، وما الذي يجب التحقق منه.`
    : `Explain item "${name}" from my RFQ on the 3D model: which parts matter for its requirements, what we should offer, and what must be checked.`
  const ctx = JSON.stringify({ item: it, review: r ? { offer: r.offer, checks: r.checks.map(c => ({ req: c.req, rfq: c.rfq, status: c.status })) } : undefined }).slice(0, 8000)
  return { q, ctx }
}

export const modelName = (key: string | undefined, v: number | undefined, lang: 'en' | 'ar') => {
  if (!key) return ''
  const loc = productParts(key, v ?? 0, lang)
  return loc.name + (loc.variants?.[v ?? 0] ? ' — ' + loc.variants[v ?? 0] : '')
}

export type { SampleFn }

/* ---------- mapping RFQ items to the quote engine ---------- */
export type Engine = 'tray' | 'st' | 'exd' | 'db' | 'sg' | 'none'
export type ItemMap = { id: string; engine: Engine; qty: number; tray: TraySpec; site: Site; assumptions: string[] }

export function mapPrompt(x: Extract, ar: boolean, lessons: string[] = []) {
  return `You prepare inputs for a quotation engine that builds catalog part numbers. For each RFQ item below, choose the engine and fill its inputs from the RFQ. Where the RFQ is silent, use the default given and add a short assumption sentence for it (the engineer will see and can change it).
${ar ? 'Write the assumptions in Arabic (Modern Standard); keep units and codes in Latin script.' : 'Write the assumptions in plain English.'}

Engines: "tray" = cable ladder / tray runs (Eaton B-Line steel or fibreglass ladder); "st" = Ex e / Ex de control station or LCS; "exd" = Ex d flameproof control station; "db" = Ex distribution board / panelboard; "sg" = LV switchgear / MCC (safe area); "none" = anything else.

Tray inputs (metric, numbers only):
- system: "frp" if the RFQ asks for GRP / FRP / fibreglass, else "steel"
- finish: "G" (hot-dip galvanized after fabrication) for outdoor, process, coastal or offshore; "P" (pre-galvanized) only for indoor dry areas. Default "G".
- resin: "FV" (vinyl ester) for severe chemical / splash zones, else "F" (polyester)
- widthIn: inside width in inches, one of ${WIDTHS.join(', ')} (convert mm ÷ 25.4 and round UP to the next size). Default 24.
- rung: rung spacing in inches 6, 9 or 12. Default 9.
- runM: total run length in metres (from quantity if given in m or ft). Default 60.
- spanM: support spacing in metres. Default 3.
- loadKgM: cable weight per metre. Default 60.
- concKg: concentrated load in kg (0 if none). levels: number of tray tiers on one support. Default 1.
- tMax / tMin: highest and lowest METAL temperature in °C. Gulf default 85 and 5.
- ambientC: continuous tray temperature for fibreglass derating. Default the maximum ambient.
- cover: "none", "solid" or "ventilated". Default "none".
- fittings as counts (0 if the RFQ does not list them; never invent them): hb90 / hb45 (horizontal bends), vo90 / vi90 / vo45 / vi45 (vertical outside / inside bends), ht (tees), hx (crosses), sr (reducers) and redToIn (the narrower width, inches).
- radiusIn: fitting inside radius in inches, 12, 24, 36 or 48 (from the RFQ, else 24). cableOdMm: outside diameter of the largest cable in mm if the RFQ or cable schedule gives it, else 0.
Site inputs for Ex items (from the item or the general site conditions): zone (0, 1, 2), gas ("IIA", "IIB", "IIC"), tclass (1-6, the number of the required T-class), taMax (°C), ip (number), offshore (true for offshore, coastal or marine).

${lessons.length ? `LESSONS LEARNED FROM EARLIER QUOTES (the estimators corrected these engine inputs; when an item here is similar, apply the same choice unless this RFQ says otherwise, and say so in an assumption):
${lessons.map(l => '- ' + l).join('\n')}

` : ''}SITE CONDITIONS: ${JSON.stringify(x.site)}
ITEMS: ${JSON.stringify(x.items)}

Reply with only one JSON object:
{"items":[{"id":"1","engine":"tray","qty":1,"tray":{"system":"steel","finish":"G","resin":"F","widthIn":24,"rung":9,"runM":120,"spanM":3,"loadKgM":60,"concKg":0,"levels":1,"tMax":85,"tMin":5,"ambientC":50,"cover":"none","hb90":0,"hb45":0,"vo90":0,"vi90":0,"vo45":0,"vi45":0,"ht":0,"hx":0,"sr":0,"redToIn":12,"radiusIn":24,"cableOdMm":0},"site":{"zone":1,"gas":"IIB","tclass":3,"taMax":55,"ip":66,"offshore":false},"assumptions":["Run length not given: 120 m assumed"]}]}
"qty" = number of units for Ex items (1 for tray). Include every item id.`
}

const num = (v: unknown, d: number, lo: number, hi: number) => (typeof v === 'number' && isFinite(v) ? Math.min(hi, Math.max(lo, v)) : d)
const cnt = (v: unknown) => Math.round(num(v, 0, 0, 2000))
export function cleanTray(v: unknown): TraySpec {
  const o = (v ?? {}) as Record<string, unknown>, d = TRAY_DEFAULT
  const w = num(o.widthIn, d.widthIn, 6, 36)
  return {
    system: o.system === 'frp' ? 'frp' : 'steel', finish: o.finish === 'P' ? 'P' : 'G', resin: o.resin === 'FV' ? 'FV' : 'F',
    widthIn: WIDTHS.find(x => x >= w) ?? 36, rung: [6, 9, 12].includes(o.rung as number) ? (o.rung as number) : 9,
    runM: num(o.runM, d.runM, 1, 20000), spanM: num(o.spanM, d.spanM, 0.5, 8), loadKgM: num(o.loadKgM, d.loadKgM, 0, 1000), concKg: num(o.concKg, 0, 0, 2000),
    levels: Math.round(num(o.levels, 1, 1, 6)), tMax: num(o.tMax, d.tMax, -60, 150), tMin: num(o.tMin, d.tMin, -60, 150), ambientC: num(o.ambientC, d.ambientC, -40, 93),
    cover: o.cover === 'solid' || o.cover === 'ventilated' ? o.cover : 'none', supports: true,
    hb90: cnt(o.hb90), hb45: cnt(o.hb45), vo90: cnt(o.vo90), vi90: cnt(o.vi90), vo45: cnt(o.vo45), vi45: cnt(o.vi45), ht: cnt(o.ht), hx: cnt(o.hx), sr: cnt(o.sr),
    radiusIn: [12, 24, 36, 48].includes(o.radiusIn as number) ? (o.radiusIn as number) : 24, cableOdMm: num(o.cableOdMm, 0, 0, 200), redToIn: WIDTHS.includes(o.redToIn as number) ? (o.redToIn as number) : 12,
  }
}
export function cleanSite(v: unknown): Site {
  const o = (v ?? {}) as Record<string, unknown>, r: Site = {}
  if ([0, 1, 2].includes(o.zone as number)) r.zone = o.zone as number
  if (o.gas === 'IIA' || o.gas === 'IIB' || o.gas === 'IIC') r.gas = o.gas
  if (typeof o.tclass === 'number' && o.tclass >= 1 && o.tclass <= 6) r.tclass = Math.round(o.tclass)
  if (typeof o.taMax === 'number') r.taMax = o.taMax
  if (typeof o.ip === 'number') r.ip = o.ip
  if (o.offshore === true) r.offshore = true
  return r
}
export function cleanMap(v: unknown, x: Extract): ItemMap[] {
  const got = arr((v as Record<string, unknown>)?.items)
  return x.items.map(it => {
    const o = (got.find(g => str((g as Record<string, unknown>)?.id, 20) === it.id) ?? {}) as Record<string, unknown>
    const fam = ['st', 'exd', 'db', 'sg'].includes(it.family) ? it.family : it.family === 'ct' ? 'tray' : 'none'
    const engine = (['tray', 'st', 'exd', 'db', 'sg', 'none'].includes(o.engine as string) ? o.engine : fam) as Engine
    return { id: it.id, engine, qty: Math.max(1, Math.round(num(o.qty, parseInt(it.qty ?? '1') || 1, 1, 100000))), tray: cleanTray(o.tray), site: cleanSite(o.site), assumptions: arr(o.assumptions).map(a => str(a, 300)).filter(Boolean).slice(0, 10) }
  })
}

export const quoteBrief = (q: Quote) => ({ title: q.title, lines: q.lines.map(l => `${l.qty} ${l.unit} ${l.pn} — ${l.desc} [${l.status === 'cat' ? 'catalog rule' : 'confirm'}]`), checks: q.checks.map(c => `${c.ok === false ? 'FAIL' : c.ok ? 'OK' : 'INFO'} ${c.label}: ${c.value} (${c.note})`), notes: q.notes })
