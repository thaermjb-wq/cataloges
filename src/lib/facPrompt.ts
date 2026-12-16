import { retrieve } from '../content/knowledge'
import { FACILITIES, IT_ORDER, ITEMS, type FView, type It } from '../content/facilities'
import { sourceBlock, type AnyView, type Turn } from './teacher'

// The facility teacher drives the 3D site through focus strings: "fac:<id>", "skid:<id>", "item:<id>", "zones".
export const toFocus = (v: FView): string[] => [
  ...(v.fac ? ['fac:' + v.fac] : []), ...(v.skid ? ['skid:' + v.skid] : []), ...(v.items ?? []).map(i => 'item:' + i), ...(v.zones ? ['zones'] : v.zones === false ? ['nozones'] : []),
]
export function fromFocus(f: string[]): FView {
  const v: FView = {}
  for (const x of f) {
    if (x.startsWith('fac:')) v.fac = x.slice(4)
    else if (x.startsWith('skid:')) v.skid = x.slice(5)
    else if (x.startsWith('item:') && (ITEMS as Record<string, unknown>)[x.slice(5)]) (v.items ??= []).push(x.slice(5) as It)
    else if (x === 'zones') v.zones = true
    else if (x === 'nozones') v.zones = false
  }
  return v
}
export function cleanFac(v: unknown): AnyView | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>
  const fv: FView = {}
  const fac = FACILITIES.find(f => f.id === o.fac)
  if (fac) fv.fac = fac.id
  if (fac && typeof o.skid === 'string' && fac.skids.some(s => s.id === o.skid)) fv.skid = o.skid
  if (Array.isArray(o.items)) fv.items = o.items.filter((x): x is It => typeof x === 'string' && x in ITEMS && IT_ORDER.includes(x as It)).slice(0, 8)
  if (typeof o.zones === 'boolean') fv.zones = o.zones
  return { focus: toFocus(fv) }
}

const isArabic = (s: string) => /[؀-ۿ]/.test(s)
export function facTurns(o: { lang: 'en' | 'ar'; q: string; step: 'local' | 'web'; web: boolean; history: Turn[]; extra?: string; view: FView }) {
  const ar = o.lang === 'ar' || isArabic(o.q)
  const chunks = retrieve(o.q + ' ' + o.history.slice(-1).map(h => h.q).join(' ') + ' ' + (o.view.fac ?? '') + ' ' + (o.view.skid ?? ''), { product: 'fac', variant: -1, lang: o.lang, budget: 18000 })
  const cat = FACILITIES.map(f => `- fac "${f.id}" = ${f.n[0]} (${f.seg}). skids: ${f.skids.map(s => `${s.id}=${s.n[0]}`).join('; ')}`).join('\n')
  const items = IT_ORDER.map(k => `${k}=${ITEMS[k].n[0]}`).join('; ')
  const rules = `You are the lecturer of "Oil and gas facilities" in an academy for engineers who sell hazardous-area (Ex) electrical products: local control stations (LCS), Ex control stations, Ex distribution boards, sockets, junction boxes, LV switchgear/MCC and cable tray. The learner already had a long, detailed lecture on every upstream, midstream and downstream facility; your answers CLARIFY, using the course resources first. The learner sees a 3D site that you control.

${sourceBlock(o.step, o.web)}

ON SCREEN NOW: ${o.view.fac ? `facility "${o.view.fac}"${o.view.skid ? `, skid "${o.view.skid}"` : ''}` : 'the whole value chain map'}.

WHAT YOU CAN SHOW (ids):
${cat}
Electrical items you can highlight across the facility: ${items}

OUTPUT FORMAT (plain text; no Markdown headings, tables or bullet symbols):
Line 1: @@TIER followed by the sources you actually used, in order, from: resources, web, training.
Then 2 to 5 short paragraphs. Before EACH paragraph write one line:
@@VIEW {"fac":"gosp","skid":"crudepumps","items":["lcs"],"zones":false}
"fac" = facility id (omit for the chain map), "skid" = a skid id of that facility (omit for the whole facility), "items" = item ids to highlight, "zones" = true to show hazardous zones. Move the view as you talk.
After the last paragraph write one line: @@NEXT followed by 3 short follow-up questions, separated by " | ".
Quantities in the resources are typical teaching figures; say so when you give numbers. Write in ${ar ? 'Arabic (Modern Standard); keep standards, Ex markings and codes in Latin script' : 'plain, short English'}.

COURSE RESOURCES:
${chunks.map((c, i) => `[S${i + 1}] ${c.title}\n${c.text}`).join('\n\n')}`
  const turns: { role: 'user' | 'assistant'; content: string }[] = [{ role: 'user', content: rules + (o.extra ? `\n\nCONTEXT THE LEARNER BROUGHT:\n${o.extra}` : '') }]
  for (const h of o.history.slice(-4)) turns.push({ role: 'user', content: h.q }, { role: 'assistant', content: h.a })
  turns.push({ role: 'user', content: o.q })
  return turns
}
