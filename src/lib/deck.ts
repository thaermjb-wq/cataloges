// One layout for every output: a slide is laid out once as boxes (in px at 96 dpi), then drawn
// as SVG (preview, interactive HTML, PDF pages) or as native PowerPoint shapes and text (editable PPTX).
import type { MapNode } from './maps'
import type { Deck, Settings, Slide, Status } from './studio'

export type Fmt = { W: number; H: number; doc: boolean }
export const fmtOf = (s: Settings): Fmt => (['proposal', 'training', 'customer'].includes(s.output) ? { W: 794, H: 1123, doc: true } : { W: 1280, H: 720, doc: false })

type Txt = { k: 'text'; x: number; y: number; w: number; h: number; s: number; c: string; b?: boolean; paras: string[]; bul?: boolean; al?: 'l' | 'c' | 'r'; lines?: { t: string; y: number; bul: boolean }[] }
type Rect = { k: 'rect'; x: number; y: number; w: number; h: number; fill: string; stroke?: string; r?: number }
type Line = { k: 'line'; x1: number; y1: number; x2: number; y2: number; c: string; w: number; arrow?: boolean }
type Img = { k: 'img'; x: number; y: number; w: number; h: number; src: string }
type Tab = { k: 'table'; x: number; y: number; w: number; rows: string[][]; s: number; cw: number[]; rh: number[]; c: string; head: string }
export type El = Txt | Rect | Line | Img | Tab

const STATUS: Record<Status, { en: string; ar: string; c: string }> = {
  verified: { en: 'Verified from academy sources', ar: 'موثّق من مصادر الأكاديمية', c: '#1f8a4c' },
  assumption: { en: 'Assumption: confirm before use', ar: 'افتراض: يُؤكَّد قبل الاستخدام', c: '#b7791f' },
  ai: { en: 'AI-generated: review', ar: 'مولَّد بالذكاء الاصطناعي: للمراجعة', c: '#6b46c1' },
}
export const statusLabel = (s: Status, l: 'en' | 'ar') => STATUS[s][l]
export const statusColor = (s: Status) => STATUS[s].c

/* ---------- text measuring and wrapping ---------- */
const FONT = 'Barlow, "Segoe UI", Tahoma, Arial, sans-serif'
let cv: CanvasRenderingContext2D | null = null
const ctx = () => (cv ??= document.createElement('canvas').getContext('2d')!)
const mw = (t: string, s: number, b?: boolean) => { const c = ctx(); c.font = `${b ? 700 : 400} ${s}px ${FONT}`; return c.measureText(t).width }
function wrap(t: string, s: number, w: number, b?: boolean): string[] {
  const out: string[] = []
  for (const para of t.split('\n')) {
    let cur = ''
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const nx = cur ? cur + ' ' + word : word
      if (mw(nx, s, b) <= w || !cur) cur = nx; else { out.push(cur); cur = word }
      while (mw(cur, s, b) > w && cur.length > 8) { // a very long token: break it
        let i = cur.length - 1; while (i > 4 && mw(cur.slice(0, i), s, b) > w) i--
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
    const lh = s * 1.3, gap = e.bul ? s * 0.45 : 0, ind = e.bul ? s * 1.1 : 0
    const lines: Txt['lines'] = []; let y = s
    for (const p of e.paras) { wrap(p, s, e.w - ind, e.b).forEach((t, i) => { lines.push({ t, y, bul: !!e.bul && i === 0 }); y += lh }); y += gap }
    if (y - gap - lh + s * 0.35 <= e.h || s === min) return { ...e, s, lines }
  }
  return e
}

/* ---------- laying out one slide ---------- */
export function layout(sl: Slide, d: Deck, set: Settings, n: number, total: number): El[] {
  const { W, H, doc } = fmtOf(set)
  const rtl = d.lang === 'ar', acc = set.color || '#e8762c', ink = '#16191c', mut = '#59636d'
  const M = doc ? 56 : 64, top = doc ? 60 : 50
  const E: El[] = [{ k: 'rect', x: 0, y: 0, w: W, h: H, fill: '#ffffff' }]
  const T = (x: number, y: number, w: number, h: number, paras: string[], s: number, o: Partial<Txt> = {}) => { E.push(fit({ k: 'text', x, y, w, h, s, c: ink, paras: paras.filter(p => p.trim()), al: rtl ? 'r' : 'l', ...o })) }
  const foot = () => {
    E.push({ k: 'line', x1: M, y1: H - 44, x2: W - M, y2: H - 44, c: '#e3e6e9', w: 1 })
    T(rtl ? W / 2 : M, H - 38, W / 2 - M, 22, [set.brand + (sl.conf ? (rtl ? '  ·  داخلي: يحتوي معلومات سرية' : '  ·  INTERNAL: contains confidential information') : '')], 12, { c: sl.conf ? '#b42318' : mut, b: !!sl.conf })
    T(rtl ? M : W / 2, H - 38, W / 2 - M, 22, [`${statusLabel(sl.status, d.lang)}   ${n}/${total}`], 12, { c: statusColor(sl.status), al: rtl ? 'l' : 'r' })
    if (sl.sources.length) T(M, H - 64, W - 2 * M, 18, [(rtl ? 'المصادر: ' : 'Sources: ') + sl.sources.slice(0, 4).join(' · ')], 10.5, { c: mut })
  }
  if (sl.layout === 'title') {
    E.push({ k: 'rect', x: 0, y: 0, w: doc ? W : W * 0.36, h: doc ? H * 0.34 : H, fill: '#1d2125' })
    E.push({ k: 'rect', x: doc ? 0 : W * 0.36, y: doc ? H * 0.34 : 0, w: doc ? W : 10, h: doc ? 10 : H, fill: acc })
    T(doc ? M : 40, doc ? 80 : H - 150, doc ? W - 2 * M : W * 0.36 - 80, 100, [set.brand], 26, { c: '#ffffff', b: true, al: 'l' })
    const x0 = doc ? M : W * 0.36 + 60, w0 = doc ? W - 2 * M : W - x0 - M, y0 = doc ? H * 0.34 + 80 : 170
    T(x0, y0, w0, 190, [sl.title], doc ? 40 : 50, { b: true })
    T(x0, y0 + 205, w0, 130, [sl.sub ?? '', ...sl.bullets], 22, { c: mut })
    return E
  }
  if (sl.layout === 'section') {
    E.push({ k: 'rect', x: 0, y: 0, w: W, h: H, fill: '#1d2125' }, { k: 'rect', x: M, y: H / 2 - 70, w: 90, h: 8, fill: acc })
    T(M, H / 2 - 40, W - 2 * M, 130, [sl.title], doc ? 38 : 48, { c: '#ffffff', b: true })
    T(M, H / 2 + 100, W - 2 * M, 120, [sl.sub ?? '', ...sl.bullets.slice(0, 3)], 20, { c: '#c9d0d6' })
    return E
  }
  // the heading band shared by every content slide
  E.push({ k: 'rect', x: rtl ? W - M - 70 : M, y: top, w: 70, h: 6, fill: acc })
  T(M, top + 14, W - 2 * M, doc ? 96 : 84, [sl.title], doc ? 30 : 36, { b: true })
  if (sl.sub) T(M, top + (doc ? 104 : 96), W - 2 * M, 30, [sl.sub], 17, { c: mut })
  const bx = M, by = top + (sl.sub ? (doc ? 142 : 134) : (doc ? 116 : 108)), bw = W - 2 * M, bh = H - by - (sl.callout ? 150 : 80)
  const bul = (x: number, y: number, w: number, h: number, ps: string[]) => T(x, y, w, h, ps, doc ? 19 : 24, { bul: true })
  switch (sl.layout) {
    case 'two': case 'compare': {
      const cw = (bw - 40) / 2, L = rtl ? bx + cw + 40 : bx, R = rtl ? bx : bx + cw + 40
      if (sl.layout === 'compare') {
        E.push({ k: 'rect', x: L, y: by, w: cw, h: bh, fill: '#f5f6f7', r: 10 }, { k: 'rect', x: R, y: by, w: cw, h: bh, fill: '#fff4ec', r: 10 })
        bul(L + 18, by + 16, cw - 36, bh - 32, sl.bullets); bul(R + 18, by + 16, cw - 36, bh - 32, sl.right ?? [])
      } else { bul(L, by, cw, bh, sl.bullets); E.push({ k: 'line', x1: bx + cw + 20, y1: by, x2: bx + cw + 20, y2: by + bh, c: '#e3e6e9', w: 1 }); bul(R, by, cw, bh, sl.right ?? []) }
      break
    }
    case 'table': {
      const rows = (sl.table ?? []).filter(r => r.length).slice(0, 14)
      const top2 = sl.bullets.length ? Math.min(bh * 0.32, 40 + sl.bullets.length * 34) : 0
      if (top2) bul(bx, by, bw, top2 - 10, sl.bullets)
      if (rows.length) E.push(table(bx, by + top2, bw, bh - top2, rows, doc ? 15 : 17, ink, acc))
      break
    }
    case 'flow': {
      const st = (sl.flow ?? []).slice(0, 10); const per = st.length > 5 ? Math.ceil(st.length / 2) : st.length
      const rowsN = Math.ceil(st.length / per), gap = 34, w = (bw - gap * (per - 1)) / per, h = Math.min(130, (bh - 40 * (rowsN - 1)) / rowsN)
      st.forEach((s, i) => {
        const r = Math.floor(i / per), c = i % per, cc = rtl ? per - 1 - c : c
        const x = bx + cc * (w + gap), y = by + 10 + r * (h + 40)
        E.push({ k: 'rect', x, y, w, h, fill: i === 0 ? acc : '#f1f3f5', stroke: i === 0 ? acc : '#cfd5da', r: 10 })
        T(x + 10, y + 10, w - 20, h - 20, [s], 17, { b: true, c: i === 0 ? '#1b0d03' : ink, al: 'c' })
        if (c < per - 1 && i < st.length - 1) E.push({ k: 'line', x1: rtl ? x - 4 : x + w + 4, y1: y + h / 2, x2: rtl ? x - gap + 4 : x + w + gap - 4, y2: y + h / 2, c: mut, w: 2.5, arrow: true })
      })
      const left = by + 10 + rowsN * (h + 40)
      if (sl.bullets.length && left < by + bh - 40) bul(bx, left, bw, by + bh - left, sl.bullets)
      break
    }
    case 'map': {
      if (sl.map) mapEls(sl.map, bx, by, bw, bh, rtl, acc, ink, mut).forEach(e => E.push(e.k === 'text' ? fit(e) : e))
      break
    }
    case 'image': {
      const iw = sl.bullets.length ? bw * 0.6 : bw
      if (sl.img) E.push({ k: 'img', x: rtl ? bx + bw - iw : bx, y: by, w: iw, h: bh, src: sl.img })
      if (sl.bullets.length) bul(rtl ? bx : bx + iw + 30, by, bw - iw - 30, bh, sl.bullets)
      break
    }
    default: {
      if (sl.img) { const iw = bw * 0.42; E.push({ k: 'img', x: rtl ? bx : bx + bw - iw, y: by, w: iw, h: bh, src: sl.img }); bul(rtl ? bx + iw + 30 : bx, by, bw - iw - 30, bh, sl.bullets) }
      else bul(bx, by, bw, bh, sl.bullets)
    }
  }
  if (sl.callout) { const y = H - 140; E.push({ k: 'rect', x: bx, y, w: bw, h: 62, fill: '#fff4ec', stroke: acc, r: 8 }); T(bx + 16, y + 8, bw - 32, 48, [sl.callout], 18, { b: true }) }
  foot()
  return E
}

function table(x: number, y: number, w: number, h: number, rows: string[][], s0: number, c: string, head: string): Tab {
  const n = Math.max(...rows.map(r => r.length))
  const len = Array.from({ length: n }, (_, i) => Math.max(4, ...rows.map(r => Math.min(40, (r[i] ?? '').length))))
  const tot = len.reduce((a, b) => a + b, 0), cw = len.map(l => (l / tot) * w)
  for (let s = s0; s >= 10; s--) {
    const rh = rows.map((r, ri) => Math.max(...cw.map((wc, i) => wrap(r[i] ?? '', s, wc - 14, ri === 0).length)) * s * 1.3 + 12)
    if (rh.reduce((a, b) => a + b, 0) <= h || s === 10) return { k: 'table', x, y, w, rows: rows.map(r => Array.from({ length: n }, (_, i) => r[i] ?? '')), s, cw, rh, c, head }
  }
  throw new Error('unreachable')
}

function mapEls(m: MapNode, x: number, y: number, w: number, h: number, rtl: boolean, acc: string, ink: string, mut: string): El[] {
  const E: El[] = []; const kids = (m.kids ?? []).slice(0, 8)
  const rw = Math.min(230, w * 0.24), kx = x + rw + 70, kw = Math.min(300, w * 0.3), gx = kx + kw + 26, gw = x + w - gx
  const fx = (a: number, ww: number) => (rtl ? x + w - (a - x) - ww : a)
  const rh = 90, ry = y + h / 2 - rh / 2
  E.push({ k: 'rect', x: fx(x, rw), y: ry, w: rw, h: rh, fill: acc, r: 12 })
  E.push({ k: 'text', x: fx(x, rw) + 10, y: ry + 8, w: rw - 20, h: rh - 16, s: 20, c: '#1b0d03', b: true, paras: [m.t], al: 'c' })
  const kh = Math.min(64, (h - 8 * (kids.length - 1)) / Math.max(1, kids.length))
  kids.forEach((k, i) => {
    const yy = y + i * (kh + 8) + (h - kids.length * (kh + 8) + 8) / 2
    E.push({ k: 'line', x1: rtl ? fx(x, rw) : x + rw, y1: ry + rh / 2, x2: rtl ? fx(kx, kw) + kw : kx, y2: yy + kh / 2, c: acc, w: 2.5 })
    E.push({ k: 'rect', x: fx(kx, kw), y: yy, w: kw, h: kh, fill: '#f4f5f6', stroke: '#cfd5da', r: 8 })
    E.push({ k: 'text', x: fx(kx, kw) + 10, y: yy + 4, w: kw - 20, h: kh - 8, s: 16, c: ink, b: true, paras: [k.t], al: rtl ? 'r' : 'l' })
    const g = (k.kids ?? []).map(z => z.t).slice(0, 6).join(' · ') || k.d || ''
    if (g && gw > 80) E.push({ k: 'text', x: fx(gx, gw), y: yy + 2, w: gw, h: kh - 4, s: 13, c: mut, paras: [g], al: rtl ? 'r' : 'l' })
  })
  return E
}

/* ---------- SVG ---------- */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
export function toSvg(E: El[], f: Fmt, imgs: Record<string, string>, rtl: boolean): string {
  const o: string[] = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.W} ${f.H}" width="${f.W}" height="${f.H}" font-family='${FONT}'><defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#59636d"/></marker></defs>`]
  for (const e of E) {
    if (e.k === 'rect') o.push(`<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" rx="${e.r ?? 0}" fill="${e.fill}"${e.stroke ? ` stroke="${e.stroke}" stroke-width="1.5"` : ''}/>`)
    else if (e.k === 'line') o.push(`<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${e.c}" stroke-width="${e.w}"${e.arrow ? ' marker-end="url(#ar)"' : ''}/>`)
    else if (e.k === 'img') { const u = imgs[e.src]; o.push(u ? `<image href="${u}" x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" preserveAspectRatio="xMidYMid meet"/>` : `<rect x="${e.x}" y="${e.y}" width="${e.w}" height="${e.h}" fill="#f1f3f5"/>`) }
    else if (e.k === 'text') {
      const lines = e.lines ?? fit(e).lines ?? []
      const ind = e.bul ? e.s * 1.1 : 0
      const ax = e.al === 'c' ? e.x + e.w / 2 : e.al === 'r' ? e.x + e.w - ind : e.x + ind
      // in right-to-left text "start" is the right edge
      const anc = e.al === 'c' ? 'middle' : (e.al === 'r') !== rtl ? 'end' : 'start'
      const dy = e.al === 'c' && lines.length ? Math.max(0, (e.h - (lines[lines.length - 1].y + e.s * 0.3)) / 2) : 0
      for (const l of lines) {
        if (l.bul) o.push(`<circle cx="${e.al === 'r' ? e.x + e.w - e.s * 0.35 : e.x + e.s * 0.35}" cy="${e.y + l.y - e.s * 0.33}" r="${e.s * 0.17}" fill="#e8762c"/>`)
        o.push(`<text x="${ax}" y="${e.y + dy + l.y}" font-size="${e.s}" font-weight="${e.b ? 700 : 400}" fill="${e.c}" text-anchor="${anc}"${rtl ? ' direction="rtl"' : ''}>${esc(l.t)}</text>`)
      }
    } else if (e.k === 'table') {
      let yy = e.y
      e.rows.forEach((r, ri) => {
        let xx = rtl ? e.x + e.w : e.x
        o.push(`<rect x="${e.x}" y="${yy}" width="${e.w}" height="${e.rh[ri]}" fill="${ri === 0 ? e.head : ri % 2 ? '#ffffff' : '#f6f7f8'}"/>`)
        r.forEach((cell, ci) => {
          const w = e.cw[ci]; if (rtl) xx -= w
          wrap(cell, e.s, w - 14, ri === 0).forEach((t, li) => o.push(`<text x="${rtl ? xx + w - 7 : xx + 7}" y="${yy + 6 + e.s + li * e.s * 1.3}" font-size="${e.s}" font-weight="${ri === 0 ? 700 : 400}" fill="${ri === 0 ? '#1b0d03' : e.c}" text-anchor="start"${rtl ? ' direction="rtl"' : ''}>${esc(t)}</text>`))
          if (!rtl) xx += w
        })
        yy += e.rh[ri]
        o.push(`<line x1="${e.x}" y1="${yy}" x2="${e.x + e.w}" y2="${yy}" stroke="#dfe3e6"/>`)
      })
    }
  }
  o.push('</svg>')
  return o.join('')
}
export const slideSvg = (d: Deck, set: Settings, i: number, imgs: Record<string, string>) => toSvg(layout(d.slides[i], d, set, i + 1, d.slides.length), fmtOf(set), imgs, d.lang === 'ar')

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
  const i = (v: number) => v / 96, pt = (v: number) => +(v * 0.75).toFixed(1), col = (c: string) => c.replace('#', '')
  d.slides.forEach((sl, n) => {
    const s = pp.addSlide()
    for (const e of layout(sl, d, set, n + 1, d.slides.length)) {
      if (e.k === 'rect') s.addShape(e.r ? 'roundRect' : 'rect', { x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), fill: { color: col(e.fill) }, line: e.stroke ? { color: col(e.stroke), width: 1 } : { type: 'none' }, ...(e.r ? { rectRadius: Math.min(0.5, e.r / Math.min(e.w, e.h)) } : {}) })
      else if (e.k === 'line') s.addShape('line', { x: i(Math.min(e.x1, e.x2)), y: i(Math.min(e.y1, e.y2)), w: i(Math.abs(e.x2 - e.x1)) || 0.001, h: i(Math.abs(e.y2 - e.y1)) || 0.001, flipH: (e.x2 < e.x1) !== (e.y2 < e.y1), line: { color: col(e.c), width: e.w * 0.75, ...(e.arrow ? { endArrowType: 'triangle' } : {}) } })
      else if (e.k === 'img') { const u = imgs[e.src]; if (u) s.addImage({ data: u, x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), sizing: { type: 'contain', w: i(e.w), h: i(e.h) } }) }
      else if (e.k === 'text') {
        const paras = e.paras.map(p => ({ text: p, options: { bullet: e.bul ? { indent: 18 } : false, breakLine: true, paraSpaceAfter: e.bul ? pt(e.s * 0.45) : 0 } }))
        s.addText(paras, { x: i(e.x), y: i(e.y), w: i(e.w), h: i(e.h), fontFace: 'Barlow', fontSize: pt(e.s), bold: !!e.b, color: col(e.c), align: e.al === 'c' ? 'center' : e.al === 'r' ? 'right' : 'left', valign: e.al === 'c' ? 'middle' : 'top', margin: 0, rtlMode: rtl, fit: 'shrink', lineSpacingMultiple: 1.05 })
      } else if (e.k === 'table') {
        const rows = e.rows.map((r, ri) => r.map(c => ({ text: c, options: { bold: ri === 0, fill: { color: ri === 0 ? col(e.head) : ri % 2 ? 'FFFFFF' : 'F6F7F8' }, color: ri === 0 ? '1B0D03' : col(e.c) } })))
        s.addTable(rows, { x: i(e.x), y: i(e.y), w: i(e.w), colW: e.cw.map(i), fontFace: 'Barlow', fontSize: pt(e.s), border: { type: 'solid', color: 'DFE3E6', pt: 0.75 }, autoPage: false, ...(rtl ? { align: 'right' } : {}) })
      }
    }
    const notes = [sl.notes, sl.warn?.length ? (rtl ? 'للتحقق: ' : 'To check: ') + sl.warn.join('; ') : '', sl.sources.length ? (rtl ? 'المصادر: ' : 'Sources: ') + sl.sources.join('; ') : '', statusLabel(sl.status, d.lang)].filter(Boolean).join('\n\n')
    s.addNotes(notes)
  })
  return (await pp.write({ outputType: 'blob' })) as Blob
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
    const E: El[] = [{ k: 'rect', x: 0, y: 0, w: f.W, h: f.H, fill: '#fff' }, { k: 'rect', x: rtl ? f.W - 134 : 64, y: 60, w: 70, h: 6, fill: set.color }, fit({ k: 'text', x: 64, y: 74, w: f.W - 128, h: 60, s: 36, b: true, c: '#16191c', paras: [rtl ? 'المحتويات' : 'Contents'], al: rtl ? 'r' : 'l' })]
    part.forEach((x, k) => E.push(fit({ k: 'text', x: 64, y: 150 + k * 34, w: f.W - 128, h: 30, s: 19, c: '#1d4f91', paras: [`${x.n + 1 + tocPages}.  ${x.t}`], al: rtl ? 'r' : 'l' })))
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
