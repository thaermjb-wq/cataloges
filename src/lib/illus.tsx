// The academy's own illustrations, for slides: the teaching diagrams of the in-depth library and the
// drawings of the illustrated lectures. Each is drawn here as a self-contained SVG picture (its styles
// inside it), so it can be shown in a slide preview, a PDF page or, as a PNG, in PowerPoint.
import { renderToStaticMarkup } from 'react-dom/server'
import { DEEP, type Fig } from '../content/deep'
import { SCENES } from '../content/scenes'
import { draw as drawFig } from '../modules/DeepFigs'

type L = 'en' | 'ar'
export type Illus = { id: string; t: [string, string]; vb: [number, number, number, number] }

// a diagram is named after the in-depth chapters that use it
const FIG_IDS = [...new Set(DEEP.map(c => c.fig).filter((f): f is Fig => !!f))]
const figTitle = (f: Fig): [string, string] => { const cs = DEEP.filter(c => c.fig === f); return [`Diagram: ${cs.map(c => c.t[0]).slice(0, 2).join(' / ')}`, `مخطط: ${cs.map(c => c.t[1]).slice(0, 2).join(' / ')}`] }

export const ILLUS: Illus[] = [
  ...FIG_IDS.map(f => ({ id: 'd.' + f, t: figTitle(f), vb: [0, 0, 520, 270] as Illus['vb'] })),
  ...Object.values(SCENES).filter(s => s.draw || s.raw).map(s => ({ id: 's.' + s.id, t: [`Drawing: ${s.en}`, `رسم: ${s.ar}`] as [string, string], vb: s.vb })),
]
export const illusById = (id: string) => ILLUS.find(x => x.id === id)
/** the list the agent chooses from */
export const illusCatalog = (l: L) => ILLUS.map(x => `${x.id}: ${l === 'ar' ? x.t[1] : x.t[0]}`).join('\n')

/** the same list with each drawing's labelled parts, so a section can point at exactly the parts it explains */
export const illusCatalogParts = (l: L) => ILLUS.map(x => { const sc = x.id.startsWith('s.') ? SCENES[x.id.slice(2)] : undefined
  const ps = sc ? Object.entries(sc.parts).map(([k, v]) => `${k}=${v[l === 'ar' ? 1 : 0]}`).join('; ') : ''
  return `${x.id}: ${l === 'ar' ? x.t[1] : x.t[0]}${ps ? ` [parts: ${ps}]` : ''}` }).join('\n')
export const sceneParts = (id: string) => (id.startsWith('s.') ? Object.keys(SCENES[id.slice(2)]?.parts ?? {}) : [])

// the lecture drawings are styled by the page's stylesheet: take those rules (light colours) into the picture
let CSS: string | null = null
function lightOnly(s: string): string {
  let out = '', i = 0
  for (;;) {
    const k = s.indexOf('light-dark(', i); if (k < 0) return out + s.slice(i)
    out += s.slice(i, k); let d = 0, j = k + 11, comma = -1
    for (; j < s.length; j++) { const c = s[j]; if (c === '(') d++; else if (c === ')') { if (!d) break; d-- } else if (c === ',' && !d && comma < 0) comma = j }
    out += s.slice(k + 11, comma < 0 ? j : comma).trim(); i = j + 1
  }
}
function stageCss(): string {
  if (CSS != null) return CSS
  const rules: string[] = []
  try {
    for (const sh of Array.from(document.styleSheets)) {
      let rs: CSSRuleList; try { rs = sh.cssRules } catch { continue }
      for (const r of Array.from(rs)) {
        const t = r.cssText
        // the drawing's colours and strokes; not the stage's motion, highlighting or callouts
        if (!t.startsWith('.stage2d') || /animation|cursor|focusing|callout|\.ring|transition|scene-in|\.hl\b|data-layer|^\.stage2d svg\b/.test(t)) continue
        rules.push(t.replace(/^\.stage2d\s*\{/, ':root{').replace(/\.stage2d /g, ''))
      }
    }
  } catch { /* no stylesheet access */ }
  CSS = lightOnly(rules.join('\n') + '\n[data-layer]{opacity:0}')
  return CSS
}
const VARS = (acc: string) => `:root{--acc:${acc};--ink:#15181b;--mut:#545d66;--line:#d6dadd;--card:#ffffff;--s1:#f6f7f8;--bg:#ffffff}`

const cache = new Map<string, string>()
/** the illustration as a complete SVG document, or '' if there is no such illustration */
export function illusSvg(id: string, l: L, acc = '#e8993c'): string {
  const key = `${id}|${l}|${acc}`
  if (cache.has(key)) return cache.get(key)!
  const it = illusById(id); if (!it) return ''
  const T = (en: string, ar: string) => (l === 'ar' ? ar : en)
  let body = '', bg = '#ffffff'
  try {
    if (id.startsWith('d.')) body = `<defs><marker id="dfa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#15181b"/></marker></defs>` + renderToStaticMarkup(<g>{drawFig(id.slice(2) as Fig, T)}</g>)
    else { const s = SCENES[id.slice(2)]; bg = s.sky && !/gradient/.test(s.sky) ? s.sky : '#fbfaf7'; body = s.raw ? s.raw(l) : renderToStaticMarkup(<g>{s.draw!(T)}</g>) }
  } catch { body = '' }
  if (!body) { cache.set(key, ''); return '' }
  const [x, y, w, h] = it.vb
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" width="${w}" height="${h}" direction="ltr"><style>${VARS(acc)}\n${stageCss()}\ntext{font-family:Barlow,"Segoe UI",Tahoma,Arial,sans-serif}</style><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${bg}"/>${body}</svg>`
  cache.set(key, svg)
  return svg
}
export const illusUrl = (id: string, l: L, acc?: string) => { const s = illusSvg(id, l, acc); return s ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s) : '' }
