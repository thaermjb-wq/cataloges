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
    if (it.map) { slides.push(mk({ layout: 'map', title: it.title, map: trimMap(it.map), ...base })); continue }
    const tb = tableOf(it.text); if (tb) { slides.push(mk({ layout: 'table', title: it.title, table: tb, bullets: it.text.split('\n').filter(l => l.trim() && !/\t|\|/.test(l)).slice(0, 3).map(b => b.slice(0, 240)), ...base })); continue }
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
    const txt = [s.title, s.sub, ...s.bullets, ...(s.right ?? []), ...(s.table ?? []).flat(), ...(s.flow ?? []), s.callout].filter(Boolean).join(' ')
    const warn: string[] = []
    const pns = [...new Set((txt.toUpperCase().match(PN) ?? []).filter(x => x.length >= 4 && /\d/.test(x) && /[A-Z]/.test(x) && !IGNORE.has(x) && !/^(IEC|EN|API|NFPA|IEEE|ISO|NEC|BS|UL)\d/.test(x) && !/^\d+(MM|M|IN|KG|KV|V|A|KW|HZ|FT|LB|MPH|C)$/.test(x) && !/^(19|20)\d\dS?$/.test(x)))]
    const miss = pns.filter(x => !src.includes(x))
    if (miss.length) warn.push((ar ? 'أرقام غير موجودة في المصادر: ' : 'Not found in the board or library: ') + miss.slice(0, 6).join(', ') + (ar ? ' — يجب التأكيد' : ' (confirm)'))
    const money = (txt.match(MONEY) ?? []).filter(m => !src.includes(m.toUpperCase()))
    if (money.length) warn.push((ar ? 'أسعار ليست من مصادرك: ' : 'Prices not from your sources: ') + money.join(', '))
    const confUsed = (s.from ?? []).some(id => items.find(i => i.id === id)?.conf)
    let status: Status = s.status
    if (warn.length && status === 'verified') status = 'assumption'
    if (status === 'verified' && !(s.from ?? []).length && !s.sources.length && !['title', 'section', 'closing'].includes(s.layout)) status = 'ai'
    return { ...s, warn: warn.length ? warn : undefined, status, conf: confUsed || undefined }
  })
}

/* ---------- with Claude ---------- */
const brief = (i: Item) => ({ id: i.id, kind: i.kind, title: i.title, text: i.text.slice(0, i.kind === 'heading' ? 300 : 1600), status: i.status, source: i.srcLabel ?? '', pn: i.pn, sub: i.lvl === 1 || undefined, note: i.note, hasMap: !!i.map, hasPicture: !!i.img })
const SCHEMA = `{"id"?: keep if given, "layout": "title" | "section" | "bullets" | "two" | "table" | "flow" | "map" | "image" | "compare" | "closing", "title": "", "sub": "", "bullets": ["≤ 18 words each"], "right": ["second column, for two/compare"], "table": [["header", ...], [...]], "flow": ["step", ...], "callout": "one key message or ''", "mapFrom": "item id whose map to draw", "pictureFrom": "item id whose picture to show", "from": ["ids of the board items this slide uses"], "sources": ["academy titles or item sources used"], "status": "verified" (only if every statement is in the board or library text) | "assumption" | "ai", "notes": "speaker notes"}`
const RULES = `Rules you must follow:
- Use only facts in the board and the library text below. Never invent part numbers, catalogue numbers, specifications, dimensions, certifications, standards, references, prices, discounts, delivery times or commitments. If something needed is missing, say so in "gaps" and keep the slide general.
- Keep the user's order of headings and items; you may merge, split or move a point only to improve the flow, and say so in "summary".
- Remove repetition. Each slide makes one point.
- Mark a slide "verified" only when every statement is in the board or library; "assumption" for reasoned conclusions; "ai" for your own framing.
- Use a visual on most slides: map (when an item has a map), picture (when an item has a picture), flow for processes, table or compare for options, callout for the key message.
- Items marked as notes are the user's instructions: obey them, do not show them as content.
- Write in ${'LANG'}. Plain text, no markdown.`
function ctxFor(items: Item[], lang: 'en' | 'ar') {
  const q = items.map(i => i.title + ' ' + i.text.slice(0, 200)).join(' ').slice(0, 3000)
  const prods = ['facilities', 'exprod', 'trayprod']
  const seen = new Set<string>()
  return prods.flatMap(product => retrieve(q, { product, variant: 0, lang, budget: 4000 })).filter(c => !seen.has(c.id) && seen.add(c.id)).map(c => `[${c.title}] ${c.text}`).join('\n\n').slice(0, 12000)
}
const str = (v: unknown, n = 400) => (typeof v === 'string' ? v.slice(0, n) : '')
const arr = (v: unknown) => (Array.isArray(v) ? v : [])
const LAYOUTS: Layout[] = ['title', 'section', 'bullets', 'two', 'table', 'flow', 'map', 'image', 'compare', 'closing']
function cleanSlide(v: unknown, items: Item[], keepId?: string): Slide | null {
  const o = (v ?? {}) as Record<string, unknown>
  const title = str(o.title, 160); if (!title) return null
  const byId = (k: unknown) => items.find(i => i.id === str(k, 40))
  const mapIt = byId(o.mapFrom), picIt = byId(o.pictureFrom)
  let layout = (LAYOUTS.includes(o.layout as Layout) ? o.layout : 'bullets') as Layout
  if (layout === 'map' && !mapIt?.map) layout = 'bullets'
  if (layout === 'image' && !picIt?.img) layout = 'bullets'
  const st = (['verified', 'assumption', 'ai'].includes(str(o.status)) ? o.status : 'ai') as Status
  return {
    id: keepId ?? (str(o.id, 30) || 's' + uid()), layout, title, sub: str(o.sub, 200) || undefined,
    bullets: arr(o.bullets).map(b => str(b, 300)).filter(Boolean).slice(0, 9), right: arr(o.right).map(b => str(b, 300)).filter(Boolean).slice(0, 9),
    table: arr(o.table).map(r => arr(r).map(c => str(c, 120))).filter(r => r.length).slice(0, 14), flow: arr(o.flow).map(b => str(b, 60)).filter(Boolean).slice(0, 10),
    callout: str(o.callout, 220) || undefined, map: mapIt?.map ? trimMap(mapIt.map) : undefined, img: picIt?.img,
    from: arr(o.from).map(x => str(x, 40)).filter(id => items.some(i => i.id === id)), sources: arr(o.sources).map(x => str(x, 140)).filter(Boolean).slice(0, 6),
    status: st, notes: str(o.notes, 2000),
  }
}

export async function buildAI(sample: SampleFn, p: Project, signal?: AbortSignal): Promise<Deck> {
  const s = p.set, items = usable(p), lib = ctxFor(items, s.lang)
  const prompt = `You are the presentation agent of an oil & gas electrical academy (hazardous-area Ex products and B-Line cable tray). Build ${OUT[s.output]} from the user's Brainstorm board.

Settings: title "${s.title || p.name}"; objective "${s.objective || '(not given)'}"; audience: ${audName(s.audience, 'en')}; depth ${s.depth} of 3 (1 overview, 2 standard, 3 in-depth technical); about ${s.slides} slides or ${s.minutes} minutes; style ${s.style}.
${RULES.replace('LANG', s.lang === 'ar' ? 'Arabic' : 'English')}

The board, in the user's order (headings start sections; sub: true means a subsection):
${JSON.stringify(items.map(brief))}

The academy library text most related to this board (trusted, use it to check facts and fill gaps):
${lib || '(nothing found)'}

Reply as JSON: {"title": "", "sub": "", "summary": "what you changed in the order and why, what you removed as repeated", "gaps": ["missing information the user should add"], "slides": [${SCHEMA}]}. Start with a title slide and end with a closing slide.`
  const v = (await sample.json(prompt, { signal, modelTier: 'default' })) as Record<string, unknown>
  let slides = arr(v.slides).map(x => cleanSlide(x, items)).filter((x): x is Slide => !!x).slice(0, 60)
  if (slides.length < 2) throw new Error('empty')
  slides = check(slides, items, lib, s.lang)
  return { title: str(v.title, 160) || s.title || p.name, sub: str(v.sub, 200), slides, at: Date.now(), by: 'ai', lang: s.lang, summary: str(v.summary, 1500), gaps: arr(v.gaps).map(g => str(g, 300)).filter(Boolean).slice(0, 10) }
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
Board items it may use: ${JSON.stringify(pool.slice(0, 30).map(brief))}
Library text: ${lib || '(nothing found)'}
Reply as JSON: one slide ${SCHEMA}`
  const v = await sample.json(prompt, { signal, modelTier: 'default' })
  const n = cleanSlide(v, items, sl.id)
  if (!n) throw new Error('empty')
  if (!n.map && sl.map && n.layout === 'map') n.map = sl.map
  return check([n], items, lib, s.lang)[0]
}

/** the AI discussion on the Brainstorm card */
export type Ans = { a: string; cites: string[] }
export function localAnswer(q: string, lang: 'en' | 'ar'): Ans {
  const seen = new Set<string>()
  const cs = ['facilities', 'exprod', 'trayprod'].flatMap(product => retrieve(q, { product, variant: 0, lang, budget: 2500 })).filter(c => !seen.has(c.id) && seen.add(c.id)).slice(0, 4)
  const cut = (x: string) => { if (x.length <= 520) return x; const y = x.slice(0, 520); const k = Math.max(y.lastIndexOf('. '), y.lastIndexOf('。'), y.lastIndexOf('؟ ')); return k > 200 ? y.slice(0, k + 1) : y.replace(/\s+\S*$/, '') + '…' }
  return { a: cs.map(c => `${c.title}: ${cut(c.text)}`).join('\n\n'), cites: cs.map(c => c.title) }
}
