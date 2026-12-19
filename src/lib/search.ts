// Portal search: one box that finds a part number or a topic anywhere in the academy and links to the
// page that teaches it. The index is built in the browser from the academy's own data: the B-Line
// register (catalogue numbers per family), the Ex product library (order codes per family), the
// in-depth chapters, the facilities and the standard Ex products. Every link points to a real page;
// the AI step only explains and ranks these links, it never makes one up.
import { DEEP } from '../content/deep'
import { FACILITIES, ITEMS } from '../content/facilities'
import { FAMS, SYSTEMS, loadBline, lookup } from './blineLookup'
import { loadLib } from './eaton'
import type { SampleFn } from './teacher'
import { retrieve } from '../content/knowledge'
import type { It } from '../content/facilities'
const OTHER_IDS: It[] = ['light', 'flood', 'emlt', 'sock', 'jb', 'ijb', 'gland', 'mac', 'pa'] // the standard Ex products page

type L = 'en' | 'ar'
export type Kind = 'tray' | 'ex' | 'chapter' | 'facility' | 'product'
export type Entry = { id: string; kind: Kind; t: [string, string]; s: [string, string]; href: string; codes: string[]; words: string }
export type Result = { e: Entry; score: number; code?: string; why?: string }

const norm = (s: string) => s.toUpperCase().replace(/[\s\-_./·]+/g, '')
const low = (s: string) => s.toLowerCase()
const TRACK_HREF: Record<string, string> = { og: '#og/learn', ex: '#ex/learn', tray: '#tray/learn' }

let built: Promise<Entry[]> | null = null
export function index(): Promise<Entry[]> {
  built ??= (async () => {
    const out: Entry[] = []
    // in-depth chapters (the facility chapters live in the facility pages)
    for (const c of DEEP) {
      if (!TRACK_HREF[c.track] || c.id.startsWith('fac')) continue
      out.push({ id: 'ch:' + c.id, kind: 'chapter', t: c.t, s: c.lead, href: `${TRACK_HREF[c.track]}?ch=${encodeURIComponent(c.id)}`, codes: [], words: low([c.t[0], c.t[1], c.lead[0], ...c.p.map(p => p[0])].join(' ')) })
    }
    for (const f of FACILITIES) out.push({ id: 'fac:' + f.id, kind: 'facility', t: f.n, s: [f.d[0]?.[0] ?? '', f.d[0]?.[1] ?? ''], href: `#og/learn?f=${encodeURIComponent(f.id)}`, codes: [], words: low([f.n[0], f.n[1], ...f.d.map(x => x[0]), ...f.skids.map(k => (k as { n?: [string, string] }).n?.[0] ?? '')].join(' ')) })
    for (const k of OTHER_IDS) { const it = ITEMS[k]; if (it) out.push({ id: 'it:' + k, kind: 'product', t: it.n, s: it.d, href: `#ex/learn?i=${k}`, codes: [], words: low([it.n[0], it.n[1], it.d[0], it.ex ?? ''].join(' ')) }) }
    // B-Line: one entry per catalogue family, with every catalogue number in it
    await loadBline()
    for (const f of FAMS) out.push({ id: 'bl:' + f.x, kind: 'tray', t: [f.n, f.n], s: [`B-Line ${SYSTEMS[f.s] ?? f.s} · catalogue page ${f.p}`, `B-Line ${SYSTEMS[f.s] ?? f.s} · صفحة الكتالوج ${f.p}`], href: `#tray/learn?f=${encodeURIComponent(f.x)}`, codes: f.v.map(v => v[0]).filter(c => !/[()]/.test(c)), words: low([f.n, f.k, SYSTEMS[f.s] ?? '', ...f.f].join(' ')) })
    // Ex product library: one entry per family, with the order codes found in its catalogue pages
    const lib = await loadLib().catch(() => null)
    if (lib) {
      const codes: Record<string, Set<string>> = {}, titles: Record<string, Set<string>> = {}
      for (const i of lib.imgs) { (codes[i.fam] ??= new Set()); i.codes.forEach(c => codes[i.fam].add(c)); if (i.title) (titles[i.fam] ??= new Set()).add(i.title) }
      for (const p of lib.pages) { if (!p.fam) continue; (codes[p.fam] ??= new Set()); p.codes.forEach(c => codes[p.fam].add(c)); if (p.title) (titles[p.fam] ??= new Set()).add(p.title) }
      for (const f of lib.fams) out.push({ id: 'ex:' + f.id, kind: 'ex', t: [f.name, f.name], s: [`Eaton Ex product library · ${f.std}`, `مكتبة منتجات Ex · ${f.std}`], href: `#ex/learn?lib=${encodeURIComponent(f.id)}`, codes: [...(codes[f.id] ?? [])], words: low([f.name, f.type, ...(titles[f.id] ?? [])].join(' ')) })
    }
    return out
  })()
  return built
}

/** finds part numbers (exact, start, inside) and topics (all words, some words) */
export function search(all: Entry[], q: string, max = 30): Result[] {
  const qn = norm(q), words = low(q).split(/[^\p{L}\p{N}]+/u).filter(w => w.length > 1)
  if (!qn) return []
  const out: Result[] = []
  // a full B-Line number that matches a family's numbering pattern
  const hit = qn.length >= 4 ? lookup(q.trim().toUpperCase()) : null
  for (const e of all) {
    let score = 0, code: string | undefined
    if (qn.length >= 3) for (const c of e.codes) {
      const cn = norm(c)
      const s = cn === qn ? 100 : cn.startsWith(qn) ? 80 - Math.min(20, cn.length - qn.length) : qn.length >= 4 && cn.includes(qn) ? 55 : qn.length >= 6 && qn.startsWith(cn) ? 50 : 0
      if (s > score) { score = s; code = c }
    }
    if (hit && e.id === 'bl:' + hit.fam.x && score < 95) { score = 95; code = q.trim().toUpperCase() }
    if (words.length) {
      const tt = low(e.t[0] + ' ' + e.t[1]), n = words.filter(w => tt.includes(w)).length, m = words.filter(w => e.words.includes(w)).length
      const s = n === words.length ? 45 + 5 * Math.min(3, n) : m === words.length ? 35 : m ? 12 * m / words.length + 4 * n : 0
      if (s > score) { score = s; code = undefined }
    }
    if (score > 0) out.push({ e, score, code })
  }
  const rank: Record<Kind, number> = { tray: 0, ex: 0, product: 1, chapter: 1, facility: 2 }
  out.sort((a, b) => b.score - a.score || rank[a.e.kind] - rank[b.e.kind])
  // an exact part number found: keep the close matches only
  return (out[0]?.score >= 95 ? out.filter(r => r.score >= 50) : out).slice(0, max)
}

/** Claude explains the search and ranks the real links found (it may also try other words) */
export async function aiSearch(sample: SampleFn, all: Entry[], q: string, lang: L, signal?: AbortSignal): Promise<{ answer: string; results: Result[] }> {
  const first = search(all, q, 25)
  const lib = ['facilities', 'exprod', 'trayprod'].flatMap(product => retrieve(q, { product, variant: 0, lang, budget: 2500 })).filter(c => c.lang === lang).slice(0, 6)
  const ask = (cands: Result[], extra: string) => `You are the search assistant of an oil & gas electrical academy portal (hazardous-area Ex products by Eaton, B-Line cable tray, oil & gas facilities).
The user searched for: "${q}"
${extra}
Pages of the portal that may be relevant (id | kind | title | matched code | description):
${cands.map(r => `${r.e.id} | ${r.e.kind} | ${r.e.t[0]} | ${r.code ?? ''} | ${r.e.s[0].slice(0, 160)}`).join('\n') || '(none found by the text search)'}
Academy text that may help: ${lib.map(c => `${c.title}: ${c.text.slice(0, 500)}`).join('\n') || '(none)'}
Reply as JSON in ${lang === 'ar' ? 'Arabic' : 'English'}: {"answer": "2 to 4 sentences: what the user is looking for (e.g. what this part number is, decoded only from the pages and text above) and where to learn about it; say plainly if nothing matches", "picks": ["ids from the list, best first, only relevant ones"], "try": ["up to 4 other search words or part-number forms that could find it in this portal (e.g. a family prefix, the product name)"]}
Never invent part numbers, specifications or pages.`
  const v = (await sample.json(ask(first, ''), { signal, modelTier: 'complex' })) as { answer?: string; picks?: unknown[]; try?: unknown[] }
  const more = (Array.isArray(v.try) ? v.try : []).filter((x): x is string => typeof x === 'string').slice(0, 4).flatMap(t => search(all, t, 8))
  const byId = new Map([...first, ...more].map(r => [r.e.id, r]))
  const picks = (Array.isArray(v.picks) ? v.picks : []).filter((x): x is string => typeof x === 'string' && byId.has(x)).map(id => ({ ...byId.get(id)!, why: 'ai' }))
  const seen = new Set(picks.map(r => r.e.id))
  const rest = [...first, ...more].filter(r => !seen.has(r.e.id) && seen.add(r.e.id)).slice(0, 15)
  return { answer: typeof v.answer === 'string' ? v.answer.slice(0, 1200) : '', results: [...picks, ...rest] }
}
