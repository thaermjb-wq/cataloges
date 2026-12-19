// The presentation agent. In Claude it reads the board in the user's order, checks it against the
// academy library, builds a storyline and picks a visual for each slide. Outside Claude the deck is
// built from the board as it stands (no rewriting), so it is never empty or pretend.
// After either path every slide is checked: part numbers and prices that are not in the board or
// the library are flagged, and nothing unverified is labelled "verified".
import { retrieve } from '../content/knowledge'
import type { MapNode } from './maps'
import type { SampleFn } from './teacher'
import type { Deck, Item, Layout, Project, Settings, Slide, Status } from './studio'
import { uid } from './studio'
import { THEMES, themeOf } from './deck'
import { illusById, illusCatalog } from './illus'
import { FACILITIES, facTotals } from '../content/facilities'

/** every Studio call uses Claude's strongest model tier */
const TIER = 'complex'
/** asks Claude for JSON; one more try when a reply is cut off or unreadable (never after a stop, a refusal or a rate limit) */
async function ask(sample: SampleFn, q: string, signal?: AbortSignal): Promise<Record<string, unknown>> {
  try { return ((await sample.json(q, { signal, modelTier: TIER })) ?? {}) as Record<string, unknown> } catch (e) {
    const code = (e as { code?: string })?.code
    if (signal?.aborted || code === 'not_granted' || code === 'rate_limited' || (e as Error)?.name === 'AbortError') throw e
    return ((await sample.json(q + '\n\nReply with valid JSON only, complete, nothing else.', { signal, modelTier: TIER })) ?? {}) as Record<string, unknown>
  }
}

/* ---------- what the agent can show: academy figures, data for charts, library text per slide ---------- */
/** typical quantities per facility, the academy's teaching figures: data the agent may chart */
export const dataBlock = () => 'Typical quantities per facility (academy teaching figures for the example facility of each kind; the project documents decide):\n' + FACILITIES.map(f => { const t = facTotals(f), q = (...k: (keyof typeof t)[]) => k.reduce((a, x) => a + (t[x] ?? 0), 0); return `${f.n[0]}: LCS ${q('lcs')}, ESD stations ${q('esd')}, control stations ${q('cs')}, junction boxes ${q('jb', 'ijb')}, distribution boards ${q('db', 'ldb')}, sockets ${q('sock')}, light fittings ${q('light', 'flood', 'emlt')}, cable tray ${q('tray')} m` }).join('\n')
/** the library text for a set of slides: what each slide is about, in the deck's language */
function libFor(qs: string[], lang: 'en' | 'ar', budget = 26000): string {
  const seen = new Set<string>(), out: string[] = []
  const per = Math.max(2500, Math.floor(budget / Math.max(1, qs.length)))
  let used = 0
  for (const q of qs) {
    let got = 0
    for (const c of retrieve(q, { product: '', variant: -1, lang, budget: 60000 })) {
      if (c.lang !== lang || seen.has(c.id) || c.title.startsWith('Quiz') || got + c.text.length > per || used + c.text.length > budget) continue
      seen.add(c.id); out.push(`[${c.title}] ${c.text}`); got += c.text.length; used += c.text.length
    }
  }
  return out.join('\n\n')
}
/** the titles of the library chapters related to the brief, so the plan can draw on them */
function libTopics(q: string, lang: 'en' | 'ar'): string {
  const seen = new Set<string>()
  return retrieve(q, { product: '', variant: -1, lang, budget: 200000 }).filter(c => c.lang === lang && !c.title.startsWith('Quiz') && !seen.has(c.title) && seen.add(c.title)).slice(0, 70).map(c => '- ' + c.title).join('\n')
}
const PLACEHOLDER = /to be (supplied|confirmed|added|provided|defined)|\bTBD\b|\bTBC\b|not (in|given in) the (board|library|sources)|supplied by the user|must be supplied/i
/** no placeholders on a slide: lines that only say something is missing are removed */
function scrub(sl: Slide): Slide {
  const ok = (t?: string) => !t || !PLACEHOLDER.test(t)
  const table = (sl.table ?? []).filter((r, i) => i === 0 || r.every(c => ok(c)))
  const x: Slide = { ...sl, bullets: sl.bullets.filter(b => ok(b)), right: sl.right?.filter(b => ok(b)), cards: sl.cards?.filter(c => ok(c.t) && ok(c.h)), flowD: sl.flowD?.map(t => (ok(t) ? t : '')), table: table.length > 1 ? table : undefined, callout: ok(sl.callout) ? sl.callout : undefined, sub: ok(sl.sub) ? sl.sub : undefined }
  if (x.layout === 'table' && !x.table) x.layout = x.fig ? 'image' : 'bullets'
  if (x.layout === 'cards' && !x.cards?.length) x.layout = 'bullets'
  return x
}

const AUD: Record<Settings['audience'], [string, string]> = {
  customers: ['Customers', 'العملاء'], operators: ['Operators', 'المشغّلون'], epc: ['EPC contractors', 'مقاولو EPC'], consultants: ['Consultants', 'الاستشاريون'],
  distributors: ['Distributors', 'الموزّعون'], sales: ['Internal sales', 'المبيعات الداخلية'], tech: ['Technical teams', 'الفرق الفنية'], mgmt: ['Senior management', 'الإدارة العليا'],
}
export const audName = (a: Settings['audience'], l: 'en' | 'ar') => AUD[a][l === 'ar' ? 1 : 0]
const OUT: Record<Settings['output'], string> = { deck: 'a presentation', solution: 'a solution presentation', proposal: 'a technical proposal document', training: 'training material', customer: 'a customer document' }

/** the items the deck may use: included, and not confidential when the output hides it */
export const usable = (p: Project) => p.items.filter(i => i.inc && !(p.set.hideConf && i.conf))

const sentences = (t: string) => t.split(/\n+|(?<=[.!?؟])\s+(?=[A-Z\u0600-\u06ff0-9])/).map(s => s.replace(/^[-•*\d.)\s]+/, '').trim()).filter(s => s.length > 2)
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const tableOf = (t: string) => { const rows = t.split('\n').filter(l => /\t|\|/.test(l)).map(l => l.split(/\t|\|/).map(c => c.trim()).filter((c, i, a) => c || (i > 0 && i < a.length - 1))).filter(r => r.length > 1 && !r.every(c => /^:?-+:?$/.test(c))); return rows.length >= 2 ? rows : null }
const flowOf = (t: string) => { const p = t.split(/\s*(?:→|->|⟶|➔)\s*/).map(s => s.trim()).filter(Boolean); return p.length >= 3 ? p.map(s => s.slice(0, 60)) : null }

/* ---------- without Claude: the board as it stands ---------- */
export function buildLocal(p: Project): Deck {
  const s = p.set, l = s.lang, ar = l === 'ar', items = usable(p)
  const per = s.depth === 1 ? 3 : s.depth === 2 ? 5 : 7
  const seen = new Set<string>()
  const slides: Slide[] = []
  const mk = (x: Partial<Slide> & { layout: Layout; title: string }): Slide => ({ id: 's' + uid(), bullets: [], notes: '', sources: [], status: 'verified', ...x })
  slides.push(mk({ layout: 'title', title: s.title || p.name, sub: s.objective || undefined, bullets: [(ar ? 'لـ: ' : 'For: ') + audName(s.audience, l)] }))
  const heads = items.filter(i => i.kind === 'heading' && !i.lvl).map(i => i.title)
  const agenda = heads.length ? heads : items.filter(i => !['heading', 'note'].includes(i.kind)).map(i => i.title).slice(0, 8)
  if (agenda.length > 1) slides.push(mk({ layout: 'bullets', title: ar ? 'جدول الأعمال' : 'Agenda', bullets: agenda.slice(0, 9) }))
  for (const it of items) {
    const base = { sources: it.srcLabel ? [it.srcLabel] : [], status: it.status, from: [it.id], conf: it.conf, notes: it.note ?? '' }
    if (it.kind === 'heading') { slides.push(mk({ layout: 'section', title: it.title, sub: it.text || undefined, ...base, status: 'verified' })); continue }
    if (it.kind === 'note') { const last = slides[slides.length - 1]; last.notes = [last.notes, it.title, it.text].filter(Boolean).join('\n'); continue }
    // a long item with lecture headings (a map branch with its detail): one slide per heading
    const parts = it.text.split(/\n(?=#{1,4} )/).map(x => { const m = /^#{1,4} (.*)\n?([\s\S]*)$/.exec(x); return m ? { h: m[1].trim(), b: m[2] } : { h: '', b: x } }).map(x => ({ ...x, b: x.b.split('\n').filter(l => !l.includes(' | ')).join('\n') })).filter(x => x.b.trim())
    if (parts.length > 2) {
      slides.push(mk({ layout: it.map ? 'map' : 'section', title: it.title, map: it.map ? trimMap(it.map) : undefined, ...base, status: it.map ? it.status : 'verified' }))
      // short parts (map node lines) are grouped as bullets; long ones (lecture chapters) get a slide each;
      // the item gets its share of the slides asked for
      const quota = Math.max(3, Math.floor(s.slides / Math.max(1, items.filter(i => i.kind !== 'heading' && i.kind !== 'note').length)) - 1)
      const out: { t: string; b: string[] }[] = []; let grp: string[] = []
      const flush = () => { if (grp.length) out.push({ t: it.title, b: grp }); grp = [] }
      for (const x of parts) {
        if (x.b.trim().length < 220) { grp.push(x.h ? `${x.h}: ${x.b.trim().split('\n')[0]}` : x.b.trim()); if (grp.length >= per) flush(); continue }
        flush()
        const bs = sentences(x.b).filter(b => { const k = norm(b); if (!k || seen.has(k)) return false; seen.add(k); return true }).slice(0, per)
        if (bs.length) out.push({ t: x.h || it.title, b: bs })
      }
      flush()
      for (const x of out.slice(0, quota)) slides.push(mk({ layout: 'bullets', title: x.t, bullets: x.b.map(b => b.replace(/:\s*$/, '').slice(0, 260)), ...base }))
      continue
    }
    const tb = tableOf(it.text); if (tb) { slides.push(mk({ layout: 'table', title: it.title, table: tb, bullets: it.text.split('\n').filter(l => l.trim() && !/\t|\|/.test(l)).slice(0, 3).map(b => b.slice(0, 240)), ...base })); continue }
    if (it.map) { slides.push(mk({ layout: 'map', title: it.title, map: trimMap(it.map), ...base })); continue }
    const fl = flowOf(it.text); if (fl) { slides.push(mk({ layout: 'flow', title: it.title, flow: fl, ...base })); continue }
    const bs = [...(it.pn ? [(ar ? 'رقم الكتالوج: ' : 'Catalogue number: ') + it.pn] : []), ...sentences(it.text)].filter(b => { const k = norm(b); if (!k || seen.has(k)) return false; seen.add(k); return true })
    const chunks: string[][] = []
    for (let k = 0; k < bs.length; k += per) chunks.push(bs.slice(k, k + per))
    if (s.depth === 1) chunks.splice(1)
    if (!chunks.length) chunks.push([])
    chunks.forEach((c, k) => slides.push(mk({ layout: it.img && k === 0 ? (c.length ? 'bullets' : 'image') : 'bullets', title: it.title + (k ? (ar ? ' (تابع)' : ' (cont.)') : ''), bullets: c.map(b => b.slice(0, 260)), img: k === 0 ? it.img : undefined, ...base })))
  }
  const secs = slides.filter(x => x.layout === 'section').map(x => x.title)
  slides.push(mk({ layout: 'closing', title: ar ? 'الخلاصة والخطوات التالية' : 'Summary and next steps', bullets: (secs.length ? secs : agenda).slice(0, 6) }))
  return { title: s.title || p.name, sub: s.objective, slides, at: Date.now(), by: 'local', lang: l }
}
function trimMap(m: MapNode, d = 0): MapNode { return { ...m, kids: d >= 2 ? undefined : m.kids?.slice(0, 8).map(k => trimMap(k, d + 1)) } }

/* ---------- checking every slide ---------- */
const PN = /\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{1,8}(?:-[A-Z0-9]{1,10}){0,4}\b/g
const MONEY = /(?:\b(?:USD|AED|SAR|QAR|KWD|OMR|BHD|EUR|GBP)\s?\d[\d,.]*|[$€£]\s?\d[\d,.]*|\d[\d,.]*\s?(?:USD|AED|SAR|QAR|KWD|OMR|BHD|EUR|GBP)\b)/g
const IGNORE = new Set(['IP66', 'IP65', 'IP67', 'IP68', 'IP54', 'IP55', 'IIA', 'IIB', 'IIC', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'NEMA', 'IEC', 'UL', 'ATEX', 'IECEX', 'API', 'LV', 'MV', 'HV', 'MCC', 'VSD', 'UPS', 'LCS', 'ESD', 'JB', 'DB', 'GRP', 'EPC', 'RFQ', 'CCTV', 'HVAC', 'LNG', 'LPG', 'NGL', 'FPSO', 'GOSP'])
export function check(slides: Slide[], items: Item[], lib: string, lang: 'en' | 'ar'): Slide[] {
  const src = (items.map(i => `${i.title} ${i.text} ${i.pn ?? ''}`).join(' ') + ' ' + lib).toUpperCase()
  const ar = lang === 'ar'
  return slides.map(s => {
    const txt = [s.title, s.sub, s.chart?.title, ...(s.chart?.labels ?? []), ...s.bullets, ...(s.right ?? []), ...(s.table ?? []).flat(), ...(s.flow ?? []), ...(s.flowD ?? []), ...(s.cards ?? []).flatMap(c => [c.h, c.t]), ...(s.stats ?? []).flatMap(c => [c.v, c.l]), s.callout].filter(Boolean).join(' ')
    const warn: string[] = []
    const pns = [...new Set((txt.toUpperCase().match(PN) ?? []).filter(x => x.length >= 4 && /\d/.test(x) && /[A-Z]/.test(x) && !IGNORE.has(x) && !/^(IEC|EN|API|NFPA|IEEE|ISO|NEC|BS|UL)\d/.test(x) && !/^\d+(MM|M|IN|KG|KV|V|A|KW|HZ|FT|LB|MPH|C)$/.test(x) && !/^(19|20)\d\dS?$/.test(x)))]
    const miss = pns.filter(x => !src.includes(x))
    if (miss.length) warn.push((ar ? 'أرقام غير موجودة في المصادر: ' : 'Not found in the board or library: ') + miss.slice(0, 6).join(', ') + (ar ? ' — يجب التأكيد' : ' (confirm)'))
    const money = (txt.match(MONEY) ?? []).filter(m => !src.includes(m.toUpperCase()))
    const nums = (s.chart?.series ?? []).flatMap(z => z.values).filter(v => !src.includes(String(v)) && !src.includes(v.toLocaleString('en-US')))
    if (nums.length) warn.push((ar ? 'أرقام في المخطط ليست في المصادر: ' : 'Chart figures not found in the sources: ') + nums.slice(0, 6).join(', '))
    if (money.length) warn.push((ar ? 'أسعار ليست من مصادرك: ' : 'Prices not from your sources: ') + money.join(', '))
    const confUsed = (s.from ?? []).some(id => items.find(i => i.id === id)?.conf)
    let status: Status = s.status
    if (warn.length && status === 'verified') status = 'assumption'
    if (status === 'verified' && !(s.from ?? []).length && !s.sources.length && !['title', 'section', 'closing'].includes(s.layout)) status = 'ai'
    return { ...s, warn: warn.length ? warn : undefined, status, conf: confUsed || undefined }
  })
}

/* ---------- with Claude ---------- */
// every item goes to the agent whole, up to a total budget shared between the items
const briefs = (xs: Item[], budget = 90000) => {
  const per = Math.max(1500, Math.min(40000, Math.floor(budget / Math.max(1, xs.length))))
  return xs.map(i => ({ id: i.id, kind: i.kind, title: i.title, text: i.text.length > per ? i.text.slice(0, per) + ' […shortened]' : i.text, status: i.status, source: i.srcLabel ?? '', pn: i.pn, sub: i.lvl === 1 || undefined, note: i.note, hasMap: !!i.map, mapBranches: i.map ? (i.map.kids ?? []).map(k => k.t + ((k.kids ?? []).length ? ': ' + (k.kids ?? []).map(z => z.t).join(', ') : '')) : undefined, hasPicture: !!i.img }))
}
const SCHEMA = `{"id"?: keep if given, "layout": "title" | "section" | "bullets" | "two" | "table" | "flow" | "map" | "image" | "compare" | "cards" | "stats" | "closing", "title": "an assertion headline that states the point, not a topic label", "sub": "one framing line", "bullets": ["complete statements of 8 to 24 words with the specific facts"], "right": ["second column, for two/compare"], "table": [["header", ...], [...]], "flow": ["short step name", ...], "flowD": ["one sentence of detail for each step, same order"], "cards": [{"h": "2 to 5 word heading", "t": "1 to 2 sentences with the specifics"}], "stats": [{"v": "a figure from the sources, e.g. 64", "l": "what it counts, e.g. local control stations in a typical LNG train"}], "chart": {"type": "bar" | "hbar" | "doughnut" | "line", "title": "", "unit": "", "labels": ["category"], "series": [{"name": "", "values": [numbers exactly as in the data or sources]}]} (for layout "chart"), "figure": "an illustration id from the list (shown with layout image or bullets)", "callout": "the so-what for this audience, specific, or ''", "mapFrom": "item id whose map to draw", "pictureFrom": "item id whose picture to show", "from": ["ids of the board items this slide uses"], "sources": ["academy titles or item sources used"], "status": "verified" (only if every statement is in the board or library text) | "assumption" | "ai", "notes": "speaker notes"}`
const RULES = `Rules you must follow:
- Use only facts in the board, the library text and the data below. Never invent part numbers, catalogue numbers, specifications, dimensions, certifications, standards, references, prices, discounts, delivery times or commitments.
- Never write placeholders on a slide ("to be supplied", "TBD", "to be confirmed", empty table cells): when a fact is not in the sources, use facts you do have instead and list what is missing in "gaps".
- Keep the user's order of headings and items; you may merge, split or move a point only to improve the flow, and say so in "summary".
- Remove repetition. Each slide makes one point.
- Mark a slide "verified" only when every statement is in the board or library; "assumption" for reasoned conclusions; "ai" for your own framing.
- Give almost every content slide a visual: an academy illustration ("figure"), a chart from the data, or a diagram layout (flow, cards, stats, table, compare, map, picture). Plain bullet slides: at most one in five.
- Items marked as notes are the user's instructions: obey them, do not show them as content.
- Write in ${'LANG'}. Plain text, no markdown.`
function ctxFor(items: Item[], lang: 'en' | 'ar') {
  const q = items.map(i => i.title + ' ' + i.text.slice(0, 200)).join(' ').slice(0, 3000)
  const prods = ['facilities', 'exprod', 'trayprod']
  const seen = new Set<string>()
  return prods.flatMap(product => retrieve(q, { product, variant: 0, lang, budget: 4000 })).filter(c => !seen.has(c.id) && seen.add(c.id)).map(c => `[${c.title}] ${c.text}`).join('\n\n').slice(0, 12000)
}
// a text cut to n characters ends at a word, with "…", never in the middle of a word
const str = (v: unknown, n = 400) => { if (typeof v !== 'string') return ''; if (v.length <= n) return v; const y = v.slice(0, n - 1); const k = y.lastIndexOf(' '); return (k > n * 0.6 ? y.slice(0, k) : y).replace(/[\s,;:–-]+$/, '') + '…' }
// sources are named by topic: the app's own workings (learned answers, approved conversations) are not shown to the audience
const srcName = (t: string) => t.replace(/^Learned answer:\s*/i, 'Academy note: ').replace(/^Conversation approved by the user about\s*/i, 'Academy page: ').replace(/^3D model:\s*/i, 'Product model: ')
const arr = (v: unknown) => (Array.isArray(v) ? v : [])
const LAYOUTS: Layout[] = ['title', 'section', 'bullets', 'two', 'table', 'flow', 'map', 'image', 'compare', 'cards', 'stats', 'chart', 'closing']
function cleanSlide(v: unknown, items: Item[], keepId?: string): Slide | null {
  const o = (v ?? {}) as Record<string, unknown>
  const title = str(o.title, 160); if (!title) return null
  const byId = (k: unknown) => items.find(i => i.id === str(k, 40))
  const mapIt = byId(o.mapFrom), picIt = byId(o.pictureFrom)
  let layout = (LAYOUTS.includes(o.layout as Layout) ? o.layout : 'bullets') as Layout
  if (layout === 'map' && !mapIt?.map) layout = 'bullets'
  const fig = illusById(str(o.figure, 40)) ? str(o.figure, 40) : undefined
  const co = (o.chart ?? null) as Record<string, unknown> | null
  const labels = arr(co?.labels).map(x => str(x, 60)).filter(Boolean).slice(0, 14)
  const series = arr(co?.series).map(z => { const q = (z ?? {}) as Record<string, unknown>; return { name: str(q.name, 60), values: arr(q.values).slice(0, labels.length).map(Number) } }).filter(z => z.values.length === labels.length && z.values.every(Number.isFinite)).slice(0, 4)
  const chart = labels.length >= 2 && series.length ? { type: (['bar', 'hbar', 'doughnut', 'line'].includes(str(co?.type)) ? str(co?.type) : labels.some(l => l.length > 14) ? 'hbar' : 'bar') as 'bar', title: str(co?.title, 120) || undefined, unit: str(co?.unit, 30) || undefined, labels, series } : undefined
  if (layout === 'chart' && !chart) layout = 'bullets'
  if (layout === 'image' && !picIt?.img && !fig) layout = 'bullets'
  const cards = arr(o.cards).map(c => { const x = (c ?? {}) as Record<string, unknown>; return { h: str(x.h, 80), t: str(x.t, 320) } }).filter(c => c.h || c.t).slice(0, 6)
  const stats = arr(o.stats).map(c => { const x = (c ?? {}) as Record<string, unknown>; return { v: str(x.v, 24), l: str(x.l, 140) } }).filter(c => c.v).slice(0, 4)
  if (layout === 'cards' && !cards.length) layout = 'bullets'
  if (layout === 'stats' && !stats.length) layout = 'bullets'
  const st = (['verified', 'assumption', 'ai'].includes(str(o.status)) ? o.status : 'ai') as Status
  return {
    id: keepId ?? (str(o.id, 30) || 's' + uid()), layout, title, sub: str(o.sub, 200) || undefined,
    bullets: arr(o.bullets).map(b => str(b, 300)).filter(Boolean).slice(0, 7), right: arr(o.right).map(b => str(b, 300)).filter(Boolean).slice(0, 7),
    table: arr(o.table).map(r => arr(r).map(c => str(c, 170))).filter(r => r.length).slice(0, 14), flow: arr(o.flow).map(b => str(b, 60)).filter(Boolean).slice(0, 10), flowD: arr(o.flowD).map(b => str(b, 260)).slice(0, 10), cards: cards.length ? cards : undefined, stats: stats.length ? stats : undefined, chart, fig,
    callout: str(o.callout, 220) || undefined, map: mapIt?.map ? trimMap(mapIt.map) : undefined, img: picIt?.img,
    from: arr(o.from).map(x => str(x, 40)).filter(id => items.some(i => i.id === id)), sources: arr(o.sources).map(x => srcName(str(x, 140))).filter(Boolean).slice(0, 6),
    status: st, notes: str(o.notes, 3000),
  }
}

const WRITE = `How to write each slide:
- The headline states the point (for example "Every LNG train needs about 60 local control stations"), not a topic label.
- Carry the real substance of the source text onto the slide: the specific equipment, zones, gas groups, temperature classes, typical quantities, materials, standards and reasons. Nothing generic that could be on any slide.
- Choose the layout that fits the content: "stats" for 2 to 4 figures taken from the sources, "cards" for 3 to 6 parallel ideas (heading plus a sentence each), "flow" with "flowD" for a process, "table" for options against criteria (3 or more rows), "compare" for two options, "two" for two related lists, "map" only when an item has a map and the structure is the point, "image" when an item has a picture, "bullets" for an argument (3 to 6 bullets).
- Vary the layouts: no more than two "bullets" slides in a row.
- The callout is the so-what for this audience, specific to the slide; leave it empty rather than repeating the headline.
- Speaker notes: 80 to 150 words a presenter can say, adding the explanation and the examples from the source text.
- Figures (counts, lengths, temperatures) only as they are in the sources, said as typical or teaching figures when the source says so. A teaching figure never appears in a headline as what a plant "needs" or as "typical".
- Room on the slide: at most 6 bullets (6 per column on "two" and "compare"), each under 170 characters; table cells under 110 characters; flowD under 200 characters; card text under 220 characters. Split a topic over two slides rather than crowd one.
- Units: metric first (kg/m, m, mm, °C), the catalogue's imperial value in brackets only where it is the catalogue's own figure. Do not switch between lb/ft and kg/m from slide to slide.
- Products and part numbers: only Eaton (B-Line, Crouse-Hinds) products and part numbers from the sources. Do not name other manufacturers or their products, on the slide or in the sources.
- When a slide decodes a part number, every row explains that same part number; do not mix in figures for another series.
- Write for the audience, not about this app: never mention "the model", "the upload", "the tool", "learned answers", how many models or families the academy holds, or conversations with the user. Name sources by their topic.`

/** the brief: the user's own instructions on the board and in the settings */
const briefOf = (p: Project, items: Item[]) => {
  const s = p.set, notes = items.filter(i => i.kind === 'note').map(i => [i.title, i.text].filter(Boolean).join(': '))
  if (s.theme === 'custom' && s.custom?.brief) notes.push('The user\'s style guide for the writing: ' + String(s.custom.brief))
  for (const c of p.comments ?? []) notes.push((c.item ? `On "${p.items.find(i => i.id === c.item)?.title ?? 'an item'}": ` : '') + c.text)
  return `Title "${s.title || p.name}". Objective: ${s.objective || '(not given)'}. Audience: ${audName(s.audience, 'en')}. Output: ${OUT[s.output]}. Depth ${s.depth} of 3 (1 overview, 2 standard, 3 in-depth technical). Length: ${s.slides} slides (about ${s.minutes} minutes).${notes.length ? `\nThe user's instructions and comments, to follow exactly:\n- ${notes.join('\n- ')}` : ''}`
}
// the outline of an item for planning: its title, its headings and its opening
const outlineOf = (i: Item) => ({ id: i.id, kind: i.kind, title: i.title, words: i.text.split(/\s+/).length, sub: i.lvl === 1 || undefined, status: i.status, hasMap: !!i.map, hasPicture: !!i.img, note: i.note,
  headings: i.text.split('\n').filter(l => /^#{1,4} /.test(l)).map(l => l.replace(/^#+ /, '')).slice(0, 60), opening: i.text.replace(/^#+ .*$/gm, '').trim().slice(0, 500) })

type PlanSlide = { title: string; purpose: string; layout: string; from: string[]; use?: string; visual?: string }
type Plan = { title: string; sub: string; storyline: string; summary: string; gaps: string[]; sections: { title: string; sub: string; slides: PlanSlide[] }[]; closing: { title: string; bullets: string[] } }

export async function buildAI(sample: SampleFn, p: Project, signal?: AbortSignal, onStep?: (msg: string) => void): Promise<Deck> {
  const s = p.set, items = usable(p).filter(i => i.kind !== 'note'), all = usable(p), lang = s.lang === 'ar' ? 'Arabic' : 'English'
  // the title, the contents, the closing and one divider per section come on top of the content slides
  const secs = Math.min(8, Math.max(2, Math.round(s.slides / 8))), content = Math.max(3, s.slides - 3 - secs)
  // 1. the plan: storyline, sections and the job of every slide, from the brief
  onStep?.(s.lang === 'ar' ? 'يخطط الوكيل للقصة والأقسام…' : 'The agent is planning the storyline and sections…')
  const planPrompt = `You are the presentation agent of an oil & gas electrical academy (hazardous-area Ex products and B-Line cable tray). Plan ${OUT[s.output]} from the user's Brainstorm board.

THE BRIEF (this decides everything):
${briefOf(p, all)}

The board, in the user's order (an outline of each item: its headings and its opening; the full text is used when the slides are written):
${JSON.stringify(items.map(outlineOf))}

The academy library chapters related to this brief (the slides are written from their full text; plan slides on them, above all when the board is thin):
${libTopics([briefOf(p, all), ...items.map(i => i.title)].join(' '), s.lang)}

Illustrations you can put on slides (id: what it shows):
${illusCatalog(s.lang)}

Data you can chart:
${dataBlock()}

Plan it like a senior presenter:
- Work out what the audience must understand and believe at the end, and build a logical storyline to get there: context, then the substance, then what it means for them and what to do.
- Use the board items that serve the brief; leave out items or parts that do not, and list them in "summary". Draw on the headings of long items: one item may give several slides.
- Exactly ${content} content slides in total across the sections (the title, the section dividers and the closing are added on top). Group them into about ${secs} sections.
- For every slide: a headline that states its point, its purpose (what it must prove or teach), the best layout (bullets, two, table, flow, map, image, compare, cards, stats, chart), the ids of the board items it draws on (may be empty when it draws on the library), in "use" the library chapters or item headings to take the facts from, and in "visual" an illustration id from the list, "chart" or the diagram layout.
- Make it visual: an illustration where one fits the point (the fire triangle, zones, gas groups, the Ex marking, a flame path, an IS loop, a gland, a tray span, a facility drawing…), a chart where the data says something (quantities per facility, comparisons), stats for headline figures. At most one plain bullet slide in five.
- Plan only slides the sources can fill with real facts: no slide that would need information nobody has given.
- Do not repeat a point on two slides.

Reply as JSON: {"title": "", "sub": "", "storyline": "the logic of the deck in 2 to 4 sentences", "summary": "how you ordered it, what you merged and what you left out and why", "gaps": ["information missing for this brief that the user should add"], "sections": [{"title": "", "sub": "", "slides": [{"title": "", "purpose": "", "layout": "", "from": ["item ids"], "use": "", "visual": ""}]}], "closing": {"title": "", "bullets": ["3 to 5 takeaways and next steps"]}}. Write in ${lang}.`
  const pv = (await ask(sample, planPrompt, signal)) as Partial<Plan>
  const plan: Plan = { title: str(pv.title, 160) || s.title || p.name, sub: str(pv.sub, 200), storyline: str(pv.storyline, 800), summary: str(pv.summary, 1500), gaps: arr(pv.gaps).map(g => str(g, 300)).filter(Boolean).slice(0, 10),
    sections: arr(pv.sections).map(x => { const o = (x ?? {}) as Record<string, unknown>; return { title: str(o.title, 160), sub: str(o.sub, 200), slides: arr(o.slides).map(y => { const q = (y ?? {}) as Record<string, unknown>; return { title: str(q.title, 200), purpose: str(q.purpose, 400), layout: str(q.layout, 20), from: arr(q.from).map(z => str(z, 40)), use: str(q.use, 400), visual: str(q.visual, 60) || undefined } }).filter(y => y.title) } }).filter(x => x.title && x.slides.length),
    closing: { title: str((pv.closing as Record<string, unknown> | undefined)?.title, 160), bullets: arr((pv.closing as Record<string, unknown> | undefined)?.bullets).map(b => str(b, 300)).filter(Boolean).slice(0, 6) } }
  if (!plan.sections.length) throw new Error('empty')
  // the user asked for a length: when the plan is well short of it, the agent extends it once
  const planned = () => plan.sections.reduce((a, x) => a + x.slides.length, 0)
  if (planned() < content * 0.8) {
    onStep?.(s.lang === 'ar' ? 'يوسّع الوكيل الخطة إلى العدد المطلوب…' : 'The agent is extending the plan to the length you asked for…')
    try {
      const ev = await ask(sample, `${planPrompt}\n\nYour plan so far has ${planned()} content slides but the user asked for ${content}. Here it is: ${JSON.stringify(plan.sections.map(x => ({ title: x.title, slides: x.slides.map(y => y.title) })))}\nAdd ${content - planned()} more content slides that go deeper (more detail, examples, comparisons, figures from the library), keeping the storyline. Reply as JSON: {"add": [{"section": section number from 1, "after": slide title it follows, "slide": {"title": "", "purpose": "", "layout": "", "from": [], "use": "", "visual": ""}}]}`, signal)
      for (const a of arr(ev.add)) {
        const o = (a ?? {}) as Record<string, unknown>, q = (o.slide ?? {}) as Record<string, unknown>
        const sec = plan.sections[Math.max(0, Math.min(plan.sections.length - 1, (Number(o.section) || 1) - 1))]
        const ps: PlanSlide = { title: str(q.title, 200), purpose: str(q.purpose, 400), layout: str(q.layout, 20), from: arr(q.from).map(z => str(z, 40)), use: str(q.use, 400), visual: str(q.visual, 60) || undefined }
        if (!ps.title) continue
        const k = sec.slides.findIndex(y => y.title === str(o.after, 200))
        sec.slides.splice(k < 0 ? sec.slides.length : k + 1, 0, ps)
      }
    } catch (e) { if (signal?.aborted) throw e }
  }
  const outline = plan.sections.map((x, k) => `${k + 1}. ${x.title}: ${x.slides.map(y => y.title).join(' | ')}`).join('\n')
  // 2. the slides, a section (or part of one) at a time, from the full text of the items it uses
  const jobs: { sec: number; slides: PlanSlide[] }[] = []
  plan.sections.forEach((x, k) => { for (let i = 0; i < x.slides.length; i += 6) jobs.push({ sec: k, slides: x.slides.slice(i, i + 6) }) })
  const out: Slide[][] = new Array(jobs.length)
  let done = 0
  const libs: string[] = []
  const write = async (j: number) => {
    const job = jobs[j], sec = plan.sections[job.sec]
    const ids = new Set(job.slides.flatMap(x => x.from))
    const used = items.filter(i => ids.has(i.id))
    const lib = libFor(job.slides.map(x => [x.title, x.purpose, x.use].filter(Boolean).join(' ')), s.lang)
    libs.push(lib)
    const prompt = `You are the presentation agent of an oil & gas electrical academy (hazardous-area Ex products and B-Line cable tray). Write the slides of one section of a planned deck.

THE BRIEF:
${briefOf(p, all)}

The storyline: ${plan.storyline}
The whole deck: ${outline}

Write section ${job.sec + 1} "${sec.title}"${jobs.filter(x => x.sec === job.sec).length > 1 ? ' (this part of it)' : ''}: exactly these ${job.slides.length} slides, in this order:
${JSON.stringify(job.slides)}

${RULES.replace('LANG', lang)}
${WRITE}

The full text of the board items these slides draw on:
${JSON.stringify(briefs(used.length ? used : items, 60000))}

The academy library text for these slides (trusted; take the facts, figures and examples from it):
${lib || '(nothing found)'}

Illustrations (put the id in "figure" when the planned visual is one, or when one clearly shows the slide's point):
${illusCatalog(s.lang)}

Data you can chart (use the numbers exactly):
${dataBlock()}

Reply as JSON: {"slides": [${SCHEMA}]}, one slide for each planned slide, in order.`
    const v = (await ask(sample, prompt, signal))
    out[j] = arr(v.slides).map(x => cleanSlide(x, items)).filter((x): x is Slide => !!x).map(scrub)
    done++; onStep?.(s.lang === 'ar' ? `كُتب ${done} من ${jobs.length} أجزاء…` : `Written ${done} of ${jobs.length} parts…`)
  }
  onStep?.(s.lang === 'ar' ? `يكتب الوكيل ${jobs.length} أجزاء…` : `The agent is writing ${jobs.length} parts…`)
  { // four writers at a time; a part that still fails after ask()'s retry is left out, not the whole deck
    let next = 0, failed = 0
    const worker = async () => { while (next < jobs.length) { const j = next++; try { await write(j) } catch (e) { if (signal?.aborted) throw e; failed++; out[j] = [] } } }
    await Promise.all([0, 1, 2, 3].map(worker))
    if (failed === jobs.length) throw new Error('empty')
  }
  const mk = (x: Partial<Slide> & { layout: Layout; title: string }): Slide => ({ id: 's' + uid(), bullets: [], notes: '', sources: [], status: 'verified', ...x })
  const slides: Slide[] = [mk({ layout: 'title', title: plan.title, sub: plan.sub || s.objective || undefined, bullets: [(s.lang === 'ar' ? 'لـ: ' : 'For: ') + audName(s.audience, s.lang)] })]
  if (plan.sections.length > 1) slides.push(mk({ layout: 'cards', title: s.lang === 'ar' ? 'ما سنغطيه' : 'What we will cover', cards: plan.sections.slice(0, 6).map((x, k) => ({ h: `${k + 1}. ${x.title}`, t: x.sub })), status: 'ai' }))
  plan.sections.forEach((x, k) => {
    slides.push(mk({ layout: 'section', title: x.title, sub: x.sub || undefined, status: 'ai' }))
    jobs.forEach((j, n) => { if (j.sec === k) slides.push(...(out[n] ?? [])) })
  })
  slides.push(mk({ layout: 'closing', title: plan.closing.title || (s.lang === 'ar' ? 'الخلاصة والخطوات التالية' : 'Summary and next steps'), bullets: plan.closing.bullets, status: 'ai' }))
  if (slides.filter(x => !['title', 'section', 'closing', 'cards'].includes(x.layout) || x.from?.length).length < 2) throw new Error('empty')
  const lib = libs.join('\n') + '\n' + dataBlock()
  return { title: plan.title, sub: plan.sub, slides: check(slides, all, lib, s.lang), at: Date.now(), by: 'ai', lang: s.lang, summary: [plan.storyline, plan.summary].filter(Boolean).join('\n\n'), gaps: plan.gaps }
}

/** improve or regenerate one slide, following the user's instruction */
export async function improveSlide(sample: SampleFn, p: Project, d: Deck, i: number, how: string, signal?: AbortSignal): Promise<Slide> {
  const s = p.set, items = usable(p), sl = d.slides[i]
  const used = items.filter(x => sl.from?.includes(x.id)), pool = used.length ? used : items
  const lib = ctxFor(pool, s.lang)
  const prompt = `You are the presentation agent of an oil & gas electrical academy. Rewrite slide ${i + 1} of "${d.title}" for ${audName(s.audience, 'en')}, depth ${s.depth} of 3.
The user's instruction: ${how || 'make it clearer and more visual'}
${RULES.replace('LANG', s.lang === 'ar' ? 'Arabic' : 'English')}
The slides before and after (titles): ${d.slides.slice(Math.max(0, i - 2), i + 3).map((x, k) => `${Math.max(0, i - 2) + k + 1}. ${x.title}`).join(' | ')}
The slide now: ${JSON.stringify({ ...sl, map: sl.map ? '(a map)' : undefined, img: sl.img ? '(a picture)' : undefined })}
Board items it may use: ${JSON.stringify(briefs(pool.slice(0, 40), 40000))}
Library text: ${(libFor([sl.title, how, ...(sl.bullets ?? [])].join(' ').split(/(?<=\.)\s/).slice(0, 4), s.lang, 14000) + '\n' + lib.slice(0, 5000)) || '(nothing found)'}
Illustrations you can add ("figure"): ${illusCatalog(s.lang)}
Data you can chart: ${dataBlock()}
Reply as JSON: one slide ${SCHEMA}`
  const v = await ask(sample, prompt, signal)
  const n = cleanSlide(v, items, sl.id)
  if (!n) throw new Error('empty')
  if (!n.map && sl.map && n.layout === 'map') n.map = sl.map
  return scrub(check([n], items, lib + '\n' + dataBlock(), s.lang)[0])
}

/** the AI discussion on the Brainstorm card */
export type Ans = { a: string; cites: string[] }
export function localAnswer(q: string, lang: 'en' | 'ar'): Ans {
  const seen = new Set<string>()
  const cs = ['facilities', 'exprod', 'trayprod'].flatMap(product => retrieve(q, { product, variant: 0, lang, budget: 2500 })).filter(c => !seen.has(c.id) && seen.add(c.id)).slice(0, 4)
  const cut = (x: string) => { if (x.length <= 520) return x; const y = x.slice(0, 520); const k = Math.max(y.lastIndexOf('. '), y.lastIndexOf('。'), y.lastIndexOf('؟ ')); return k > 200 ? y.slice(0, k + 1) : y.replace(/\s+\S*$/, '') + '…' }
  return { a: cs.map(c => `${c.title}: ${cut(c.text)}`).join('\n\n'), cites: cs.map(c => c.title) }
}

/** the AI chat in the Presentation Studio: the user asks for changes, the agent revises the deck and may pick a template */
export type Opt = { reply: string; deck: Deck; theme?: string; color?: string; custom?: NonNullable<Settings['custom']>; changed: number }
export async function optimise(sample: SampleFn, p: Project, d: Deck, msg: string, hist: { role: 'user' | 'agent'; text: string }[], signal?: AbortSignal): Promise<Opt> {
  const s = p.set, items = usable(p), lib = ctxFor(items, s.lang)
  const deckJson = d.slides.map((x, i) => ({ n: i + 1, id: x.id, layout: x.layout, title: x.title, sub: x.sub, bullets: x.bullets, right: x.right?.length ? x.right : undefined, table: x.table?.length ? x.table : undefined, flow: x.flow?.length ? x.flow : undefined, callout: x.callout, status: x.status, from: x.from, sources: x.sources, notes: x.notes || undefined, hasMap: !!x.map || undefined, hasPicture: !!x.img || undefined }))
  const prompt = `You are the presentation agent of an oil & gas electrical academy. The user is improving the presentation "${d.title}" with you.
Audience: ${audName(s.audience, 'en')}; depth ${s.depth} of 3; about ${s.slides} slides; template now: "${themeOf(s).id}".
Templates you can switch to (id: look): ${THEMES.map(t => `${t.id}: ${t.d[0]}`).join(' | ')}
${RULES.replace('LANG', s.lang === 'ar' ? 'Arabic' : 'English')}
- Change only what the user asks for (and what that needs); keep every other slide as it is.

The conversation so far:
${hist.slice(-8).map(h => `${h.role === 'user' ? 'User' : 'You'}: ${h.text.slice(0, 800)}`).join('\n') || '(new)'}
The user now says: ${msg}

The deck now: ${JSON.stringify(deckJson)}
Board items you may use: ${JSON.stringify(briefs(items, 50000))}
Library text: ${(libFor([msg, d.title], s.lang, 14000) + '\n' + lib.slice(0, 4000)) || '(nothing found)'}
Illustrations you can add ("figure"): ${illusCatalog(s.lang)}
Data you can chart: ${dataBlock()}

The user's own style can also be changed here ("style": only the fields to change, or null): ${STYLE_FIELDS}.

Reply as JSON: {"reply": "a short answer to the user: what you changed and why, or what you need from them", "theme": "a template id if the user wants one of the built-in looks, else null", "style": {fields to change in the user's own style, e.g. {"name": "My design"}} or null, "color": "#rrggbb accent if the user asked for a colour, else null", "slides": the whole revised deck in order, where an unchanged slide is just {"id": "...", "same": true}, a changed slide is the full slide with its "id", a new slide is a full slide without "id", and a removed slide is left out. Each full slide: ${SCHEMA}}`
  const v = (await ask(sample, prompt, signal))
  const byId = new Map(d.slides.map(x => [x.id, x]))
  let changed = 0
  const out: Slide[] = []
  for (const raw of arr(v.slides)) {
    const o = (raw ?? {}) as Record<string, unknown>
    const id = str(o.id, 40), old = id ? byId.get(id) : undefined
    if (old && o.same) { out.push(old); continue }
    const n = cleanSlide(o, items, old?.id)
    if (!n) { if (old) out.push(old); continue }
    if (old && !n.map && old.map && n.layout === 'map') n.map = old.map
    if (old && !n.img && old.img && (o.hasPicture || n.layout === 'image')) n.img = old.img
    out.push(n); changed++
  }
  const theme = THEMES.some(t => t.id === str(v.theme, 20)) ? str(v.theme, 20) : undefined
  const st = v.style && typeof v.style === 'object' ? v.style as Record<string, unknown> : null
  const prev = s.theme === 'custom' && s.custom ? s.custom : { base: themeOf(s).id }
  const custom = st && Object.keys(st).length ? cleanCustom({ ...prev, ...st }, prev.base) : undefined
  const color = /^#[0-9a-f]{6}$/i.test(str(v.color, 7)) ? str(v.color, 7) : undefined
  const removed = d.slides.filter(x => !out.some(y => y.id === x.id)).length
  const slides = out.length >= 1 ? [...check(out.filter(x => !byId.has(x.id) || x !== byId.get(x.id)), items, lib, s.lang)] : []
  // put checked slides back in order
  const checked = new Map(slides.map(x => [x.id, x]))
  const final = out.length ? out.map(x => checked.get(x.id) ?? x) : d.slides
  return { reply: str(v.reply, 2000) || '—', deck: { ...d, slides: final, at: Date.now() }, theme, color, custom, changed: changed + removed }
}

/** outside Claude the chat can still switch templates by name */
export function localOptimise(msg: string, lang: 'en' | 'ar'): { reply: string; theme?: string } {
  const m = msg.toLowerCase()
  const t = THEMES.find(x => m.includes(x.id) || m.includes(x.n[0].toLowerCase()) || msg.includes(x.n[1]))
  if (t) return { theme: t.id, reply: lang === 'ar' ? `طُبّق قالب «${t.n[1]}».` : `Applied the “${t.n[0]}” template.` }
  return { reply: lang === 'ar' ? 'خارج Claude أستطيع فقط تبديل القالب بالاسم (مثل: تنفيذي، المحيط، منتصف الليل). افتح الأكاديمية في Claude ليعدّل الوكيل الشرائح.' : 'Outside Claude I can only switch the template by name (e.g. Executive, Ocean, Midnight). Open the academy in Claude for the agent to rework the slides.' }
}

/* ---------- the style designer: the user describes a look, the agent returns theme fields ---------- */
type Custom = NonNullable<Settings['custom']>
const HEX = /^#[0-9a-f]{6}$/i
const COLOR_KEYS = ['bg', 'ink', 'mut', 'acc', 'onAcc', 'line', 'card', 'card2', 'coverBg', 'coverInk', 'coverMut', 'secBg', 'secInk', 'secMut', 'headBg', 'headInk', 'th', 'thInk', 'rowB', 'grid'] as const
const ENUMS: Record<string, string[]> = { cover: ['panel', 'full', 'band', 'frame'], head: ['bar', 'rule', 'band', 'side'], bul: ['dot', 'dash', 'square', 'diamond'] }
const FONTS: Record<string, string> = { sans: '"Segoe UI", system-ui, -apple-system, Roboto, Tahoma, sans-serif', serif: 'Georgia, "Times New Roman", Tahoma, serif', palatino: '"Palatino Linotype", Palatino, Georgia, Tahoma, serif', trebuchet: '"Trebuchet MS", "Segoe UI", Tahoma, sans-serif', helvetica: '"Helvetica Neue", Helvetica, Arial, Tahoma, sans-serif' }
const lum = (h: string) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const contrast = (a: string, b: string) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
/** keeps only valid fields, and fixes text colours that would be unreadable on their background */
export function cleanCustom(v: Record<string, unknown>, base: string): Custom {
  const out: Custom = { base: THEMES.some(t => t.id === v.base) ? String(v.base) : base }
  if (typeof v.name === 'string' && v.name.trim()) out.name = v.name.trim().slice(0, 30)
  for (const k of COLOR_KEYS) if (typeof v[k] === 'string' && HEX.test(v[k] as string)) out[k] = (v[k] as string).toLowerCase()
  for (const [k, ok] of Object.entries(ENUMS)) if (typeof v[k] === 'string' && ok.includes(v[k] as string)) out[k] = v[k] as string
  for (const k of ['hf', 'bf']) {
    const f = typeof v[k] === 'string' ? (v[k] as string).trim() : ''
    if (FONTS[f.toLowerCase()]) out[k] = FONTS[f.toLowerCase()]
    else if (f.includes(',')) out[k] = f.slice(0, 200) // already a font stack (kept from before)
    else if (/^[\w .'-]{2,40}$/.test(f)) out[k] = `"${f.replace(/['"]/g, '')}", ${/serif|garamond|georgia|times|playfair|merriweather|lora|baskerville|palatino/i.test(f) && !/sans/i.test(f) ? FONTS.serif : FONTS.sans}`
  }
  if (typeof v.r === 'number' && isFinite(v.r)) out.r = Math.max(0, Math.min(20, Math.round(v.r)))
  for (const k of ['stripe', 'kicker', 'secNum', 'hu']) if (typeof v[k] === 'boolean') out[k] = v[k] as boolean
  for (const k of ['ts', 'bs']) if (typeof v[k] === 'number' && isFinite(v[k] as number)) out[k] = Math.max(0.75, Math.min(1.45, v[k] as number))
  if (v.foot === 'none' || v.foot === 'line') out.foot = v.foot
  if (typeof v.cardLine === 'string' && HEX.test(v.cardLine)) out.cardLine = v.cardLine.toLowerCase()
  if (typeof v.coverArt === 'string' && illusById(v.coverArt)) out.coverArt = v.coverArt
  if (typeof v.brief === 'string' && v.brief.trim()) out.brief = v.brief.trim().slice(0, 3000)
  const th = { ...(THEMES.find(t => t.id === out.base) ?? THEMES[0]), ...out } as unknown as Record<string, string>
  const pairs: [string, string][] = [['ink', 'bg'], ['ink', 'card'], ['coverInk', 'coverBg'], ['secInk', 'secBg'], ['thInk', 'th'], ['onAcc', 'acc'], ['headInk', 'headBg']]
  for (const [f, b] of pairs) if (th[f] && th[b] && HEX.test(th[f]) && HEX.test(th[b]) && contrast(th[f], th[b]) < 4.5) out[f] = lum(th[b]) > 0.4 ? '#111111' : '#ffffff'
  if (th.mut && th.bg && HEX.test(th.mut) && HEX.test(th.bg) && contrast(th.mut, th.bg) < 3) out.mut = lum(th.bg) > 0.4 ? '#555555' : '#b5bcc3'
  return out
}
const STYLE_FIELDS = `base (a base template id to start from), name (2-3 words), bg (page), ink (text), mut (secondary text), acc (the accent), onAcc (text on the accent), line (rules), card and card2 (box fills; card2 is the soft accent box for key messages), cardLine (#hex border on cards, or omit), cover ("panel": dark side panel | "full": full-bleed dark cover | "band": dark top band | "frame": framed light cover), coverBg, coverInk, coverMut, coverArt (an academy drawing id shown beside the title on a "full" or "band" cover, or omit), secBg, secInk, secMut (section dividers), secNum (true for big section numbers 01, 02… on the dividers), head ("bar": short accent bar above the title | "rule": thin rule under the title | "band": coloured heading band | "side": accent strip on the side), headBg and headInk (for the band), kicker (true for a small uppercase section label above every title), hu (true for uppercase titles), hf and bf (heading and body fonts: any font name such as "Inter Tight", "Inter", "Georgia", or "sans" | "serif" | "palatino" | "trebuchet" | "helvetica"), ts and bs (title and body size scale, 0.8 to 1.4, 1 is normal), bul ("dot" | "dash" | "square" | "diamond"), r (corner radius 0-20), th and thInk (table header), rowB (table stripe), stripe (true for a hazard stripe), grid (#hex for a blueprint grid, or omit), foot ("line" | "none"), brief (the content and tone rules of the style guide that are about writing, not looks: headline style, numbers, callouts, sources, density; empty if none)`
export async function designTheme(sample: SampleFn, s: Settings, msg: string, hist: { role: 'user' | 'agent'; text: string }[], signal?: AbortSignal): Promise<{ reply: string; custom: Custom }> {
  const cur = themeOf(s)
  const prompt = `You are the art director of an oil & gas electrical academy. The user describes the presentation style they want, sometimes as a full style guide; you turn it into a template the slide engine draws, as close to their description as the fields allow.
The template now (JSON): ${JSON.stringify({ ...cur, n: undefined, d: undefined })}
Base templates (id: look): ${THEMES.map(t => `${t.id}: ${t.d[0]}`).join(' | ')}
Academy drawings for the cover (id: what it shows): ${illusCatalog(s.lang)}
The conversation so far:
${hist.slice(-8).map(h => `${h.role === 'user' ? 'User' : 'You'}: ${h.text.slice(0, 1500)}`).join('\n') || '(new)'}
The user now says: ${msg}

Fields you can set: ${STYLE_FIELDS}.
Rules: colours are #rrggbb taken from the user's words or guide when given; text must stay readable (contrast at least 4.5:1); set every field the description implies (a full guide usually sets almost all of them); when the user asks for a small change, change only that and keep the rest. Map what has no exact field to the nearest one (e.g. a photo cover with a scrim → cover "full" with coverArt; a hairline under the title → head "rule"; numbered dividers → secNum). Put the writing rules into "brief". In "reply", say in 2-3 sentences what you set, and name honestly anything the engine cannot draw.
Reply as JSON: {"reply": "", "template": {fields}}`
  const v = await ask(sample, prompt, signal)
  const t = (v.template ?? {}) as Record<string, unknown>
  const prev = s.theme === 'custom' && s.custom ? s.custom : { base: cur.id }
  return { reply: str(v.reply, 900) || '—', custom: cleanCustom({ ...prev, ...t }, prev.base) }
}
/** outside Claude: colours and a few words are understood without a model */
const NAMED: Record<string, string> = { red: '#c62828', crimson: '#b0122b', orange: '#e8762c', amber: '#f5a300', yellow: '#f5c400', gold: '#b08d57', green: '#0f9d6b', teal: '#14b8a6', cyan: '#0891b2', blue: '#1d4ed8', navy: '#1b2a41', purple: '#6d28d9', violet: '#7c3aed', pink: '#db2777', magenta: '#c026d3', brown: '#7a4a2a', grey: '#59636d', gray: '#59636d', black: '#111111', white: '#ffffff',
  'أحمر': '#c62828', 'برتقالي': '#e8762c', 'أصفر': '#f5c400', 'ذهبي': '#b08d57', 'أخضر': '#0f9d6b', 'أزرق': '#1d4ed8', 'كحلي': '#1b2a41', 'بنفسجي': '#6d28d9', 'وردي': '#db2777', 'بني': '#7a4a2a', 'رمادي': '#59636d', 'أسود': '#111111' }
export function localDesign(s: Settings, msg: string): { reply: string; custom: Custom } {
  const m = msg.toLowerCase(), ar = s.lang === 'ar'
  const cur = s.theme === 'custom' && s.custom ? s.custom : { base: themeOf(s).id }
  const t: Record<string, unknown> = { ...cur }, did: string[] = []
  const hex = m.match(/#[0-9a-f]{6}/i)?.[0] ?? Object.entries(NAMED).find(([k]) => new RegExp(`(^|[^\\p{L}])${k}($|[^\\p{L}])`, 'u').test(m))?.[1]
  if (hex) { t.acc = hex; t.th = hex; t.onAcc = lum(hex) > 0.4 ? '#111111' : '#ffffff'; t.thInk = t.onAcc; did.push(ar ? 'لون الإبراز' : 'accent colour') }
  if (/dark|night|داكن|ليلي/.test(m)) { Object.assign(t, { bg: '#151a20', ink: '#eef1f4', mut: '#a3adb7', line: '#2b333c', card: '#1e252d', rowB: '#1a2027', coverBg: '#0e1216', coverInk: '#ffffff', coverMut: '#a3adb7', secBg: '#0e1216', secInk: '#ffffff', secMut: '#a3adb7' }); did.push(ar ? 'خلفية داكنة' : 'dark background') }
  if (/light|white|bright|فاتح|أبيض/.test(m)) { Object.assign(t, { bg: '#ffffff', ink: '#16191c', mut: '#59636d', line: '#e3e6e9', card: '#f4f5f6', rowB: '#f6f7f8' }); did.push(ar ? 'خلفية فاتحة' : 'light background') }
  if (/serif|elegant|classic|أنيق|كلاسيك/.test(m)) { t.hf = 'palatino'; did.push(ar ? 'عناوين مذيّلة' : 'serif titles') }
  if (/modern|sans|clean|حديث|نظيف/.test(m)) { t.hf = 'sans'; t.bf = 'sans'; did.push(ar ? 'خط حديث' : 'modern font') }
  if (/round|soft|دائري|ناعم/.test(m)) { t.r = 16; did.push(ar ? 'زوايا دائرية' : 'round corners') }
  if (/sharp|square|حاد|مربع/.test(m)) { t.r = 0; did.push(ar ? 'زوايا حادة' : 'sharp corners') }
  if (/band|شريط/.test(m)) { t.head = 'band'; t.headBg = t.acc ?? themeOf(s).acc; did.push(ar ? 'شريط العنوان' : 'heading band') }
  if (/hazard|stripe|تحذير/.test(m)) { t.stripe = true; did.push(ar ? 'شريط التحذير' : 'hazard stripe') }
  if (/grid|blueprint|شبكة|مخطط/.test(m)) { t.grid = '#e9eef3'; did.push(ar ? 'شبكة' : 'grid') }
  if (hex || did.length) { // the soft accent box follows the accent and the page colour
    const base = { ...(THEMES.find(x => x.id === cur.base) ?? THEMES[0]), ...t } as unknown as Record<string, string>
    const a2 = [1, 3, 5].map(i => parseInt(base.acc.slice(i, i + 2), 16)), b2 = [1, 3, 5].map(i => parseInt(base.bg.slice(i, i + 2), 16))
    if (HEX.test(base.acc) && HEX.test(base.bg)) t.card2 = '#' + a2.map((v, i) => Math.round(v * 0.16 + b2[i] * 0.84).toString(16).padStart(2, '0')).join('')
  }
  const custom = cleanCustom(t, cur.base)
  const reply = did.length ? (ar ? `طُبّق: ${did.join('، ')}. داخل Claude يصمّم الوكيل النمط كاملاً من وصفك.` : `Applied: ${did.join(', ')}. In Claude the agent designs the whole style from your description.`)
    : (ar ? 'خارج Claude أفهم الألوان (مثل: أزرق أو #1d4ed8) وكلمات مثل داكن، أنيق، دائري، شريط، شبكة.' : 'Outside Claude I understand colours (e.g. blue or #1d4ed8) and words like dark, elegant, round, band, grid, hazard.')
  return { reply, custom }
}

/** new board items since the deck was made: the agent writes slides for them only and places them in the storyline */
export async function addToDeck(sample: SampleFn, p: Project, d: Deck, fresh: Item[], signal?: AbortSignal): Promise<{ deck: Deck; reply: string; n: number }> {
  const s = p.set, items = usable(p), lang = s.lang === 'ar' ? 'Arabic' : 'English'
  const lib = libFor(fresh.map(i => `${i.title} ${i.text.slice(0, 300)}`), s.lang, 18000)
  const prompt = `You are the presentation agent of an oil & gas electrical academy. The user added new material to the Brainstorm board after the presentation "${d.title}" was made. Write the slides this new material needs (usually one or two per item, more for a long item; none for an item the deck already covers fully) and say where each goes.

THE BRIEF:
${briefOf(p, items)}

The deck now (n | id | layout | title):
${d.slides.map((x, i) => `${i + 1} | ${x.id} | ${x.layout} | ${x.title}`).join('\n')}

The new board items (full text):
${JSON.stringify(briefs(fresh, 50000))}

${RULES.replace('LANG', lang)}
${WRITE}

The academy library text for this material: ${lib || '(nothing found)'}
Illustrations ("figure"): ${illusCatalog(s.lang)}
Data you can chart: ${dataBlock()}

Reply as JSON: {"reply": "one or two sentences: what you added and where", "slides": [{"after": "id of the slide it follows", ...one slide ${SCHEMA}}]}`
  const v = await ask(sample, prompt, signal)
  const slides = [...d.slides]
  let n = 0
  for (const raw of arr(v.slides)) {
    const o = (raw ?? {}) as Record<string, unknown>
    const sl = cleanSlide(o, items); if (!sl) continue
    const c = scrub(check([sl], items, lib + '\n' + dataBlock(), s.lang)[0])
    const k = slides.findIndex(x => x.id === str(o.after, 40))
    const at = k < 0 ? Math.max(1, slides.length - 1) : k + 1
    slides.splice(at, 0, c); n++
  }
  return { deck: { ...d, slides, at: Date.now() }, reply: str(v.reply, 600), n }
}
