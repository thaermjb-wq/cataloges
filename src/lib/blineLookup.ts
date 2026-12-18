// Finds a catalog number in the B-Line component register (extracted from the catalog, one row per catalog number)
// and gives the product name as printed, the catalog page and our own part number for it.
// The register is manufacturer data, so it lives in the private folder (public/eaton/bline.json, never committed)
// and is loaded once at start-up; without it the lists are empty and lookups find nothing.

export type RFam = { x: string; n: string; k: string; s: string; p: string; f: string[]; v: [string, string, string][] }
export let FAMS: RFam[] = []
export let SYSTEMS: Record<string, string> = {}
let loadP: Promise<void> | null = null
export function loadBline(): Promise<void> {
  loadP ??= fetch('eaton/bline.json').then(r => (r.ok ? r.json() : null)).then((j: { fams: RFam[]; systems: Record<string, string> } | null) => {
    if (j) { FAMS = j.fams; SYSTEMS = { ...j.systems, ...(j.systems.FG ? { FG: 'GRP (glass-reinforced plastic)' } : {}) }; rows = null; cache.clear() }
  }).catch(() => undefined)
  return loadP
}
export type Hit = { fam: RFam; v: [string, string, string] | null; ours: string }

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
function toRe(pat: string) {
  const p = pat.replace(/\s+/g, '')
  let r = '', i = 0
  const tok: [string, string][] = [['(Prefix)', '\\d(?:A|G|P|SS4|SS6|PSB)'], ['(Pre)', '\\d(?:A|G|P|SS4|SS6|PSB)'], ['(**)', '\\d{2}'], ['(*)', '[A-Z0-9]+'], ['(‡)', '\\d{2,3}'], ['(†)', '[A-Z0-9/]*']]
  while (i < p.length) {
    const t = tok.find(([k]) => p.startsWith(k, i))
    if (t) { r += t[1]; i += t[0].length } else { r += esc(p[i]); i++ }
  }
  return new RegExp(`^${r}$`)
}
type Row = { re: RegExp; exact: boolean; fam: RFam; v: [string, string, string] }
let rows: Row[] | null = null
const PREF: Record<string, number> = { ST: 0, FT: 1, SS: 2, AL: 3, AP: 4 }
function all() {
  if (rows) return rows
  rows = []
  for (const fam of FAMS) for (const v of fam.v) { try { rows.push({ re: toRe(v[0]), exact: !/[(][^)]*[)]/.test(v[0]), fam, v }) } catch { /* not a pattern */ } }
  rows.sort((a, b) => Number(b.exact) - Number(a.exact) || (PREF[a.fam.s] ?? 9) - (PREF[b.fam.s] ?? 9))
  return rows
}
const cache = new Map<string, Hit | null>()
// Configured products (straight sections) are found by their numbering page; hardware by its family name.
const CONFIG: [RegExp, (m: RegExpExecArray) => (f: RFam) => boolean][] = [
  [/^(\d)(\d)\d[PG]\d{2}-\d{2}-\d{3}$/, m => f => f.s === 'ST' && f.n.startsWith('Straight Section Part Numbering') && f.n.includes(`${m[2]}" side rail`)],
  [/^RNCB|^SFHN/, () => f => f.p === 'J-13' && f.n.startsWith('Standard Tray Hardware')],
  [/^HHC Screw|^N525|^B202|^HN 1\/2/, () => f => f.p === 'J-18' && f.n.startsWith('Trapeze Hardware Kit')],
  [/^8[01][23](G18|P|G)-/, () => f => f.s === 'ST' && f.n.startsWith('Steel Cover Part Numbering')],
  [/^ATR/, () => f => f.n.startsWith('Thread Rod (ATR)')],
]
export function lookup(pn: string): Hit | null {
  if (cache.has(pn)) return cache.get(pn)!
  const clean = pn.replace(/\s*\(confirm\)$/, '').replace(/\s+/g, '')
  let hit: Hit | null = null
  const r = all().find(x => x.re.test(clean))
  if (r) hit = { fam: r.fam, v: r.v, ours: r.v[1] }
  if (!hit) for (const [re, f] of CONFIG) {
    const m = re.exec(pn)
    if (!m) continue
    const fam = FAMS.filter(f(m)).sort((a, b) => (PREF[a.s] ?? 9) - (PREF[b.s] ?? 9))[0]
    if (fam) { hit = { fam, v: null, ours: `${fam.x}·${pn.replace(/\s+/g, '').replace(/"/g, '')}` }; break }
  }
  cache.set(pn, hit)
  return hit
}
export const KIND_CODE: Record<string, [string, string]> = {
  STR: ['Straight section', 'مقطع مستقيم'], FIT: ['Fitting', 'قطعة خاصة'], SPL: ['Splice plate / connector', 'لوح وصل / موصل'], COV: ['Cover / cover accessory', 'غطاء / ملحقاته'],
  BAR: ['Barrier', 'حاجز'], DRP: ['Drop-out', 'مخرج كابلات'], GND: ['Earthing / bonding', 'تأريض / ربط'], HDG: ['Hold-down clamp / guide', 'مشبك تثبيت / دليل'],
  SUP: ['Support / hanger / bracket', 'دعامة / علاقة / كتيفة'], CBL: ['Cable management', 'إدارة الكابلات'], HWR: ['Hardware', 'عتاد'], ACC: ['Other accessory', 'ملحق آخر'],
}
