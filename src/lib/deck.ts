// One layout for every output: a slide is laid out once as boxes (in px at 96 dpi), then drawn
// as SVG (preview, interactive HTML, PDF pages) or as native PowerPoint shapes and text (editable PPTX).
// A template (theme) decides colours, fonts, the cover, the heading style and the bullets.
import type { MapNode } from './maps'
import type { Chart, Deck, Settings, Slide, Status } from './studio'
import { illusSvg } from './illus'

export type Fmt = { W: number; H: number; doc: boolean }
export const fmtOf = (s: Settings): Fmt => (['proposal', 'training', 'customer'].includes(s.output) ? { W: 794, H: 1123, doc: true } : { W: 1280, H: 720, doc: false })

type Bul = 'dot' | 'square' | 'dash' | 'diamond'
type Ln = { t: string; y: number; bul: boolean; h?: boolean; s: number }
// hd: a heading paragraph drawn above the text (size hs, colour hc, font hf); vc: centre the text vertically
type Txt = { k: 'text'; x: number; y: number; w: number; h: number; s: number; c: string; b?: boolean; paras: string[]; bul?: Bul; bc?: string; al?: 'l' | 'c' | 'r'; f: string; hd?: string; hs?: number; hc?: string; hf?: string; vc?: boolean; lines?: Ln[] }
// a box may carry its own text (one shape with text in PowerPoint)
type Rect = { k: 'rect'; x: number; y: number; w: number; h: number; fill: string; stroke?: string; r?: number; t?: Txt }
type Line = { k: 'line'; x1: number; y1: number; x2: number; y2: number; c: string; w: number; arrow?: boolean }
type Img = { k: 'img'; x: number; y: number; w: number; h: number; src: string; doc?: string } // doc: an academy illustration (SVG document)
type Ch = { k: 'chart'; x: number; y: number; w: number; h: number; ch: Chart; cols: string[]; ink: string; mut: string; line: string; f: string }
type Tab = { k: 'table'; x: number; y: number; w: number; rows: string[][]; s: number; cw: number[]; rh: number[]; c: string; head: string; headInk: string; rowA: string; rowB: string; line: string; f: string }
export type El = Txt | Rect | Line | Img | Tab | Ch

/* ---------- templates ---------- */
const SANS = 'Barlow, "Segoe UI", Tahoma, Arial, sans-serif'
const SERIF = 'Georgia, "Times New Roman", Tahoma, serif'
const PAL = '"Palatino Linotype", Palatino, Georgia, Tahoma, serif'
const TREB = '"Trebuchet MS", "Segoe UI", Tahoma, sans-serif'
const HELV = '"Helvetica Neue", Helvetica, Arial, Tahoma, sans-serif'
export type Theme = {
  id: string; n: [string, string]; d: [string, string]
  bg: string; ink: string; mut: string; acc: string; onAcc: string; line: string; card: string; card2: string
  cover: 'panel' | 'full' | 'band' | 'frame'; coverBg: string; coverInk: string; coverMut: string
  secBg: string; secInk: string; secMut: string
  head: 'bar' | 'rule' | 'band' | 'side'; headBg?: string; headInk?: string
  hf: string; bf: string; bul: Bul; r: number; th: string; thInk: string; rowB: string; stripe?: boolean; grid?: string
  /** richer styles (the style designer): title and body size scale, a small label above each title, big section numbers,
   *  an academy drawing on the cover, the footer, a border on cards */
  ts?: number; bs?: number; kicker?: boolean; secNum?: boolean; coverArt?: string; foot?: 'line' | 'none'; cardLine?: string; hu?: boolean
}
export const THEMES: Theme[] = [
  { id: 'academy', n: ['Ex Academy', 'إكس أكاديمي'], d: ['The academy look: charcoal and orange, clean and technical.', 'مظهر الأكاديمية: فحمي وبرتقالي، نظيف وتقني.'], bg: '#ffffff', ink: '#16191c', mut: '#59636d', acc: '#e8762c', onAcc: '#1b0d03', line: '#e3e6e9', card: '#f4f5f6', card2: '#fff4ec', cover: 'panel', coverBg: '#1d2125', coverInk: '#ffffff', coverMut: '#c9d0d6', secBg: '#1d2125', secInk: '#ffffff', secMut: '#c9d0d6', head: 'bar', hf: SANS, bf: SANS, bul: 'dot', r: 10, th: '#e8762c', thInk: '#1b0d03', rowB: '#f6f7f8' },
  { id: 'executive', n: ['Executive', 'تنفيذي'], d: ['Navy and gold with serif titles, for senior management.', 'كحلي وذهبي بعناوين مذيّلة، للإدارة العليا.'], bg: '#ffffff', ink: '#1b2a41', mut: '#5b6b80', acc: '#b08d57', onAcc: '#ffffff', line: '#e2e5ea', card: '#f4f6f9', card2: '#f8f3ea', cover: 'band', coverBg: '#1b2a41', coverInk: '#ffffff', coverMut: '#c9d3e0', secBg: '#1b2a41', secInk: '#ffffff', secMut: '#c9d3e0', head: 'rule', hf: SERIF, bf: SANS, bul: 'dash', r: 2, th: '#1b2a41', thInk: '#ffffff', rowB: '#f4f6f9' },
  { id: 'midnight', n: ['Midnight', 'منتصف الليل'], d: ['Dark navy with a sky-blue accent, for screens and evening talks.', 'كحلي داكن بلون سماوي، للشاشات والعروض المسائية.'], bg: '#0f1b2d', ink: '#eef3f9', mut: '#9fb0c6', acc: '#38bdf8', onAcc: '#06202e', line: '#24364f', card: '#17263c', card2: '#12304a', cover: 'full', coverBg: '#0b1524', coverInk: '#ffffff', coverMut: '#9fb0c6', secBg: '#0b1524', secInk: '#ffffff', secMut: '#9fb0c6', head: 'rule', hf: SANS, bf: SANS, bul: 'square', r: 8, th: '#38bdf8', thInk: '#06202e', rowB: '#152338' },
  { id: 'graphite', n: ['Graphite', 'غرافيت'], d: ['Charcoal with a bright orange accent: bold and modern.', 'فحمي مع برتقالي ساطع: جريء وحديث.'], bg: '#1e2124', ink: '#f1f1f1', mut: '#a7adb3', acc: '#ff7a1a', onAcc: '#1b0d03', line: '#33383d', card: '#2a2e33', card2: '#3a2b20', cover: 'panel', coverBg: '#121416', coverInk: '#ffffff', coverMut: '#a7adb3', secBg: '#121416', secInk: '#ffffff', secMut: '#a7adb3', head: 'bar', hf: SANS, bf: SANS, bul: 'dot', r: 10, th: '#ff7a1a', thInk: '#1b0d03', rowB: '#25292d' },
  { id: 'ocean', n: ['Ocean', 'المحيط'], d: ['Deep blue heading bands on a light page, calm and clear.', 'أشرطة عناوين زرقاء عميقة على صفحة فاتحة، هادئ وواضح.'], bg: '#f5f9fc', ink: '#0b2540', mut: '#4e6680', acc: '#0e7490', onAcc: '#ffffff', line: '#d8e4ee', card: '#ffffff', card2: '#e6f2f5', cover: 'full', coverBg: '#0b3a5c', coverInk: '#ffffff', coverMut: '#b8d3e6', secBg: '#0b3a5c', secInk: '#ffffff', secMut: '#b8d3e6', head: 'band', headBg: '#0b3a5c', headInk: '#ffffff', hf: TREB, bf: TREB, bul: 'dot', r: 8, th: '#0b3a5c', thInk: '#ffffff', rowB: '#edf4f9' },
  { id: 'desert', n: ['Desert sand', 'رمال الصحراء'], d: ['Warm sand and terracotta with elegant serif titles.', 'رملي دافئ وطيني بعناوين مذيّلة أنيقة.'], bg: '#faf6ef', ink: '#3b2a1e', mut: '#7a6656', acc: '#c0612b', onAcc: '#ffffff', line: '#e8dccb', card: '#f1e7d8', card2: '#f6e2d3', cover: 'frame', coverBg: '#faf6ef', coverInk: '#3b2a1e', coverMut: '#7a6656', secBg: '#3b2a1e', secInk: '#faf6ef', secMut: '#d9c7b3', head: 'rule', hf: PAL, bf: SANS, bul: 'diamond', r: 4, th: '#c0612b', thInk: '#ffffff', rowB: '#f3eadc' },
  { id: 'emerald', n: ['Emerald', 'زمرد'], d: ['White with a deep green side strip: fresh and confident.', 'أبيض بشريط جانبي أخضر عميق: منعش وواثق.'], bg: '#ffffff', ink: '#12261e', mut: '#4f6b5f', acc: '#0f9d6b', onAcc: '#ffffff', line: '#dfe9e4', card: '#f2f7f4', card2: '#e3f4ec', cover: 'panel', coverBg: '#0b3d2e', coverInk: '#ffffff', coverMut: '#b9d8ca', secBg: '#0b3d2e', secInk: '#ffffff', secMut: '#b9d8ca', head: 'side', hf: SANS, bf: SANS, bul: 'square', r: 6, th: '#0b3d2e', thInk: '#ffffff', rowB: '#f2f7f4' },
  { id: 'blueprint', n: ['Blueprint', 'المخطط الأزرق'], d: ['Engineering blueprint grid with yellow highlights, for technical teams.', 'شبكة مخطط هندسي مع إبراز أصفر، للفرق الفنية.'], bg: '#0d3b66', ink: '#ffffff', mut: '#b9d3ee', acc: '#ffd166', onAcc: '#1a1400', line: '#2a5d8f', card: '#11497d', card2: '#1a5a8f', cover: 'full', coverBg: '#0a2f52', coverInk: '#ffffff', coverMut: '#b9d3ee', secBg: '#0a2f52', secInk: '#ffffff', secMut: '#b9d3ee', head: 'rule', hf: SANS, bf: SANS, bul: 'square', r: 2, th: '#ffd166', thInk: '#1a1400', rowB: '#104272', grid: '#164c80' },
  { id: 'mono', n: ['Minimal mono', 'أحادي بسيط'], d: ['Black and white, generous space and fine rules: quiet and premium.', 'أسود وأبيض بمساحات واسعة وخطوط دقيقة: هادئ وراقٍ.'], bg: '#ffffff', ink: '#111111', mut: '#6b6b6b', acc: '#111111', onAcc: '#ffffff', line: '#e5e5e5', card: '#f6f6f6', card2: '#ededed', cover: 'frame', coverBg: '#ffffff', coverInk: '#111111', coverMut: '#6b6b6b', secBg: '#111111', secInk: '#ffffff', secMut: '#bdbdbd', head: 'rule', hf: HELV, bf: HELV, bul: 'dash', r: 0, th: '#111111', thInk: '#ffffff', rowB: '#f6f6f6' },
  { id: 'royal', n: ['Royal', 'ملكي'], d: ['Deep purple heading bands with gold: ceremonial and rich.', 'أشرطة بنفسجية عميقة مع الذهبي: فخم وغني.'], bg: '#ffffff', ink: '#221a33', mut: '#6a5f7d', acc: '#c9a227', onAcc: '#1f1600', line: '#e7e2ef', card: '#f6f3fa', card2: '#fbf5e3', cover: 'full', coverBg: '#3b1f5c', coverInk: '#ffffff', coverMut: '#d6c8e8', secBg: '#3b1f5c', secInk: '#ffffff', secMut: '#d6c8e8', head: 'band', headBg: '#3b1f5c', headInk: '#ffffff', hf: SERIF, bf: SANS, bul: 'diamond', r: 6, th: '#3b1f5c', thInk: '#ffffff', rowB: '#f6f3fa' },
  { id: 'safety', n: ['Hazard safety', 'السلامة'], d: ['Ex safety yellow and black with a hazard stripe, for site and safety talks.', 'أصفر وأسود السلامة مع شريط التحذير، لعروض الموقع والسلامة.'], bg: '#ffffff', ink: '#111111', mut: '#555555', acc: '#f5c400', onAcc: '#111111', line: '#e6e6e6', card: '#f5f5f5', card2: '#fff6cc', cover: 'panel', coverBg: '#111111', coverInk: '#ffffff', coverMut: '#cfcfcf', secBg: '#111111', secInk: '#ffffff', secMut: '#cfcfcf', head: 'bar', hf: SANS, bf: SANS, bul: 'square', r: 4, th: '#111111', thInk: '#f5c400', rowB: '#f6f6f6', stripe: true },
  { id: 'arctic', n: ['Arctic', 'القطب'], d: ['Ice grey with teal, white cards and soft corners: light and airy.', 'رمادي جليدي مع أزرق مخضر وبطاقات بيضاء: خفيف ومريح.'], bg: '#f3f6f8', ink: '#1d2a33', mut: '#5f6f7a', acc: '#14b8a6', onAcc: '#042f2a', line: '#dbe3e8', card: '#ffffff', card2: '#e6f7f5', cover: 'band', coverBg: '#14b8a6', coverInk: '#042f2a', coverMut: '#0d5c54', secBg: '#1d2a33', secInk: '#ffffff', secMut: '#b8c6cf', head: 'bar', hf: SANS, bf: SANS, bul: 'dot', r: 14, th: '#14b8a6', thInk: '#042f2a', rowB: '#eef3f6' },
]
export const themeOf = (s: Settings): Theme => {
  if (s.theme === 'custom' && s.custom) {
    const base = THEMES.find(t => t.id === s.custom!.base) ?? THEMES[0], c = s.custom
    const nm = c.name ? String(c.name) : ''
    return { ...base, ...(c as Partial<Theme>), id: 'custom', n: [nm || 'Your style', nm || 'نمطك'], d: ['Designed in the style chat.', 'صُمّم في محادثة النمط.'] }
  }
  return THEMES.find(t => t.id === s.theme) ?? THEMES[0]
}

const STATUS: Record<Status, { en: string; ar: string; c: string }> = {
  verified: { en: 'Verified from academy sources', ar: 'موثّق من مصادر الأكاديمية', c: '#1f8a4c' },
  assumption: { en: 'Assumption: confirm before use', ar: 'افتراض: يُؤكَّد قبل الاستخدام', c: '#b7791f' },
  ai: { en: 'AI-generated: review', ar: 'مولَّد بالذكاء الاصطناعي: للمراجعة', c: '#6b46c1' },
}
export const statusLabel = (s: Status, l: 'en' | 'ar') => STATUS[s][l]
export const statusColor = (s: Status) => STATUS[s].c
const lum = (c: string) => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255 }
const statusOn = (s: Status, bg: string) => (lum(bg) < 0.45 ? ({ verified: '#5fd394', assumption: '#f3c45a', ai: '#c4a7ff' } as const)[s] : STATUS[s].c)

/* ---------- text measuring and wrapping ---------- */
let cv: CanvasRenderingContext2D | null = null
const ctx = () => (cv ??= document.createElement('canvas').getContext('2d')!)
// SL: extra width allowed when measuring for PowerPoint, whose viewers (PowerPoint, Keynote, the iPhone's Quick Look) set text a little wider
let SL = 1
const mw = (t: string, s: number, f: string, b?: boolean) => { const c = ctx(); c.font = `${b ? 700 : 400} ${s}px ${f}`; return c.measureText(t).width * SL }
/** a font every PowerPoint viewer has (Windows, Mac, iPhone): a deck that names a font the viewer lacks is set in another
 *  font, wider or narrower than the one it was laid out with, and titles and bullets run over their boxes */
export function officeFont(f: string): string {
  const a = (f.split(',')[0] ?? '').replace(/["']/g, '').trim().toLowerCase()
  if (/trebuchet/.test(a)) return '"Trebuchet MS", Arial, sans-serif'
  if (/verdana|tahoma/.test(a)) return 'Verdana, Arial, sans-serif'
  if (!/sans/.test(a) && /georgia|palatino|times|cambria|garamond|book|baskerville|serif/.test(a)) return 'Georgia, "Times New Roman", serif'
  return 'Arial, Helvetica, sans-serif'
}
function wrap(t: string, s: number, w: number, f: string, b?: boolean): string[] {
  const out: string[] = []
  for (const para of t.split('\n')) {
    let cur = ''
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const nx = cur ? cur + ' ' + word : word
      if (mw(nx, s, f, b) <= w || !cur) cur = nx; else { out.push(cur); cur = word }
      while (mw(cur, s, f, b) > w && cur.length > 8) { // a very long token: break it
        let i = cur.length - 1; while (i > 4 && mw(cur.slice(0, i), s, f, b) > w) i--
        out.push(cur.slice(0, i)); cur = cur.slice(i)
      }
    }
    out.push(cur)
  }
  return out
}
// fit paragraphs in a box, shrinking the type until they fit
function fit(e: Txt, min = 11): Txt {
  for (let s = e.s; s >= min; s -= 1) {
    const hs = (e.hs ?? e.s * 1.15) * (s / e.s), gap = e.bul ? s * 0.45 : s * 0.2, ind = e.bul ? s * 1.1 : 0
    const lines: Ln[] = []; let y = 0
    const push = (t: string, z: number, o: Partial<Ln>) => { lines.push({ t, y: y + z, s: z, bul: false, ...o }); y += z * 1.28 }
    if (e.hd) { wrap(e.hd, hs, e.w, e.hf ?? e.f, true).forEach(t => push(t, hs, { h: true })); if (e.paras.length) y += s * 0.4 }
    for (const p of e.paras) { wrap(p, s, e.w - ind, e.f, e.b).forEach((t, i) => push(t, s, { bul: !!e.bul && i === 0 })); y += gap }
    if (y - (e.paras.length ? gap : 0) - s * 0.2 <= e.h || s === min) return { ...e, s, lines }
  }
  return e
}

/* ---------- laying out one slide ---------- */
export function layout(sl: Slide, d: Deck, set: Settings, n: number, total: number, office = false): El[] {
  SL = office ? 1.05 : 1
  try { return layoutIn(sl, d, set, n, total, office) } finally { SL = 1 }
}
function layoutIn(sl: Slide, d: Deck, set: Settings, n: number, total: number, office: boolean): El[] {
  const { W, H, doc } = fmtOf(set), th0 = themeOf(set), th = office ? { ...th0, hf: officeFont(th0.hf), bf: officeFont(th0.bf) } : th0
  const rtl = d.lang === 'ar', acc = set.color || th.acc, ink = th.ink, mut = th.mut
  const M = doc ? 56 : 64, top = doc ? 60 : 50
  const E: El[] = [{ k: 'rect', x: 0, y: 0, w: W, h: H, fill: th.bg }]
  const T = (x: number, y: number, w: number, h: number, paras: string[], s: number, o: Partial<Txt> = {}) => { E.push(fit({ k: 'text', x, y, w, h, s, c: ink, f: th.bf, paras: paras.filter(p => p.trim()), al: rtl ? 'r' : 'l', ...o })) }
  const H1 = (x: number, y: number, w: number, h: number, t: string, s: number, o: Partial<Txt> = {}) => T(x, y, w, h, [th.hu && !rtl ? t.toUpperCase() : t], s * (th.ts ?? 1), { b: true, f: th.hf, ...o })
  // the section a slide belongs to (for the label above the title and the section number)
  const secIdx = d.slides.slice(0, n - 1).filter(x => x.layout === 'section').length
  const secName = [...d.slides.slice(0, n)].reverse().find(x => x.layout === 'section')?.title ?? ''
  // a box with its own text inside
  const box = (x: number, y: number, w: number, h: number, fill: string, stroke: string | undefined, pad: number, o?: Partial<Txt>) => {
    const R: Rect = { k: 'rect', x, y, w, h, fill, stroke: stroke ?? (fill === th.card ? th.cardLine : undefined), r: th.r }
    if (o && (o.paras?.some(p => p.trim()) || o.hd)) R.t = fit({ k: 'text', x: x + pad, y: y + pad, w: w - 2 * pad, h: h - 2 * pad, s: 17 * (th.bs ?? 1), c: ink, f: th.bf, al: rtl ? 'r' : 'l', ...o, paras: (o.paras ?? []).filter(p => p.trim()) })
    E.push(R)
  }
  const grid = () => { if (!th.grid) return; for (let x = 40; x < W; x += 40) E.push({ k: 'line', x1: x, y1: 0, x2: x, y2: H, c: th.grid, w: 0.6 }); for (let y = 40; y < H; y += 40) E.push({ k: 'line', x1: 0, y1: y, x2: W, y2: y, c: th.grid, w: 0.6 }) }
  const stripe = (y: number, h: number) => { const s = 28; for (let x = 0, k = 0; x < W; x += s, k++) E.push({ k: 'rect', x, y, w: s, h, fill: k % 2 ? '#111111' : th.acc }) }
  grid()
  const foot = () => {
    if (th.foot !== 'none') E.push({ k: 'line', x1: M, y1: H - 44, x2: W - M, y2: H - 44, c: th.line, w: 1 })
    T(rtl ? W / 2 : M, H - 38, W / 2 - M, 22, [set.brand + (sl.conf ? (rtl ? '  ·  داخلي: يحتوي معلومات سرية' : '  ·  INTERNAL: contains confidential information') : '')], 12, { c: sl.conf ? '#e5484d' : mut, b: !!sl.conf })
    T(rtl ? M : W / 2, H - 38, W / 2 - M, 22, [`${statusLabel(sl.status, d.lang)}   ${n}/${total}`], 12, { c: statusOn(sl.status, th.bg), al: rtl ? 'l' : 'r' })
    if (sl.sources.length) {
      const lab = rtl ? 'المصادر: ' : 'Sources: ', fits = (t: string) => wrap(t, 10.5, W - 2 * M, th.bf).length <= 1
      let src = sl.sources.slice(0, 4), t = lab + src.join(' · ')
      while (!fits(t) && src.length > 1) { src = src.slice(0, -1); t = lab + src.join(' · ') + (rtl ? ' …' : ' …') }
      while (!fits(t) && t.length > 20) t = t.replace(/\s*\S+\s*…?$/, '') + ' …'
      T(M, H - 64, W - 2 * M, 18, [t], 10.5, { c: mut })
    }
    if (th.stripe) stripe(H - 10, 10)
  }
  if (sl.layout === 'title') {
    const sub = [sl.sub ?? '', ...sl.bullets]
    if (th.cover === 'panel') {
      E.push({ k: 'rect', x: doc ? 0 : rtl ? W * 0.64 : 0, y: 0, w: doc ? W : W * 0.36, h: doc ? H * 0.34 : H, fill: th.coverBg })
      E.push({ k: 'rect', x: doc ? 0 : rtl ? W * 0.64 - 10 : W * 0.36, y: doc ? H * 0.34 : 0, w: doc ? W : 10, h: doc ? 10 : H, fill: acc })
      T(doc ? M : rtl ? W * 0.64 + 40 : 40, doc ? 80 : H - 150, doc ? W - 2 * M : W * 0.36 - 80, 100, [set.brand], 26, { c: th.coverInk, b: true, f: th.hf })
      const x0 = doc ? M : rtl ? M : W * 0.36 + 60, w0 = doc ? W - 2 * M : W * 0.64 - 60 - M, y0 = doc ? H * 0.34 + 80 : 170
      H1(x0, y0, w0, 190, sl.title, doc ? 40 : 50); T(x0, y0 + 205, w0, 130, sub, 22, { c: mut })
    } else if (th.cover === 'full') {
      E.push({ k: 'rect', x: 0, y: 0, w: W, h: H, fill: th.coverBg }); grid()
      E.push({ k: 'rect', x: rtl ? W - M - 110 : M, y: H * 0.3, w: 110, h: 8, fill: acc })
      const art = th.coverArt && !doc, tx = art && rtl ? W * 0.46 : M, tw = art ? W * 0.54 - M - 24 : W - 2 * M
      H1(tx, H * 0.3 + 30, tw, doc ? 260 : 200, sl.title, doc ? 44 : art ? 46 : 56, { c: th.coverInk })
      T(tx, H * 0.3 + (doc ? 300 : 240), tw, 140, sub, 22, { c: th.coverMut })
      T(M, H - 80, W - 2 * M, 40, [set.brand], 20, { c: th.coverInk, b: true, f: th.hf })
    } else if (th.cover === 'band') {
      const bh = H * (doc ? 0.42 : 0.58)
      E.push({ k: 'rect', x: 0, y: 0, w: W, h: bh, fill: th.coverBg }, { k: 'rect', x: 0, y: bh, w: W, h: 8, fill: acc })
      T(M, 40, W - 2 * M, 40, [set.brand], 20, { c: th.coverInk, b: true, f: th.hf })
      const art = th.coverArt && !doc
      H1(art && rtl ? W * 0.46 : M, bh - (doc ? 230 : 190), art ? W * 0.54 - M - 24 : W - 2 * M, doc ? 200 : 170, sl.title, doc ? 42 : art ? 44 : 52, { c: th.coverInk })
      T(M, bh + 40, W - 2 * M, H - bh - 80, sub, 22, { c: mut })
    } else {
      E.push({ k: 'rect', x: 30, y: 30, w: W - 60, h: H - 60, fill: th.coverBg, stroke: acc, r: th.r })
      E.push({ k: 'rect', x: W / 2 - 50, y: H * 0.3, w: 100, h: 4, fill: acc })
      H1(M + 40, H * 0.3 + 30, W - 2 * M - 80, doc ? 260 : 200, sl.title, doc ? 42 : 52, { c: th.coverInk, al: 'c' })
      T(M + 40, H * 0.3 + (doc ? 300 : 240), W - 2 * M - 80, 120, sub, 21, { c: th.coverMut, al: 'c' })
      T(M + 40, H - 110, W - 2 * M - 80, 40, [set.brand], 18, { c: th.coverInk, b: true, f: th.hf, al: 'c' })
    }
    if (th.coverArt && !doc && (th.cover === 'full' || th.cover === 'band')) {
      const art = illusSvg(th.coverArt, d.lang, acc)
      if (art) {
        const m = /viewBox="([\d.\s-]+)"/.exec(art)?.[1].split(/\s+/).map(Number) ?? [0, 0, 16, 9], r0 = m[2] / m[3]
        const bw0 = W * 0.4, bx0 = rtl ? M : W - M - bw0, by0 = th.cover === 'band' ? 40 : H * 0.18, bh0 = th.cover === 'band' ? H * 0.58 - 80 : H * 0.56
        const ww = Math.min(bw0 - 32, (bh0 - 32) * r0), hh = ww / r0
        E.push({ k: 'rect', x: bx0, y: by0, w: bw0, h: bh0, fill: '#ffffff', r: th.r })
        E.push({ k: 'img', x: bx0 + (bw0 - ww) / 2, y: by0 + (bh0 - hh) / 2, w: ww, h: hh, src: 'fig:' + th.coverArt, doc: art })
      }
    }
    if (th.stripe) stripe(H - 16, 16)
    return E
  }
  if (sl.layout === 'section') {
    E.push({ k: 'rect', x: 0, y: 0, w: W, h: H, fill: th.secBg }); grid()
    if (th.secNum) T(rtl ? M : W - M - 360, H / 2 - 200, 360, 260, [String(secIdx + 1).padStart(2, '0')], doc ? 150 : 200, { b: true, f: th.hf, c: acc, al: rtl ? 'l' : 'r' })
    E.push({ k: 'rect', x: rtl ? W - M - 90 : M, y: H / 2 - 70, w: 90, h: 8, fill: acc })
    H1(M, H / 2 - 40, W - 2 * M, 130, sl.title, doc ? 38 : 48, { c: th.secInk })
    T(M, H / 2 + 100, W - 2 * M, 120, [sl.sub ?? '', ...sl.bullets.slice(0, 3)], 20, { c: th.secMut })
    if (th.stripe) stripe(H - 16, 16)
    return E
  }
  // the heading of every content slide, in the template's style
  let hy = top
  if (th.stripe) { stripe(0, 12); hy += 10 }
  if (th.head === 'band') {
    const bh = doc ? 150 : 128
    E.push({ k: 'rect', x: 0, y: 0, w: W, h: bh, fill: th.headBg ?? th.coverBg }, { k: 'rect', x: 0, y: bh, w: W, h: 5, fill: acc })
    H1(M, 30, W - 2 * M, bh - (sl.sub ? 66 : 44), sl.title, doc ? 30 : 34, { c: th.headInk ?? '#fff' })
    if (sl.sub) T(M, bh - 40, W - 2 * M, 30, [sl.sub], 16, { c: th.headInk ?? '#fff' })
    hy = bh - (doc ? 92 : 80)
  } else {
    if (th.kicker && secName) { T(M, hy - 30, W - 2 * M, 22, [rtl ? secName : secName.toUpperCase()], 13, { c: acc, b: true }); if (th.head !== 'bar') hy += 6 }
    if (th.head === 'bar') E.push({ k: 'rect', x: rtl ? W - M - 70 : M, y: hy, w: 70, h: 6, fill: acc })
    if (th.head === 'side') E.push({ k: 'rect', x: rtl ? W - 14 : 0, y: 0, w: 14, h: H, fill: acc })
    H1(M, hy + 14, W - 2 * M, doc ? 96 : 84, sl.title, doc ? 30 : 36)
    // the subtitle and the body start below the title as it is set, not where a one-line title would end
    const tt = E[E.length - 1] as Txt, used = (tt.lines?.length ?? 1) * tt.s * 1.28
    const dy = Math.max(0, Math.ceil(14 + used + 6 - (doc ? 104 : 96)))
    hy += dy
    if (sl.sub) T(M, hy + (doc ? 104 : 96), W - 2 * M, 30, [sl.sub], 17, { c: mut })
    if (th.head === 'rule') E.push({ k: 'line', x1: M, y1: hy + (sl.sub ? (doc ? 136 : 128) : (doc ? 108 : 100)), x2: W - M, y2: hy + (sl.sub ? (doc ? 136 : 128) : (doc ? 108 : 100)), c: acc, w: 1.5 })
  }
  const bx = M, by = hy + (sl.sub ? (doc ? 150 : 142) : (doc ? 124 : 116)), bw = W - 2 * M, bh = H - by - (sl.callout ? 160 : 84)
  const bul = (x: number, y: number, w: number, h: number, ps: string[]) => T(x, y, w, h, ps, (doc ? 19 : 24) * (th.bs ?? 1), { bul: th.bul, bc: acc })
  // a picture: the user's own (from the board) or an academy illustration, centred in its box
  const figDoc = sl.fig ? illusSvg(sl.fig, d.lang, acc) : ''
  const pic = (x: number, y: number, w: number, h: number) => {
    if (figDoc) { const m = /viewBox="([\d.\s-]+)"/.exec(figDoc)?.[1].split(/\s+/).map(Number) ?? [0, 0, 16, 9]; const r = m[2] / m[3]; const ww = Math.min(w, h * r), hh = ww / r; E.push({ k: 'img', x: x + (w - ww) / 2, y: y + (h - hh) / 2, w: ww, h: hh, src: 'fig:' + sl.fig, doc: figDoc }) }
    else if (sl.img) E.push({ k: 'img', x, y, w, h, src: sl.img })
  }
  const hasPic = !!(figDoc || sl.img)
  const palette = [acc, th.ink, th.mut, '#2b7bd8', '#1e8e4a', '#d23b2f', '#8e44ad', '#c9a227']
  switch (sl.layout) {
    case 'two': case 'compare': {
      const cw = (bw - 40) / 2, L = rtl ? bx + cw + 40 : bx, R = rtl ? bx : bx + cw + 40
      if (sl.layout === 'compare') {
        E.push({ k: 'rect', x: L, y: by, w: cw, h: bh, fill: th.card, stroke: th.line, r: th.r }, { k: 'rect', x: R, y: by, w: cw, h: bh, fill: th.card2, stroke: th.line, r: th.r })
        bul(L + 18, by + 16, cw - 36, bh - 32, sl.bullets); bul(R + 18, by + 16, cw - 36, bh - 32, sl.right ?? [])
      } else { bul(L, by, cw, bh, sl.bullets); E.push({ k: 'line', x1: bx + cw + 20, y1: by, x2: bx + cw + 20, y2: by + bh, c: th.line, w: 1 }); bul(R, by, cw, bh, sl.right ?? []) }
      break
    }
    case 'table': {
      const rows = (sl.table ?? []).filter(r => r.length).slice(0, 14)
      const top2 = sl.bullets.length ? Math.min(bh * 0.32, 40 + sl.bullets.length * 34) : 0
      if (top2) bul(bx, by, bw, top2 - 10, sl.bullets)
      if (rows.length) E.push(table(bx, by + top2, bw, bh - top2, rows, doc ? 15 : 17, th, acc))
      break
    }
    case 'flow': {
      const st = (sl.flow ?? []).slice(0, 10), det = sl.flowD ?? [], hasD = det.some(Boolean)
      const per = st.length > 5 ? Math.ceil(st.length / 2) : st.length, rowsN = Math.max(1, Math.ceil(st.length / per)), gap = 34
      const avail = sl.bullets.length ? bh * 0.6 : bh, w = (bw - gap * (per - 1)) / Math.max(1, per)
      const h = Math.min(hasD ? 230 : 150, (avail - 26 * (rowsN - 1)) / rowsN)
      const y0 = by + (sl.bullets.length ? 4 : Math.max(0, (avail - rowsN * h - 26 * (rowsN - 1)) / 2))
      st.forEach((x, i) => {
        const r = Math.floor(i / per), c = i % per, cc = rtl ? per - 1 - c : c
        const bx0 = bx + cc * (w + gap), y = y0 + r * (h + 26)
        box(bx0, y, w, h, i === 0 ? acc : th.card, i === 0 ? acc : th.line, 12, { hd: x, hs: hasD ? 18 : 19, hc: i === 0 ? th.onAcc : ink, hf: th.hf, paras: det[i] ? [det[i]] : [], s: 16.5, c: i === 0 ? th.onAcc : mut, al: 'c', vc: true })
        if (c < per - 1 && i < st.length - 1) E.push({ k: 'line', x1: rtl ? bx0 - 4 : bx0 + w + 4, y1: y + h / 2, x2: rtl ? bx0 - gap + 4 : bx0 + w + gap - 4, y2: y + h / 2, c: mut, w: 2.5, arrow: true })
      })
      const left = y0 + rowsN * (h + 26) + 6
      if (sl.bullets.length && left < by + bh - 40) bul(bx, left, bw, by + bh - left, sl.bullets)
      break
    }
    case 'cards': {
      const cs = (sl.cards ?? []).slice(0, 6), n = Math.max(1, cs.length), cols = n <= 3 ? n : n === 4 ? 2 : 3, rowsN = Math.ceil(n / cols), g = 22
      const intro = sl.bullets.length ? Math.min(90, 20 + sl.bullets.length * 32) : 0
      if (intro) T(bx, by, bw, intro - 12, sl.bullets.slice(0, 2), doc ? 18 : 20, { c: mut })
      const cw = (bw - g * (cols - 1)) / cols, room = (bh - intro - g * (rowsN - 1)) / rowsN
      // as tall as the longest card needs, within the room there is
      const need = Math.max(...cs.map(c => { const e = fit({ k: 'text', x: 0, y: 0, w: cw - 36, h: 9999, s: doc ? 17 : 19, c: ink, f: th.bf, hd: c.h, hs: doc ? 21 : 24, hf: th.hf, paras: [c.t] }); const l = e.lines ?? []; return (l[l.length - 1]?.y ?? 40) + 44 }))
      const ch = Math.min(room, Math.max(need, Math.min(room, 150)))
      const top0 = by + intro + (intro ? 0 : Math.max(0, (bh - rowsN * ch - g * (rowsN - 1)) / 2))
      // one type size for every card on the slide: the size the fullest card needs
      const s0 = doc ? 17 : 19, cs0 = Math.min(...cs.map(c => fit({ k: 'text', x: 0, y: 0, w: cw - 36, h: ch - 36, s: s0, c: ink, f: th.bf, hd: c.h, hs: doc ? 21 : 24, hf: th.hf, paras: [c.t] }).s)), k0 = cs0 / s0
      cs.forEach((c, i) => {
        const r = Math.floor(i / cols), k = i % cols, kk = rtl ? cols - 1 - k : k
        const x = bx + kk * (cw + g), y = top0 + r * (ch + g)
        box(x, y, cw, ch, th.card, th.line, 18, { hd: c.h, hs: (doc ? 21 : 24) * k0, hc: ink, hf: th.hf, paras: [c.t], s: cs0, c: ink })
        E.push({ k: 'rect', x, y, w: cw, h: 6, fill: acc })
      })
      break
    }
    case 'stats': {
      const ss = (sl.stats ?? []).slice(0, 4), n = Math.max(1, ss.length), g = 24
      const sh = Math.min(200, sl.bullets.length ? bh * 0.5 : bh * 0.7), sw = (bw - g * (n - 1)) / n
      const y = by + (sl.bullets.length ? 6 : (bh - sh) / 2)
      ss.forEach((x, i) => {
        const k = rtl ? n - 1 - i : i
        box(bx + k * (sw + g), y, sw, sh, i === 0 ? acc : th.card, i === 0 ? acc : th.line, 16, { hd: x.v, hs: n > 3 ? 44 : 54, hc: i === 0 ? th.onAcc : Math.abs(lum(acc) - lum(th.card)) > 0.38 ? acc : ink, hf: th.hf, paras: [x.l], s: 17, c: i === 0 ? th.onAcc : ink, al: 'c', vc: true })
      })
      if (sl.bullets.length) bul(bx, y + sh + 26, bw, by + bh - (y + sh + 26), sl.bullets)
      break
    }
    case 'closing': {
      // decisions or next steps: a numbered row each; "… Owner: …" is set as the decision with its owner below
      const ps = sl.bullets.slice(0, 6).map(b => b.replace(/^\s*\d+[.)]\s*/, '')), n = Math.max(1, ps.length), g = 16
      const rh = Math.min(118, (bh - g * (n - 1)) / n), nw = Math.min(rh, 92)
      ps.forEach((p, i) => {
        const y = by + i * (rh + g), m = /^(.*?[.;])\s*((?:Owner|المسؤول)\s*:.*)$/.exec(p)
        box(rtl ? bx + bw - nw : bx, y, nw, rh, acc, acc, 6, { paras: [String(i + 1)], s: Math.min(44, nw * 0.5), b: true, c: th.onAcc, al: 'c', vc: true, f: th.hf })
        box(rtl ? bx : bx + nw + 16, y, bw - nw - 16, rh, th.card, th.line, 18, m ? { hd: m[1], hs: 20, hc: ink, hf: th.bf, paras: [m[2]], s: 16, c: mut, vc: true } : { paras: [p], s: 20, c: ink, vc: true })
      })
      break
    }
    case 'map': {
      if (sl.map) mapEls(sl.map, bx, by, bw, bh, rtl, acc, th).forEach(e => E.push(e.k === 'text' ? fit(e) : e))
      break
    }
    case 'image': {
      const iw = sl.bullets.length ? bw * 0.6 : bw
      pic(rtl ? bx + bw - iw : bx, by, iw, bh)
      if (sl.bullets.length) bul(rtl ? bx : bx + iw + 30, by, bw - iw - 30, bh, sl.bullets)
      break
    }
    case 'chart': {
      const cw = sl.bullets.length ? bw * 0.62 : bw
      if (sl.chart) E.push({ k: 'chart', x: rtl ? bx + bw - cw : bx, y: by, w: cw, h: bh, ch: sl.chart, cols: palette, ink: th.ink, mut: th.mut, line: th.line, f: th.bf })
      if (sl.bullets.length) bul(rtl ? bx : bx + cw + 30, by + 10, bw - cw - 30, bh - 10, sl.bullets)
      break
    }
    default: {
      if (hasPic) { const iw = bw * 0.46; pic(rtl ? bx : bx + bw - iw, by, iw, bh); bul(rtl ? bx + iw + 30 : bx, by, bw - iw - 30, bh, sl.bullets) }
      else bul(bx, by, bw, bh, sl.bullets)
    }
  }
  if (sl.callout) box(bx, H - 146, bw, 70, th.card2, acc, 14, { paras: [sl.callout], s: 19, b: true, vc: true })
  foot()
  return E
}

function table(x: number, y: number, w: number, h: number, rows: string[][], s0: number, th: Theme, acc: string): Tab {
  const n = Math.max(...rows.map(r => r.length))
  const len = Array.from({ length: n }, (_, i) => Math.max(4, ...rows.map(r => Math.min(40, (r[i] ?? '').length))))
  const tot = len.reduce((a, b) => a + b, 0), cw = len.map(l => (l / tot) * w)
  const head = th.th === th.acc ? acc : th.th
  for (let s = s0; s >= 10; s--) {
    const rh = rows.map((r, ri) => Math.max(...cw.map((wc, i) => wrap(r[i] ?? '', s, wc - 14, th.bf, ri === 0).length)) * s * 1.3 + 12)
    if (rh.reduce((a, b) => a + b, 0) <= h || s === 10) return { k: 'table', x, y, w, rows: rows.map(r => Array.from({ length: n }, (_, i) => r[i] ?? '')), s, cw, rh, c: th.ink, head, headInk: th.thInk, rowA: th.bg, rowB: th.rowB, line: th.line, f: th.bf }
  }
  throw new Error('unreachable')
}

function mapEls(m: MapNode, x: number, y: number, w: number, h: number, rtl: boolean, acc: string, th: Theme): El[] {
  const E: El[] = []; const kids = (m.kids ?? []).slice(0, 8)
  const rw = Math.min(230, w * 0.24), kx = x + rw + 70, kw = Math.min(300, w * 0.3), gx = kx + kw + 26, gw = x + w - gx
  const fx = (a: number, ww: number) => (rtl ? x + w - (a - x) - ww : a)
  const rh = 90, ry = y + h / 2 - rh / 2
  E.push({ k: 'rect', x: fx(x, rw), y: ry, w: rw, h: rh, fill: acc, r: Math.max(4, th.r), t: fit({ k: 'text', x: fx(x, rw) + 10, y: ry + 8, w: rw - 20, h: rh - 16, s: 20, c: th.onAcc, b: true, paras: [m.t], al: 'c', vc: true, f: th.hf }) })
  const kh = Math.min(64, (h - 8 * (kids.length - 1)) / Math.max(1, kids.length))
  kids.forEach((k, i) => {
    const yy = y + i * (kh + 8) + (h - kids.length * (kh + 8) + 8) / 2
    E.push({ k: 'line', x1: rtl ? fx(x, rw) : x + rw, y1: ry + rh / 2, x2: rtl ? fx(kx, kw) + kw : kx, y2: yy + kh / 2, c: acc, w: 2.5 })
    E.push({ k: 'rect', x: fx(kx, kw), y: yy, w: kw, h: kh, fill: th.card, stroke: th.line, r: th.r, t: fit({ k: 'text', x: fx(kx, kw) + 10, y: yy + 4, w: kw - 20, h: kh - 8, s: 16, c: th.ink, b: true, paras: [k.t], al: rtl ? 'r' : 'l', vc: true, f: th.bf }) })
    const g = (k.kids ?? []).map(z => z.t).slice(0, 6).join(' · ') || k.d || ''
    if (g && gw > 80) E.push({ k: 'text', x: fx(gx, gw), y: yy + 2, w: gw, h: kh - 4, s: 13, c: th.mut, paras: [g], al: rtl ? 'r' : 'l', f: th.bf })
  })
  return E
}

/* ---------- charts (drawn for previews and PDF; native, editable charts in PowerPoint) ---------- */
const nfmt = (v: number) => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US', { maximumFractionDigits: 0 }) : String(+v.toFixed(2)))
function chartSvg(e: Ch, rtl: boolean): string {
  const { ch, x, y, w, h } = e, o: string[] = [], F = fam(e.f)
  const tx = (X: number, Y: number, t: string, sz: number, c: string, a = 'middle', b = false) => o.push(`<text x="${X}" y="${Y}" font-family="${F}" font-size="${sz}" font-weight="${b ? 700 : 400}" fill="${c}" text-anchor="${a}"${rtl ? ' direction="rtl"' : ''}>${esc(t)}</text>`)
  let top = y
  if (ch.title) { tx(x + w / 2, y + 20, ch.title + (ch.unit ? ` (${ch.unit})` : ''), 18, e.ink, 'middle', true); top += 36 }
  const S = ch.series.filter(z => z.values.length), n = ch.labels.length
  const legend = S.length > 1 || ch.type === 'doughnut'
  const max = Math.max(1e-9, ...S.flatMap(z => z.values.map(v => Math.abs(v))))
  const col = (i: number) => e.cols[i % e.cols.length]
  if (ch.type === 'doughnut') {
    const vals = S[0]?.values ?? [], tot = vals.reduce((a, b) => a + Math.max(0, b), 0) || 1
    const r = Math.min(w * 0.28, (y + h - top) / 2 - 10), cx = x + r + 20, cy = top + (y + h - top) / 2
    let a0 = -Math.PI / 2
    vals.forEach((v, i) => {
      const a1 = a0 + (Math.max(0, v) / tot) * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0
      const p = (a: number, rr: number) => `${cx + rr * Math.cos(a)} ${cy + rr * Math.sin(a)}`
      o.push(`<path d="M${p(a0, r)}A${r} ${r} 0 ${big} 1 ${p(a1, r)}L${p(a1, r * 0.58)}A${r * 0.58} ${r * 0.58} 0 ${big} 0 ${p(a0, r * 0.58)}z" fill="${col(i)}" stroke="#fff" stroke-width="2"/>`)
      a0 = a1
    })
    tx(cx, cy + 8, nfmt(tot), 26, e.ink, 'middle', true)
    const lx = cx + r + 40, lh = Math.min(34, (y + h - top) / Math.max(1, n))
    ch.labels.forEach((l, i) => { const yy = top + 10 + i * lh; o.push(`<rect x="${lx}" y="${yy}" width="16" height="16" rx="3" fill="${col(i)}"/>`); tx(lx + 26, yy + 13, `${l}: ${nfmt(vals[i] ?? 0)} (${Math.round(((vals[i] ?? 0) / tot) * 100)}%)`, 16, e.ink, 'start') })
    return o.join('')
  }
  const bottom = y + h - (legend ? 34 : 6)
  if (legend) S.forEach((z, i) => { const lx = x + 10 + i * 190; o.push(`<rect x="${lx}" y="${y + h - 22}" width="14" height="14" rx="3" fill="${col(i)}"/>`); tx(lx + 22, y + h - 10, z.name, 14, e.ink, 'start') })
  if (ch.type === 'hbar') {
    const lw = Math.min(w * 0.36, 260), px = x + lw + 10, pw = w - lw - 70, rowH = (bottom - top) / Math.max(1, n), bh = Math.min(30, rowH * 0.7 / S.length)
    ch.labels.forEach((l, i) => {
      const cy = top + i * rowH + rowH / 2
      tx(px - 10, cy + 5, l.length > 34 ? l.slice(0, 33) + '…' : l, 15, e.ink, 'end')
      S.forEach((z, k) => { const v = z.values[i] ?? 0, bw = (Math.abs(v) / max) * pw, yy = cy - (S.length * bh) / 2 + k * bh; o.push(`<rect x="${px}" y="${yy}" width="${bw}" height="${bh - 3}" rx="3" fill="${col(k)}"/>`); tx(px + bw + 8, yy + bh / 2 + 3, nfmt(v), 14, e.ink, 'start', true) })
    })
    o.push(`<line x1="${px}" y1="${top}" x2="${px}" y2="${bottom}" stroke="${e.line}" stroke-width="1.5"/>`)
    return o.join('')
  }
  // vertical bars or a line
  const lab = 40, px = x + 50, pw = w - 60, py = top + 10, ph = bottom - lab - py
  for (let g = 0; g <= 4; g++) { const yy = py + ph - (g / 4) * ph; o.push(`<line x1="${px}" y1="${yy}" x2="${px + pw}" y2="${yy}" stroke="${e.line}" stroke-width="1"/>`); tx(px - 8, yy + 5, nfmt((max * g) / 4), 13, e.mut, 'end') }
  const cw = pw / Math.max(1, n)
  ch.labels.forEach((l, i) => { const words = l.length > 16 ? [l.slice(0, l.lastIndexOf(' ', 16) > 0 ? l.lastIndexOf(' ', 16) : 16), l.slice(l.lastIndexOf(' ', 16) > 0 ? l.lastIndexOf(' ', 16) + 1 : 16)] : [l]; words.slice(0, 2).forEach((t, k) => tx(px + cw * i + cw / 2, py + ph + 20 + k * 16, t.length > 18 ? t.slice(0, 17) + '…' : t, 14, e.ink)) })
  if (ch.type === 'line') {
    S.forEach((z, k) => {
      const pts = z.values.map((v, i) => `${px + cw * i + cw / 2},${py + ph - (v / max) * ph}`)
      o.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col(k)}" stroke-width="3.5"/>`)
      z.values.forEach((v, i) => { const X = px + cw * i + cw / 2, Y = py + ph - (v / max) * ph; o.push(`<circle cx="${X}" cy="${Y}" r="5" fill="${col(k)}"/>`); tx(X, Y - 12, nfmt(v), 13, e.ink, 'middle', true) })
    })
  } else {
    const bw = Math.min(70, (cw * 0.7) / S.length)
    S.forEach((z, k) => z.values.forEach((v, i) => { const bh = (Math.abs(v) / max) * ph, X = px + cw * i + cw / 2 - (S.length * bw) / 2 + k * bw; o.push(`<rect x="${X}" y="${py + ph - bh}" width="${bw - 4}" height="${bh}" rx="3" fill="${col(k)}"/>`); tx(X + (bw - 4) / 2, py + ph - bh - 7, nfmt(v), 14, e.ink, 'middle', true) }))
  }
  o.push(`<line x1="${px}" y1="${py + ph}" x2="${px + pw}" y2="${py + ph}" stroke="${e.mut}" stroke-width="1.5"/>`)
  return o.join('')
}

/* ---------- SVG ---------- */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const fam = (f: string) => f.replace(/"/g, "'")
export function toSvg(E: El[], f: Fmt, imgs: Record<string, string>, rtl: boolean, arrow = '#59636d'): string {
  const o: string[] = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.W} ${f.H}" width="${f.W}" height="${f.H}" font-family="${fam(SANS)}"><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${arrow}"/></marker></defs>`]
  const txt = (e: Txt) => {
    const lines = e.lines ?? fit(e).lines ?? []
    const ind = e.bul ? e.s * 1.1 : 0
    // in right-to-left text "start" is the right edge
    const anc = e.al === 'c' ? 'middle' : (e.al === 'r') !== rtl ? 'end' : 'start'
    const last = lines[lines.length - 1]
    const dy = (e.al === 'c' || e.vc) && last ? Math.max(0, (e.h - (last.y + last.s * 0.3)) / 2) : 0
    for (const l of lines) {
      const ax = e.al === 'c' ? e.x + e.w / 2 : e.al === 'r' ? e.x + e.w - (l.h ? 0 : ind) : e.x + (l.h ? 0 : ind)
      if (l.bul) {
        const cx = e.al === 'r' ? e.x + e.w - e.s * 0.35 : e.x + e.s * 0.35, cy = e.y + dy + l.y - e.s * 0.33, r = e.s * 0.17, bc = e.bc ?? '#e8762c'
        o.push(e.bul === 'square' ? `<rect x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}" fill="${bc}"/>` : e.bul === 'dash' ? `<rect x="${cx - r * 1.6}" y="${cy - r * 0.35}" width="${3.2 * r}" height="${0.7 * r}" fill="${bc}"/>`
          : e.bul === 'diamond' ? `<path d="M${cx} ${cy - r * 1.3}L${cx + r * 1.3} ${cy}L${cx} ${cy + r * 1.3}L${cx - r * 1.3} ${cy}z" fill="${bc}"/>` : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${bc}"/>`)
      }
      o.push(`<text x="${ax}" y="${e.y + dy + l.y}" font-family="${fam(l.h ? e.hf ?? e.f : e.f)}" font-size="${l.s}" font-weight="${l.h || e.b ? 700 : 400}" fill="${l.h ? e.hc ?? e.c : e.c}" text-anchor="${anc}"${rtl ? ' direction="rtl"' : ''}>${esc(l.t)}</text>`)
    }
  }
  for (const e of E) {
    if (e.k === 'rect') { o.push(`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="${e.r ?? 0}" fill="${e.fill}"${e.stroke ? ` stroke="${e.stroke}" stroke-width="1.5"` : ''}/>`); if (e.t) txt(e.t) }
    else if (e.k === 'line') o.push(`<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${e.c}" stroke-width="${e.w}"${e.arrow ? ' marker-end="url(#ar)"' : ''}/>`)
    else if (e.k === 'chart') o.push(chartSvg(e, rtl))
    else if (e.k === 'img' && e.doc) o.push(`<image href="data:image/svg+xml;charset=utf-8,${encodeURIComponent(e.doc)}" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" preserveAspectRatio="xMidYMid meet"/>`)
    else if (e.k === 'img') { const u = imgs[e.src]; o.push(u ? `<image href="${u}" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" preserveAspectRatio="xMidYMid meet"/>` : `<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="#f1f3f5"/>`) }
    else if (e.k === 'text') txt(e)
    else if (e.k === 'table') {
      let yy = e.y
      e.rows.forEach((r, ri) => {
        let xx = rtl ? e.x + e.w : e.x
        o.push(`<rect x="${e.x}" y="${yy}" width="${e.w}" height="${e.rh[ri]}" fill="${ri === 0 ? e.head : ri % 2 ? e.rowA : e.rowB}"/>`)
        r.forEach((cell, ci) => {
          const w = e.cw[ci]; if (rtl) xx -= w
          wrap(cell, e.s, w - 14, e.f, ri === 0).forEach((t, li) => o.push(`<text x="${rtl ? xx + w - 7 : xx + 7}" y="${yy + 6 + e.s + li * e.s * 1.3}" font-family="${fam(e.f)}" font-size="${e.s}" font-weight="${ri === 0 ? 700 : 400}" fill="${ri === 0 ? e.headInk : e.c}" text-anchor="start"${rtl ? ' direction="rtl"' : ''}>${esc(t)}</text>`))
          if (!rtl) xx += w
        })
        yy += e.rh[ri]
        o.push(`<line x1="${e.x}" y1="${yy}" x2="${e.x + e.w}" y2="${yy}" stroke="${e.line}"/>`)
      })
    }
  }
  o.push('</svg>')
  return o.join('')
}
export const slideSvg = (d: Deck, set: Settings, i: number, imgs: Record<string, string>) => toSvg(layout(d.slides[i], d, set, i + 1, d.slides.length), fmtOf(set), imgs, d.lang === 'ar', themeOf(set).mut)

/** a sample cover and content slide in a template, for the template gallery */
export function sampleSvg(theme: string, set: Settings, which: 'title' | 'content', lang: 'en' | 'ar'): string {
  const s = { ...set, theme }
  s.color = themeOf(s).acc
  const ar = lang === 'ar'
  const sl: Slide = which === 'title'
    ? { id: 'x', layout: 'title', title: set.title || (ar ? 'عنوان العرض' : 'Presentation title'), sub: ar ? 'العنوان الفرعي' : 'Subtitle and objective', bullets: [], notes: '', sources: [], status: 'verified' }
    : { id: 'y', layout: 'bullets', title: ar ? 'شريحة محتوى' : 'A content slide', bullets: ar ? ['نقطة أولى واضحة', 'نقطة ثانية', 'نقطة ثالثة'] : ['A clear first point', 'A second point', 'A third point'], callout: ar ? 'الرسالة الرئيسية' : 'The key message', notes: '', sources: [], status: 'verified' }
  const d: Deck = { title: '', sub: '', slides: [sl], at: 0, by: 'local', lang }
  return toSvg(layout(sl, d, s, 1, 1), fmtOf(s), {}, ar, themeOf(s).mut)
}

// SVG → picture (for PDF pages and PowerPoint pictures)
export function raster(svg: string, W: number, H: number, scale = 2, type = 'image/jpeg'): Promise<string> {
  return new Promise((res, rej) => {
    const im = new Image()
    const u = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    im.onload = () => { const c = document.createElement('canvas'); c.width = W * scale; c.height = H * scale; const g = c.getContext('2d')!; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL(type, 0.9)) }
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('render')) }
    im.src = u
  })
}

/* ---------- PowerPoint: native, editable text, tables and shapes ---------- */
export async function toPptx(d: Deck, set: Settings, imgs: Record<string, string>): Promise<Blob> {
  const { default: P } = await import('pptxgenjs')
  const f = fmtOf(set), pp = new P(), rtl = d.lang === 'ar'
  pp.defineLayout({ name: 'EXA', width: f.W / 96, height: f.H / 96 }); pp.layout = 'EXA'
  pp.title = d.title; pp.company = set.brand; pp.rtlMode = rtl
  const face = (f: string) => f.split(',')[0].replace(/"/g, '').trim(), BUL = { dot: '2022', square: '25A0', dash: '2014', diamond: '25C6' } as const
  const i = (v: number) => v / 96, pt = (v: number) => +(v * 0.75).toFixed(1), col = (c: string) => c.replace('#', '')
  // the paragraphs of a text: the heading paragraph first, then the text, sizes as laid out
  const runs = (e: Txt) => [
    ...(e.hd ? [{ text: e.hd, options: { bold: true, fontSize: pt(e.lines?.find(l => l.h)?.s ?? e.s * 1.15), color: col(e.hc ?? e.c), fontFace: face(e.hf ?? e.f), breakLine: true, paraSpaceAfter: e.paras.length ? pt(e.s * 0.4) : 0 } }] : []),
    ...e.paras.map(p => ({ text: p, options: { bold: !!e.b, fontSize: pt(e.s), color: col(e.c), fontFace: face(e.f), bullet: e.bul ? { indent: 18, code: BUL[e.bul] } : false, breakLine: true, paraSpaceAfter: e.bul ? pt(e.s * 0.45) : pt(e.s * 0.2) } })),
  ]
  const tOpts = (e: Txt) => ({ align: (e.al === 'c' ? 'center' : e.al === 'r' ? 'right' : 'left') as 'center' | 'right' | 'left', valign: (e.al === 'c' || e.vc ? 'middle' : 'top') as 'middle' | 'top', rtlMode: rtl, lineSpacingMultiple: 1.05 })
  for (const [n, sl] of d.slides.entries()) {
    const s = pp.addSlide()
    const E = layout(sl, d, set, n + 1, d.slides.length, true)
    // full-slide rectangles become the slide background, not shapes
    const full = (e: El) => e.k === 'rect' && !e.t && e.x === 0 && e.y === 0 && e.w === f.W && e.h === f.H
    const bg = [...E].reverse().find(full)
    if (bg && bg.k === 'rect') s.background = { color: col(bg.fill) }
    for (const e of E) {
      if (full(e)) continue
      if (e.k === 'rect') {
        const geo = { x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), fill: { color: col(e.fill) }, line: e.stroke ? { color: col(e.stroke), width: 1 } : { type: 'none' as const }, ...(e.r ? { rectRadius: Math.min(0.5, e.r / Math.min(e.w, e.h)) } : {}) }
        if (e.t) { const t = e.t; s.addText(runs(t), { shape: e.r ? 'roundRect' : 'rect', ...geo, ...tOpts(t), margin: [pt(t.x - e.x), pt(e.x + e.w - t.x - t.w), pt(e.y + e.h - t.y - t.h), pt(t.y - e.y)] } as never) }
        else s.addShape(e.r ? 'roundRect' : 'rect', geo)
      } else if (e.k === 'line') s.addShape('line', { x: i(Math.min(e.x1, e.x2)), y: i(Math.min(e.y1, e.y2)), w: i(Math.abs(e.x2 - e.x1)) || 0.001, h: i(Math.abs(e.y2 - e.y1)) || 0.001, flipH: (e.x2 < e.x1) !== (e.y2 < e.y1), line: { color: col(e.c), width: e.w * 0.75, ...(e.arrow ? { endArrowType: 'triangle' } : {}) } })
      else if (e.k === 'img' && e.doc) { const m = /viewBox="([\d.\s-]+)"/.exec(e.doc)?.[1].split(/\s+/).map(Number) ?? [0, 0, e.w, e.h]; try { s.addImage({ data: await raster(e.doc, m[2], m[3], Math.max(1.5, (e.w * 2) / m[2]), 'image/png'), x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h) }) } catch { /* the slide keeps its text */ } }
      else if (e.k === 'chart') {
        const c = e.ch, data = c.series.map(z => ({ name: z.name, labels: c.labels, values: z.values }))
        const type = c.type === 'doughnut' ? pp.ChartType.doughnut : c.type === 'line' ? pp.ChartType.line : pp.ChartType.bar
        s.addChart(type, data, { x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), barDir: c.type === 'hbar' ? 'bar' : 'col', chartColors: (c.type !== 'doughnut' && c.series.length === 1 ? e.cols.slice(0, 1) : e.cols).map(col), showValue: true, dataLabelFontSize: 11, dataLabelColor: col(e.ink), catAxisLabelColor: col(e.ink), valAxisLabelColor: col(e.mut), catAxisLabelFontFace: face(e.f), catAxisLabelFontSize: 11, valAxisLabelFontSize: 10, valGridLine: { color: col(e.line), size: 0.5 }, showLegend: c.series.length > 1 || c.type === 'doughnut', legendPos: 'b', legendColor: col(e.ink), showTitle: !!c.title, title: c.title ? c.title + (c.unit ? ` (${c.unit})` : '') : undefined, titleColor: col(e.ink), titleFontSize: 14, holeSize: 55, catAxisOrientation: c.type === 'hbar' ? 'maxMin' : 'minMax', showPercent: c.type === 'doughnut', lineSize: 3 } as never)
      }
      else if (e.k === 'img') { const u = imgs[e.src]; if (u) s.addImage({ data: u, x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), sizing: { type: 'contain', w: i(e.w), h: i(e.h) } }) }
      else if (e.k === 'text') s.addText(runs(e), { x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), margin: 0, ...tOpts(e) })
      else if (e.k === 'table') {
        const rows = e.rows.map((r, ri) => r.map(c => ({ text: c, options: { bold: ri === 0, fill: { color: ri === 0 ? col(e.head) : ri % 2 ? col(e.rowA) : col(e.rowB) }, color: ri === 0 ? col(e.headInk) : col(e.c) } })))
        s.addTable(rows, { x: i(e.x), y: i(e.y), w: i(e.w), colW: e.cw.map(i), fontFace: face(e.f), fontSize: pt(e.s), border: { type: 'solid', color: col(e.line), pt: 0.75 }, autoPage: false, ...(rtl ? { align: 'right' } : {}) })
      }
    }
    const notes = [sl.notes, sl.warn?.length ? (rtl ? 'للتحقق: ' : 'To check: ') + sl.warn.join('; ') : '', sl.sources.length ? (rtl ? 'المصادر: ' : 'Sources: ') + sl.sources.join('; ') : '', statusLabel(sl.status, d.lang)].filter(Boolean).join('\n\n')
    s.addNotes(notes)
  }
  const blob = (await pp.write({ outputType: 'blob' })) as Blob
  // every shape gets an id and a name that no other slide uses: some viewers (the iPhone's) mix up
  // shapes of different slides that share them
  const { default: Zip } = await import('jszip')
  const z = await Zip.loadAsync(blob)
  const files = Object.keys(z.files).filter(n => /^ppt\/slides\/slide\d+\.xml$/.test(n))
  for (const name of files) {
    const sn = +(/slide(\d+)\.xml$/.exec(name)?.[1] ?? 0)
    let c = 0
    const x = (await z.file(name)!.async('string')).replace(/<p:cNvPr id="\d+" name="([^"]*)"/g, (_m, nm: string) => `<p:cNvPr id="${sn * 1000 + ++c}" name="${nm ? `${nm} s${sn}` : ''}"`)
    z.file(name, x)
  }
  return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation', compression: 'DEFLATE' })
}

/* ---------- PDF: page pictures, a contents page with links, and bookmarks ---------- */
export async function toPdf(d: Deck, set: Settings, imgs: Record<string, string>, onStep?: (n: number) => void): Promise<Blob> {
  const { jsPDF } = await import('jspdf')
  const f = fmtOf(set), rtl = d.lang === 'ar'
  const pdf = new jsPDF({ orientation: f.doc ? 'portrait' : 'landscape', unit: 'px', format: [f.W, f.H], hotfixes: ['px_scaling'] })
  // page 1: the cover; page 2: contents (drawn as SVG so Arabic shapes correctly), then one page per slide
  const toc = d.slides.map((s, n) => ({ n, t: s.title })).filter(x => x.n > 0)
  const rows = Math.floor((f.H - 200) / 34), tocPages = Math.max(1, Math.ceil(toc.length / rows))
  const pages: string[] = []
  pages.push(await raster(slideSvg(d, set, 0, imgs), f.W, f.H)); onStep?.(1)
  for (let p = 0; p < tocPages; p++) {
    const part = toc.slice(p * rows, (p + 1) * rows)
    const th = themeOf(set)
    const E: El[] = [{ k: 'rect', x: 0, y: 0, w: f.W, h: f.H, fill: th.bg }, { k: 'rect', x: rtl ? f.W - 134 : 64, y: 60, w: 70, h: 6, fill: set.color || th.acc }, fit({ k: 'text', x: 64, y: 74, w: f.W - 128, h: 60, s: 36, b: true, c: th.ink, f: th.hf, paras: [rtl ? 'المحتويات' : 'Contents'], al: rtl ? 'r' : 'l' })]
    part.forEach((x, k) => E.push(fit({ k: 'text', x: 64, y: 150 + k * 34, w: f.W - 128, h: 30, s: 19, c: th.ink, f: th.bf, paras: [`${x.n + 1 + tocPages}.  ${x.t}`], al: rtl ? 'r' : 'l' })))
    pages.push(await raster(toSvg(E, f, {}, rtl), f.W, f.H))
  }
  for (let n = 1; n < d.slides.length; n++) { pages.push(await raster(slideSvg(d, set, n, imgs), f.W, f.H)); onStep?.(n + 1) }
  pages.forEach((u, k) => { if (k) pdf.addPage([f.W, f.H], f.doc ? 'portrait' : 'landscape'); pdf.addImage(u, 'JPEG', 0, 0, f.W, f.H) })
  // clickable contents lines and the bookmarks panel
  for (let p = 0; p < tocPages; p++) {
    pdf.setPage(2 + p)
    toc.slice(p * rows, (p + 1) * rows).forEach((x, k) => pdf.link(64, 150 + k * 34, f.W - 128, 30, { pageNumber: x.n + 1 + tocPages }))
  }
  const ol = (pdf as unknown as { outline: { add: (p: unknown, t: string, o: { pageNumber: number }) => unknown } }).outline
  ol.add(null, d.title, { pageNumber: 1 }); toc.forEach(x => ol.add(null, `${x.n + 1}. ${x.t}`, { pageNumber: x.n + 1 + tocPages }))
  pdf.setProperties({ title: d.title, creator: set.brand })
  return pdf.output('blob')
}

/* ---------- interactive HTML: one file, works offline ---------- */
export function toHtml(d: Deck, set: Settings, imgs: Record<string, string>): Blob {
  const f = fmtOf(set), rtl = d.lang === 'ar'
  const svgs = d.slides.map((_, n) => slideSvg(d, set, n, imgs))
  const notes = d.slides.map(s => esc([s.notes, s.warn?.length ? (rtl ? 'للتحقق: ' : 'To check: ') + s.warn.join('; ') : ''].filter(Boolean).join('\n\n')))
  const html = `<!doctype html><html lang="${d.lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.title)}</title>
<style>body{margin:0;font:15px/1.5 Barlow,system-ui,sans-serif;background:#16191c;color:#eceeef;display:flex;height:100vh}nav{width:260px;overflow:auto;background:#1d2125;padding:12px;flex:none}nav a{display:block;color:#c9d0d6;padding:7px 8px;border-radius:6px;text-decoration:none;font-size:14px}nav a.on{background:${set.color};color:#1b0d03;font-weight:700}main{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px;min-width:0}.s{display:none;width:100%;max-width:calc((100vh - 160px)*${f.W / f.H});box-shadow:0 8px 30px #0008}.s.on{display:block}.s svg{width:100%;height:auto;display:block}.bar{display:flex;gap:10px;margin-top:12px;align-items:center}button{font:inherit;padding:8px 16px;border-radius:8px;border:1px solid #444;background:#262b30;color:#eee;cursor:pointer}pre{white-space:pre-wrap;max-width:900px;color:#a3acb4;font:inherit;font-size:13px}@media(max-width:760px){body{flex-direction:column;height:auto}nav{width:auto;display:flex;overflow:auto}nav a{white-space:nowrap}}</style></head><body>
<nav>${d.slides.map((s, n) => `<a href="#${n + 1}" data-n="${n}">${n + 1}. ${esc(s.title)}</a>`).join('')}</nav>
<main>${svgs.map((s, n) => `<div class="s" data-n="${n}">${s}</div>`).join('')}<div class="bar"><button id="p">${rtl ? '→' : '←'}</button><span id="c"></span><button id="nx">${rtl ? '←' : '→'}</button><button id="nt">${rtl ? 'الملاحظات' : 'Notes'}</button></div><pre id="no" hidden></pre></main>
<script>const N=${d.slides.length},notes=${JSON.stringify(notes)};let i=0;function go(k){i=Math.max(0,Math.min(N-1,k));document.querySelectorAll('.s').forEach(e=>e.classList.toggle('on',+e.dataset.n===i));document.querySelectorAll('nav a').forEach(e=>e.classList.toggle('on',+e.dataset.n===i));document.getElementById('c').textContent=(i+1)+' / '+N;document.getElementById('no').innerHTML=notes[i];history.replaceState(null,'','#'+(i+1))}
document.querySelectorAll('nav a').forEach(a=>a.onclick=e=>{e.preventDefault();go(+a.dataset.n)});p.onclick=()=>go(i-1);nx.onclick=()=>go(i+1);nt.onclick=()=>{no.hidden=!no.hidden};
addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' ')go(i+(${rtl ? -1 : 1}));if(e.key==='ArrowLeft')go(i-(${rtl ? -1 : 1}))});go((parseInt(location.hash.slice(1))||1)-1)</script></body></html>`
  return new Blob([html], { type: 'text/html' })
}
