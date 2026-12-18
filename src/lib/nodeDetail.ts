// The full detail behind a mind-map branch, as the lectures teach it. A map node holds only a short
// line; its link points to the lecture it summarises. This walks the whole branch and brings back,
// for every node, its own text and the lecture behind it: the facility lecture, the facility's
// in-depth chapters, the skid lecture and its 20-point analysis, the product description.
// Nothing is written here: every line comes from the academy's own content.
import { FAC, ITEMS, facilityLecture, type It } from '../content/facilities'
import { analyse, analyseFacility } from '../content/facilities/analysis'
import { DEEP } from '../content/deep'
import { FAC_PARTS } from '../content/deep/fac'
import { retrieve } from '../content/knowledge'
import type { MapNode } from './maps'

type L = 'en' | 'ar'
const T = (x: [string, string], l: L) => (l === 'ar' ? x[1] : x[0])
const linkOf = (s?: string) => {
  const m = /^#og\/facilities\?(.*)$/.exec(s ?? ''); const q = new URLSearchParams(m?.[1] ?? '')
  const p = /^#ex\/products\?i=([a-z0-9]+)/.exec(s ?? '')
  return { fac: q.get('f') ?? undefined, skid: q.get('s') ?? undefined, item: p?.[1] }
}

function chapter(id: string, l: L): string {
  const c = DEEP.find(x => x.id === id); if (!c) return ''
  const facts = c.facts ? '\n' + [`${T(c.facts.h[0], l)} | ${T(c.facts.h[1], l)}`, ...c.facts.rows.map(([a, b]) => `${T(a, l)} | ${T(b, l)}`)].join('\n') : ''
  const ex = (c.exHead ? T(c.exHead, l) : l === 'ar' ? 'ما يعنيه لمورّد معدات Ex' : 'What it means for an Ex supplier') + ': ' + T(c.ex, l)
  return `### ${T(c.t, l)}\n${T(c.lead, l)}\n${c.p.map(p => T(p, l)).join('\n')}${facts}\n${ex}${c.confirm ? (l === 'ar' ? '\n(قاعدة سلامة: يؤكدها مهندس مختص مقابل الإصدار الحالي للمعيار)' : '\n(Safety rule: a competent engineer confirms it against the current standard)') : ''}`
}

/** the whole branch with its lecture detail, up to `budget` characters */
export function nodeDetail(root: MapNode, l: L, budget = 60000): string {
  const own: string[] = [], lect: string[] = [], deep: string[][] = [], more: string[] = []
  const seenPart = new Set<string>(), seenFac = new Set<string>(), seenSkid = new Set<string>(), seenItem = new Set<string>()
  const walk = (n: MapNode, depth: number) => {
    own.push(`${'#'.repeat(Math.min(depth + 1, 4))} ${n.t}${n.pn ? ` (${n.pn})` : ''}${n.d ? '\n' + n.d : ''}`)
    const k = linkOf(n.link)
    const f = k.fac ? FAC[k.fac] : undefined
    if (f && !k.skid && !seenFac.has(f.id)) {
      seenFac.add(f.id)
      lect.push(`## ${l === 'ar' ? 'المحاضرة' : 'Lecture'}: ${T(f.n, l)}\n` + facilityLecture(l, f.id).map(s => s.text).join('\n'))
      const parts = FAC_PARTS[f.id] ?? []
      deep.push(parts.flatMap(p => [`## ${l === 'ar' ? 'بالتفصيل' : 'In depth'}: ${T(f.n, l)}: ${T(p.n, l)}`, ...p.ids.map(id => chapter(id, l)).filter(Boolean)]))
      more.push(`## ${l === 'ar' ? 'تحليل من 20 نقطة' : '20-point analysis'}: ${T(f.n, l)}\n` + analyseFacility(f).map(p => `${T(p.h, l)}: ${T(p.v, l)}`).join('\n'))
    }
    if (f && k.skid && !seenFac.has(f.id) && !seenSkid.has(f.id + k.skid)) {
      const s = f.skids.find(x => x.id === k.skid)
      if (s) {
        seenSkid.add(f.id + s.id)
        lect.push(`## ${T(s.n, l)} (${T(f.n, l)})\n` + facilityLecture(l, f.id).filter(x => x.view.skid === s.id).map(x => x.text).join('\n'))
        more.push(`## ${l === 'ar' ? 'تحليل من 20 نقطة' : '20-point analysis'}: ${T(s.n, l)}\n` + analyse(f, s).map(p => `${T(p.h, l)}: ${T(p.v, l)}`).join('\n'))
      }
    }
    // the Inside / Hazardous areas / Electrical opportunity branches of a facility: that part of its in-depth lecture
    const sub = /^og\.([a-z0-9]+)\.(in|z|e)$/.exec(n.id)
    if (sub && FAC[sub[1]] && !seenFac.has(sub[1]) && !seenPart.has(n.id)) {
      seenPart.add(n.id); const f2 = FAC[sub[1]], parts = FAC_PARTS[f2.id] ?? []
      const ids = sub[2] === 'in' ? parts[1]?.ids ?? [] : sub[2] === 'e' ? parts[2]?.ids ?? [] : (parts[2]?.ids ?? []).filter(x => /zones|-ex$/.test(x))
      deep.push([`## ${T(f2.n, l)}: ${n.t}`, ...ids.map(id => chapter(id, l)).filter(Boolean)])
    }
    if (k.item && ITEMS[k.item as It] && !seenItem.has(k.item)) {
      seenItem.add(k.item); const it = ITEMS[k.item as It]
      lect.push(`## ${T(it.n, l)}\n${T(it.d, l)}\n${l === 'ar' ? 'البناء للمناطق الخطرة' : 'Hazardous-area construction'}: ${it.ex}`)
    }
    for (const c of n.kids ?? []) walk(c, depth + 1)
  }
  walk(root, 0)
  // what is left of the budget goes to the lectures first, then the in-depth chapters a few at a time
  const out: string[] = [own.join('\n')]
  let used = out[0].length
  const add = (s: string) => { if (!s || used + s.length > budget) return false; out.push(s); used += s.length; return true }
  lect.forEach(add)
  for (let i = 0, any = true; any; i++) { any = false; for (const d of deep) if (d[i] !== undefined) { any = true; add(d[i]) } }
  more.forEach(add)
  // a branch with no lecture behind it (an ETO, tray or Ex branch): the related academy text
  if (!lect.length && !deep.length) {
    const q = [root.t, ...(root.kids ?? []).map(k => k.t)].join(' ')
    const seen = new Set<string>()
    for (const product of ['facilities', 'exprod', 'trayprod'])
      for (const c of retrieve(q, { product, variant: -1, lang: l, budget: 6000 })) {
        if (seen.has(c.id) || out.some(o => o.includes(c.text.slice(0, 80)))) continue
        seen.add(c.id); if (!add(`## ${c.title}\n${c.text}`)) break
      }
  }
  return out.join('\n\n')
}
