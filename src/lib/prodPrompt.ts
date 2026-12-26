// The Ex products teacher: answers from the catalogue context of the layer on screen (the system, one
// stage, or one catalogue range) and moves the explorer with focus strings "st:<stage>" and "p:<ref>".
import { retrieve } from '../content/knowledge'
import { sourceBlock, type AnyView, type Turn } from './teacher'

export type PView = { st?: string; p?: string; cg?: string }
export const pToFocus = (v: PView): string[] => [...(v.st ? ['st:' + v.st] : []), ...(v.cg ? ['cg:' + v.cg] : []), ...(v.p ? ['p:' + v.p] : [])]
export function pFromFocus(f: string[]): PView {
  const v: PView = {}
  for (const x of f) { if (x.startsWith('st:')) v.st = x.slice(3); else if (x.startsWith('p:')) v.p = x.slice(2); else if (x.startsWith('cg:')) v.cg = x.slice(3) }
  return v
}
// ids the teacher may use; set by the explorer once the private register has loaded
let known: { st: Set<string>; p: Set<string> } = { st: new Set(), p: new Set() }
export const setKnown = (st: string[], p: string[]) => { known = { st: new Set(st), p: new Set(p) } }
export function cleanProd(v: unknown): AnyView | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>
  const pv: PView = {}
  if (typeof o.stage === 'string' && known.st.has(o.stage)) pv.st = o.stage
  if (typeof o.product === 'string' && known.p.has(o.product)) pv.p = o.product
  return { focus: pToFocus(pv) }
}

const isArabic = (s: string) => /[؀-ۿ]/.test(s)
export function prodTurns(o: { lang: 'en' | 'ar'; q: string; step: 'local' | 'web'; web: boolean; history: Turn[]; extra?: string; view: PView; ctx: string; intro?: string }) {
  const ar = o.lang === 'ar' || isArabic(o.q)
  const chunks = retrieve(o.q + ' ' + o.history.slice(-1).map(h => h.q).join(' '), { product: '', variant: -1, lang: o.lang, budget: 9000 })
  const rules = o.intro ? `${o.intro}

${sourceBlock(o.step, o.web)}

RULES: Every part number, size, material, finish, load and page you state must come from the CATALOGUE CONTEXT below (one manufacturer catalogue); if it is not there, say the catalogue pages do not show it. Never invent part numbers, dimensions, loads or prices. Design rules are a teaching summary that a competent engineer confirms.

OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs. Before EACH paragraph write one line:
@@VIEW {"stage":"<system id or omit>","product":"<family id or omit>"}
Use only the ids listed in the context. After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions, separated by " | ".
Write in ${ar ? 'Arabic (Modern Standard); keep codes and standards in Latin script' : 'plain, short English'}.

CATALOGUE CONTEXT:
${o.ctx}

COURSE RESOURCES:
${chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')}` : `You are the lecturer of "Ex products" in an academy for engineers who sell hazardous-area (Ex) electrical products. The learner explores the products in the order of the electrical system: incoming power, switchrack / MCC, distribution boards, the motor, lighting and power feeders, instrumentation, and the common accessories. The screen shows ${o.view.p ? 'one catalogue range' : o.view.st ? 'one stage of the system' : 'the whole system diagram'}.

${sourceBlock(o.step, o.web)}

RULES: Every marking, zone, gas group, temperature class, model designation, size and page you state must come from the CATALOGUE CONTEXT below; if it is not there, say the catalogue pages provided do not show it. Never invent part numbers, dimensions, certificates or prices. Safety rules are a teaching summary that a competent engineer confirms.

OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs. Before EACH paragraph write one line:
@@VIEW {"stage":"<stage id or omit>","product":"<product ref or omit>"}
Use only the ids listed in the context. After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions, separated by " | ".
Write in ${ar ? 'Arabic (Modern Standard); keep standards, Ex markings and codes in Latin script' : 'plain, short English'}.

CATALOGUE CONTEXT:
${o.ctx}

COURSE RESOURCES:
${chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')}`
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules + (o.extra ? `\n\nCONTEXT THE LEARNER BROUGHT:\n${o.extra}` : '') }]
  for (const h of o.history.slice(-4)) turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a })
  turns.push({ role: 'user', content: o.q })
  return turns
}
