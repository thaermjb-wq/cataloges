// The AI teacher: prompts, answer parsing and the standard lecture for each model.
import { PRODUCTS, type Part } from '../content/products3d'
import { REFS as RefsEn } from '../content/references'
import { REFS as RefsAr } from '../content/references.ar'
import { retrieve, sceneCatalog, type Chunk } from '../content/knowledge'

export type View = { product?: string; variant?: number; focus?: string[]; explode?: number; cut?: number; play?: 'assemble' | 'disassemble'; notes?: Record<string, string> }
// A view on the 2D illustration stage: which drawing, which parts to point at, and their callouts.
export type SView = { scene?: string; zoom?: number }
export type AnyView = View & SView
export type Seg = { text: string; view?: AnyView }
export type Tier = 'resources' | 'web' | 'training'
export type Turn = { q: string; a: string }

/* ---------- capability access (the claude.ai artifact runtime) ---------- */
type Use = (name: string) => Promise<unknown>
const runtime = () => (globalThis as unknown as { claude?: { use?: Use } }).claude
// Inside Claude the runtime may appear a moment after the page starts: wait for it (up to 20 s) instead of
// deciding too early that the page runs outside Claude
let waitRt: Promise<void> | null = null
const inFrame = () => { try { return window.self !== window.top } catch { return true } }
function runtimeReady(): Promise<void> {
  if (runtime()?.use || !inFrame()) return Promise.resolve()
  return (waitRt ??= new Promise<void>(ok => { const t0 = Date.now(); const i = setInterval(() => { if (runtime()?.use || Date.now() - t0 > 20000) { clearInterval(i); waitRt = null; ok() } }, 100) }))
}
export async function getCapability<T>(name: string): Promise<T | null> {
  await runtimeReady()
  const c = runtime()
  if (!c?.use) return null
  try { return (await c.use(name)) as T | null } catch { return null }
}
export type SampleFn = ((input: string | { role: 'user' | 'assistant'; content: string }[], o?: Record<string, unknown>) => Promise<{ text: string; truncated: boolean; sources?: { url: string; title?: string }[] }>) & {
  json: (input: string | { role: 'user' | 'assistant'; content: string }[], o?: Record<string, unknown>) => Promise<unknown>
  limits: () => Promise<{ webSearch?: boolean; tools?: unknown; images?: { maxCount: number } }>
}
export type Tts = {
  speak: (t: string, o?: Record<string, unknown>) => Promise<void>; stop: () => void
  onState: (f: (s: { state: string; reason?: string }) => void) => unknown
}
export type Dictation = {
  start: () => Promise<void>; stop: () => Promise<void>
  onPartial: (f: (x: { text: string }) => void) => unknown; onFinal: (f: (x: { text: string }) => void) => unknown
  onState: (f: (s: { state: string; reason?: string }) => void) => unknown
}

/* ---------- parsing the answer ---------- */
const clamp01 = (x: unknown) => (typeof x === 'number' && isFinite(x) ? Math.min(1, Math.max(0, x)) : undefined)

export function cleanView(v: unknown): View | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>, r: View = {}
  if (typeof o.product === 'string' && PRODUCTS.some(p => p.key === o.product)) r.product = o.product
  if (typeof o.variant === 'number' && Number.isInteger(o.variant) && o.variant >= 0) r.variant = o.variant
  if (Array.isArray(o.focus)) r.focus = o.focus.filter((x): x is string => typeof x === 'string').slice(0, 30)
  const e = clamp01(o.explode), c = clamp01(o.cut)
  if (e !== undefined) r.explode = e
  if (c !== undefined) r.cut = c
  if (o.play === 'assemble' || o.play === 'disassemble') r.play = o.play
  if (o.notes && typeof o.notes === 'object') r.notes = Object.fromEntries(Object.entries(o.notes as Record<string, unknown>).filter(([, v]) => typeof v === 'string').slice(0, 20).map(([k, v]) => [k, (v as string).slice(0, 80)]))
  return r
}

// Splits "@@TIER …", "@@VIEW {…}" and paragraphs out of a (possibly partial) answer.
export function parseAnswer(text: string, done: boolean, clean: (v: unknown) => AnyView | undefined = cleanView): { tiers: Tier[]; segs: Seg[]; needWeb: boolean; next: string[] } {
  const tiers: Tier[] = [], next: string[] = []
  const segs: Seg[] = []
  let view: AnyView | undefined, buf: string[] = []
  const push = () => { const t = buf.join('\n').trim(); if (t || view) segs.push({ text: t, view }); buf = []; view = undefined }
  const lines = text.split('\n')
  if (!done) lines.pop() // the last line may be incomplete
  for (const raw of lines) {
    const line = raw.trim()
    if (line.startsWith('@@NEED_WEB')) return { tiers, segs, needWeb: true, next }
    const tm = /^@@TIER\s+(.*)$/.exec(line)
    if (tm) { for (const w of tm[1].toLowerCase().split(/[^a-z]+/)) if ((w === 'resources' || w === 'web' || w === 'training') && !tiers.includes(w)) tiers.push(w); continue }
    const vm = /^@@VIEW\s*(\{.*\})\s*$/.exec(line)
    if (vm) { push(); try { view = clean(JSON.parse(vm[1])) } catch { view = undefined } continue }
    const nm = /^@@NEXT\s+(.*)$/.exec(line)
    if (nm) { next.push(...nm[1].split('|').map(x => x.trim()).filter(Boolean).slice(0, 4)); continue }
    if (line.startsWith('@@')) continue
    buf.push(raw)
  }
  push()
  return { tiers, segs: segs.filter(s => s.text), needWeb: false, next }
}

// Source markers the teacher puts after sentences: [R] resources, [W] web, [G] general knowledge.
export const MARK = /\[(R|W|G)\]/g
export const plain = (s: string) => s.replace(MARK, '').replace(/\*\*|__|`/g, '').replace(/[ \t]+([.,;:])/g, '$1')

/* ---------- prompts ---------- */
export type Ctx = { product: string; variant: number; lang: 'en' | 'ar'; partsOnScreen: Part[]; productName: string; variantName?: string; selected?: string; history: Turn[]; extra?: string }

const isArabic = (s: string) => /[؀-ۿ]/.test(s)

export function sourceBlock(step: 'local' | 'web', allowWebNext: boolean) {
  return `SOURCE ORDER (strict):
1. The course resources below (S1, S2, …). They come from the manufacturers' catalogs the course is built on (Eaton Crouse-Hinds and B-Line, Legrand Swifts, ABB Thomas & Betts, Metsec) and the course notes. Use them first and prefer their numbers. Some come from what the academy has learned: "Expert correction" items are trusted corrections from the team and override anything else, including your earlier answers; "Added resource" items are documents the team added (treat them like the catalogs); "Learned answer to an earlier question" items are earlier answers, reuse them for consistency but trust the catalogs and corrections over them.
2. ${step === 'web' ? 'Web search: search for what the resources do not cover. Prefer manufacturer, IEC/IECEx, NEMA and standards-body pages.' : 'Web search (not available in this step).'}
3. Your general engineering knowledge, only for what 1${step === 'web' ? ' and 2' : ''} do not cover.
If tools are offered (quote_cable_tray, check_ex_product), call them whenever the learner asks what to quote, order or select, and quote ONLY the part numbers they return (mark those [R]); explain why each part was chosen and label the parts with "notes".
Put a marker after each sentence or claim: [R] when it comes from the resources, ${step === 'web' ? '[W] from the web, ' : ''}[G] from general knowledge. Never invent catalog numbers, ratings or certificate numbers. If something must be checked against the current datasheet or certificate, say so.
${step === 'local' && allowWebNext ? `
If the resources do not contain the facts needed to answer properly (for example a product, rating, price, standard edition or news item that is not in them), reply with exactly @@NEED_WEB and nothing else: the app will then run a web search.` : ''}`
}

function rules(ctx: Ctx, q: string, step: 'local' | 'web', allowWebNext: boolean, chunks: Chunk[]) {
  const ar = ctx.lang === 'ar' || isArabic(q)
  const src = chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')
  return `You are the lecturer in an interactive 3D lesson on hazardous-area (Ex) electrical products for the oil and gas industry: control stations and LCS, Ex d stations, Ex de distribution boards, LV switchgear / MCC, and cable tray, ladder, trunking and supports. The learner sees a 3D model that you control, like a teacher pointing at a model while answering a question after the lecture.

${sourceBlock(step, allowWebNext)}
THE 3D VIEW ON SCREEN NOW: product "${ctx.product}" (${ctx.productName}${ctx.variantName ? ', configuration "' + ctx.variantName + '"' : ''}), variant ${ctx.variant}.${ctx.selected ? ` The learner has selected part "${ctx.selected}".` : ''}
Parts on screen (node=name): ${ctx.partsOnScreen.map(p => `${p.node}=${p.name}`).join('; ')}
Other products and configurations you can switch to:
${sceneCatalog(ctx.lang)}

${ctx.extra ? `CONTEXT THE LEARNER BROUGHT (an item from an RFQ they uploaded, a quotation, or a resource the team added; relate your explanation to it: which parts on the model matter, what to offer, what to check):
${ctx.extra}

` : ''}OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 1 to 5 short paragraphs (2 to 4 sentences each), like spoken explanation. Before EACH paragraph write one line that sets the 3D view for it:
@@VIEW {"focus":["node",…],"explode":0.6,"cut":0}
View keys, all optional: "focus" = node ids to highlight (others fade; [] shows the whole product), "notes" = {"node id": "short callout, e.g. a part number or rating"} shown on the highlighted parts, "explode" 0 (assembled) to 1 (fully apart), "cut" 0 (none) to 1 (cutaway slices the enclosure to show inside), "product" and "variant" to switch model (then focus uses that model's node ids), "play" = "assemble" or "disassemble" to run the step-by-step animation.
Use only node ids listed above. Use "notes" to label parts with their catalog numbers or key values while you talk about them.
After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions the learner could ask next, separated by " | " (in the answer language). Point at the parts you talk about; open or cut the model when you explain what is inside. Keep the same product unless the question is about another one.
Write in ${ar ? 'Arabic (Modern Standard). Keep catalog numbers, standards and Ex markings in Latin script' : 'English, plain and short'}.

COURSE RESOURCES:
${src}`
}

export function buildInput(ctx: Ctx, q: string, step: 'local' | 'web', allowWebNext: boolean) {
  const chunks = retrieve(q + ' ' + ctx.history.slice(-1).map(h => h.q).join(' '), { product: ctx.product, variant: ctx.variant, lang: ctx.lang })
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules(ctx, q, step, allowWebNext, chunks) }]
  for (const h of ctx.history.slice(-4)) { turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a }) }
  turns.push({ role: 'user', content: q })
  return { turns, chunks }
}

/* ---------- the standard lecture for the model on screen ---------- */
export type LecText = { lecIntro: string; lecReal: string; lecStep: (k: number, n: number) => string; lecInside: string; lecEnd: (n: number) => string }

export function buildLecture(key: string, variant: number, name: string, sum: string, parts: Part[], lang: 'en' | 'ar', L: LecText): Seg[] {
  const segs: Seg[] = [{ text: `${L.lecIntro} ${name}. ${sum}`, view: { product: key, variant, focus: [], explode: 0, cut: 0 } }]
  const ref = (lang === 'ar' ? RefsAr : RefsEn)[key]?.[0]
  if (ref) segs.push({ text: `${L.lecReal} ${ref.line}: ${ref.facts.join('. ')}.`.replace(/\.\./g, '.'), view: { focus: [], explode: 0.3, cut: 0 } })
  const n = Math.max(...parts.map(p => p.step)) + 1
  for (let k = 0; k < n; k++) {
    const ps = parts.filter(p => p.step === k)
    if (!ps.length) continue
    // operators often repeat one description: say each distinct one once
    const seen = new Set<string>()
    const body = ps.map(p => { const d = seen.has(p.desc) ? '' : p.desc; seen.add(p.desc); return `${p.name}${p.pn && !p.name.includes(p.pn) ? ` (${p.pn})` : ''}${d ? ': ' + d : '.'}` }).join(' ')
    segs.push({ text: `${L.lecStep(k + 1, n)} ${body}`.slice(0, 1900), view: { focus: ps.map(p => p.node), explode: 0.65, cut: 0 } })
  }
  const shells = parts.filter(p => p.shell)
  if (shells.length) segs.push({ text: L.lecInside, view: { focus: parts.filter(p => !p.shell).map(p => p.node), explode: 0.15, cut: 0.85 } })
  segs.push({ text: L.lecEnd(n), view: { focus: [], cut: 0, play: 'assemble' } })
  return segs
}
