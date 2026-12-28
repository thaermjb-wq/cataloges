// Checks part numbers against the academy's own catalogue data: the B-Line register (numbering patterns and
// listed catalogue numbers), the Ex product library's order codes and the catalogue numbers of the 3D models.
// A number found exactly is "ok"; one that only matches a family's code is "family" (the full number must be
// confirmed); anything else is "unknown" and is never shown as a valid part number.
import { index, type Entry } from './search'
import { lookup, loadBline } from './blineLookup'
import { PRODUCTS } from '../content/products3d'

export type PnCheck = { pn: string; st: 'ok' | 'family' | 'unknown'; where?: string; href?: string }
const norm = (s: string) => s.toUpperCase().replace(/[\s\-_./·]+/g, '')
// words that look like part numbers but are standards, ratings, threads or markings
const NOT = /^(IEC|EN|ISO|IEEE|API|NFPA|NEC|UL|CSA|BS|ATEX|IECEX|ASTM|DIN|NEMA|ANSI|AS|NZS|GB|IP|IK|EX|EXD|EXE|EXI|EXP|EXT|EXN|ZONE|CLASS|DIV|T[1-6]|II[ABC]?|III[ABC]?|M\d|PG\d|NPT|AISI|SS|GRP|FRP|HDG|IS|SIL|IECEX\w*)$/i

/** words in a text that could be part numbers */
export function findPns(text: string): string[] {
  const out = new Set<string>()
  for (const m of text.matchAll(/\b[A-Z0-9][A-Z0-9]*(?:[-/][A-Z0-9]+)+\b|\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{6,}\b/g)) {
    const w = m[0]
    const head = w.split(/[-/]/)[0]
    if (w.length < 5 || NOT.test(head) || NOT.test(w)) continue
    if (/^\d+(?:[-/]\d+)*$/.test(w)) continue // plain numbers, dates, ranges
    if (/^\d{4,5}-\d/.test(w) && /^(60079|61241|62305|60529|61537|61386|80079)/.test(w)) continue
    if (!/\d/.test(w) || !/[A-Z]/.test(w)) continue
    out.add(w)
  }
  return [...out].slice(0, 40)
}

let codes: Promise<{ exact: Map<string, Entry>; all: [string, Entry][]; models: Map<string, string> }> | null = null
function load() {
  codes ??= (async () => {
    await loadBline()
    const es = await index()
    const exact = new Map<string, Entry>(), all: [string, Entry][] = []
    for (const e of es) for (const c of e.codes) { const n = norm(c); if (n.length >= 4) { exact.set(n, e); all.push([n, e]) } }
    // the lifecycle register (old and new generations with their catalogue order numbers; private file)
    try {
      const reg = await fetch('eaton/lifecycle.json').then(r => (r.ok ? r.json() : {})) as Record<string, { name: string; gens: { n: string[]; rsrc: string; rows: { t: string; pn: string }[] }[]; kits: { src: string; rows: { t: string; k4: string; k57: string }[] }; acc: { src: string; rows: { t: string; pn: string }[] } }>
      for (const [k, f] of Object.entries(reg)) {
        const href = `#ex/learn?p=${encodeURIComponent(k)}`
        const add = (pn: string, t: string) => { const n = norm(pn); if (n.length >= 6 && !exact.has(n)) exact.set(n, { id: 'lc:' + n, kind: 'product', t: [t, t], s: ['', ''], href, codes: [pn], words: '' }) }
        for (const g of f.gens) for (const r of g.rows) add(r.pn, `${f.name} · ${r.t} (${g.rsrc})`)
        for (const r of f.kits.rows) { add(r.k4, `${r.t}, 4000 K (${f.kits.src})`); add(r.k57, `${r.t}, 5700 K (${f.kits.src})`) }
        for (const r of f.acc.rows) add(r.pn, `${r.t} (${f.acc.src})`)
      }
    } catch { /* the register is private: absent in a public build */ }
    // the private product lists (models each catalogue page lists) and the families' built-in component codes
    for (const k of ['plug', 'light', 'jb', 'db', 'comp', 'lcs']) {
      try {
        const L = await fetch(`eaton/${k}.json`).then(r => (r.ok ? r.json() : null)) as { sections: { items: { id: string; name: string; models: string[] }[] }[] } | null
        for (const sec of L?.sections ?? []) for (const it of sec.items) for (const m of it.models) {
          const pn = m.split(':')[0].trim(), n = norm(pn)
          if (n.length >= 6 && /\d/.test(n) && /[A-Z]/.test(n) && !exact.has(n)) exact.set(n, { id: 'pl:' + n, kind: 'product', t: [`${it.name} (${pn})`, `${it.name} (${pn})`], s: ['', ''], href: `#ex/learn?p=${encodeURIComponent(k + ':' + it.id)}`, codes: [pn], words: '' })
        }
      } catch { /* private list absent */ }
    }
    try {
      const F = await fetch('eaton/fams.json').then(r => (r.ok ? r.json() : null)) as { fams: Record<string, { comps?: [string, string][] }> } | null
      for (const f of Object.values(F?.fams ?? {})) for (const [c, t] of f.comps ?? []) { const n = norm(c); if (n.length >= 6 && /\d/.test(n) && /[A-Z]/.test(n)) if (!exact.get(n)?.id.startsWith('fc:')) exact.set(n, { ...(exact.get(n) ?? { id: 'fc:' + n, kind: 'product', s: ['', ''], href: '#ex/learn', codes: [c], words: '' }), t: [`${c}: ${t}`, `${c}: ${t}`], id: 'fc:' + n }) }
    } catch { /* private families absent */ }
    const models = new Map<string, string>()
    for (const p of PRODUCTS) {
      const n = p.variants?.length ?? 1
      for (let v = 0; v < n; v++) for (const part of p.build({ variant: v, material: 'grp' })) if (part.pn) models.set(norm(part.pn), p.name)
    }
    return { exact, all, models }
  })()
  return codes
}

export async function checkPns(pns: string[]): Promise<PnCheck[]> {
  const d = await load().catch(() => null)
  return pns.map(pn => {
    const n = norm(pn)
    const bl = lookup(pn.trim().toUpperCase())
    if (bl && bl.v) return { pn, st: 'ok', where: `B-Line · ${bl.fam.n} · p. ${bl.fam.p}`, href: `#tray/learn?f=${encodeURIComponent(bl.fam.x)}` }
    if (bl) return { pn, st: 'ok', where: `B-Line numbering · ${bl.fam.n} · p. ${bl.fam.p}`, href: `#tray/learn?f=${encodeURIComponent(bl.fam.x)}` }
    if (!d) return { pn, st: 'unknown' }
    const e = d.exact.get(n)
    if (e) return { pn, st: 'ok', where: e.t[0], href: e.href }
    const m = d.models.get(n)
    if (m) return { pn, st: 'ok', where: `3D model: ${m}`, href: '#ex/learn' }
    const fam = n.length >= 5 ? d.all.find(([c]) => (c.length >= 5 && n.startsWith(c)) || (n.length >= 6 && c.startsWith(n))) : undefined
    if (fam) return { pn, st: 'family', where: fam[1].t[0], href: fam[1].href }
    return { pn, st: 'unknown' }
  })
}
