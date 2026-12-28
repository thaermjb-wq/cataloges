import type { DeepChapter } from '../content/deep'
// The chapters about one unit of a facility: its name's words (and abbreviations such as CDU) scored in
// the English title, lead and paragraphs; the facility's order is kept.
const STOPW = new Set(['and', 'with', 'from', 'unit', 'units', 'plant', 'area', 'areas', 'system', 'systems', 'typical', 'main', 'small', 'large', 'other', 'their', 'each', 'for', 'the', 'equipment'])
export function focusChapters(chs: DeepChapter[], name: string, max = 8): DeepChapter[] {
  const abbr = [...name.matchAll(/\b[A-Z]{2,5}\b/g)].map(m => m[0])
  const words = [...new Set(name.toLowerCase().replace(/\([^)]*\)/g, ' ').split(/[^a-z]+/).filter(w => w.length >= 4 && !STOPW.has(w)).map(w => w.replace(/(ers|ing|es|s)$/, '')))]
  const hit = (txt: string) => words.filter(w => txt.toLowerCase().includes(w)).length + abbr.filter(a => new RegExp('\\b' + a + '\\b').test(txt)).length * 2
  const sc = chs.map(c => ({ c, s: hit(c.t[0]) * 4 + hit(c.lead[0]) * 2 + c.p.reduce((n, x) => n + Math.min(2, hit(x[0])), 0) }))
  const need = Math.max(3, words.length + (abbr.length ? 1 : 0))
  const keep = sc.filter(x => x.s >= need).sort((a, b) => b.s - a.s).slice(0, max).map(x => x.c)
  return chs.filter(c => keep.includes(c))
}
