// Photo composite of a configured control station. The parts are cut from real catalogue photos (private kit,
// never committed): an enclosure front with its original operators erased, and the operator heads themselves.
// The enclosure is stretched in nine slices so corners, screws and the label keep their shape while the cover
// takes the catalogue width and height of the chosen size; the heads go on the mounting areas in order.
import { useEffect, useState } from 'react'
import type { SizeFam, SizeRow } from '../lib/sizes'
import { areasOf, labelOf, judgeLcs, type LcsCat, type LcsReq } from '../lib/lcsFill'

export type Kit = Record<string, HTMLImageElement>
let kitP: Promise<Kit | null> | null = null
export function loadKit(): Promise<Kit | null> {
  kitP ??= fetch('eaton/kit.json').then(r => (r.ok ? r.json() : null)).then(async (j: Record<string, string> | null) => {
    if (!j) return null
    const out: Kit = {}
    await Promise.all(Object.entries(j).map(([k, u]) => new Promise<void>(res => { const i = new Image(); i.onload = () => { out[k] = i; res() }; i.onerror = () => res(); i.src = u })))
    return out.base_411 ? out : null
  }).catch(() => null)
  return kitP
}

// geometry of the base photo (GHG 411 82, 85 x 125 mm), in its pixels
const B = { xs: [0, 70, 270, 462], ys: [0, 150, 470, 588], kx: 3.76, ky: 3.88, w0: 85, h0: 125, cx: 170, zone: [165, 515], gland: [198, 586, 124, 87] }
const HEAD: Record<string, (o: { col?: string; k: number }) => string> = {
  DRT: ({ k }) => (k % 2 ? 'drt_o' : 'drt_i'), SLT: () => 'drt_w', SLS: () => 'drt_w', SGT: () => 'drt_i2', SGTE: () => 'sgte',
  SIL: ({ col }) => 'sil_' + (col ?? '2'), SCT: () => 'sct', POT: () => 'pot', AM45: () => 'am', AM72: () => 'am',
}

export function composeStation(kit: Kit, f: SizeFam, r: SizeRow, req: LcsReq): HTMLCanvasElement {
  const cat = f.lcscat as LcsCat, base = kit.base_411
  const dW = Math.max(-150, (r.w - B.w0) * B.kx), dH = Math.max(-150, (r.h - B.h0) * B.ky)
  const sw = [B.xs[1] - B.xs[0], B.xs[2] - B.xs[1] + dW, B.xs[3] - B.xs[2]], sh = [B.ys[1] - B.ys[0], B.ys[2] - B.ys[1] + dH, B.ys[3] - B.ys[2]]
  const W = sw[0] + sw[1] + sw[2], Hb = sh[0] + sh[1] + sh[2], gH = B.gland[3]
  const cv = document.createElement('canvas'); cv.width = Math.round(W); cv.height = Math.round(Hb + gH + 4)
  const g = cv.getContext('2d')!
  g.imageSmoothingQuality = 'high'
  // glands first, behind the bottom edge, one per cable entry, spread across the front
  const v = judgeLcs(f, r, req), n = Math.max(1, v.entries.length), [gx, gy, gw] = B.gland
  const span = Math.min(sw[1] + 60, n * (gw + 14))
  for (let i = 0; i < n; i++) g.drawImage(base, gx, gy, gw, gH, B.cx + dW / 2 - span / 2 + (span / n) * (i + 0.5) - gw / 2, Hb - 2, gw, gH)
  let dy = 0
  for (let j = 0; j < 3; j++) {
    let dx = 0
    for (let i = 0; i < 3; i++) { g.drawImage(base, B.xs[i], B.ys[j], B.xs[i + 1] - B.xs[i], B.ys[j + 1] - B.ys[j], dx, dy, sw[i] + 0.6, sh[j] + 0.6); dx += sw[i] }
    dy += sh[j]
  }
  // operators on the mounting areas, top to bottom
  const cap = r.areas ?? 1, z0 = B.zone[0], z1 = B.zone[1] + dH, pitch = (z1 - z0) / cap, cx = B.cx + dW / 2
  let used = 0, k = 0
  for (const o of req.ops) {
    const a = areasOf(o, cat)
    if (used + a > cap) break
    const yc = z0 + pitch * (used + a / 2), lab = labelOf(cat, o)
    const heads = o.t === 'DDT' ? ['drt_i', 'drt_o'] : [HEAD[o.t]?.({ col: o.col, k: k++ }) ?? 'drt_i']
    heads.forEach((h, q) => {
      const im = kit[h]; if (!im) return
      const s = Math.min(1, (pitch * a * (lab ? 0.74 : 0.9)) / im.height, (sw[1] + 90) / heads.length / im.width) * (heads.length > 1 ? 0.62 : 1)
      const w = im.width * s, hh = im.height * s, x = heads.length > 1 ? cx + (q - 0.5) * (w + 6) - w / 2 : cx - w / 2
      g.save(); g.shadowColor = 'rgba(0,0,0,.45)'; g.shadowBlur = 8; g.shadowOffsetY = 3
      g.drawImage(im, x, yc - hh / 2 - (lab ? pitch * a * 0.09 : 0), w, hh); g.restore()
    })
    if (lab) {
      const pw = Math.min(sw[1] + 120, 230), ph = Math.max(16, Math.min(26, pitch * 0.13)), py = yc + pitch * a * 0.34
      g.fillStyle = '#eceae4'; g.strokeStyle = '#8a8a86'; g.lineWidth = 1
      g.fillRect(cx - pw / 2, py - ph / 2, pw, ph); g.strokeRect(cx - pw / 2, py - ph / 2, pw, ph)
      g.fillStyle = '#16181a'; g.font = `600 ${Math.round(ph * 0.62)}px Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'
      g.fillText(lab.toUpperCase(), cx, py + 1, pw - 8)
    }
    used += a
  }
  return cv
}

export default function StationPhoto({ f, r, req, lang }: { f: SizeFam; r: SizeRow; req: LcsReq; lang: 'en' | 'ar' }) {
  const [kit, setKit] = useState<Kit | null | undefined>(undefined)
  const [url, setUrl] = useState('')
  useEffect(() => { let live = true; loadKit().then(k => { if (live) setKit(k) }); return () => { live = false } }, [])
  useEffect(() => {
    if (!kit || !f.lcscat) return
    const c = composeStation(kit, f, r, req)
    setUrl(c.toDataURL('image/png'))
  }, [kit, f, r, req])
  if (!kit || !url) return null
  const A = lang === 'ar'
  return <figure className="stphoto">
    <img className="cutout" src={url} alt={`${r.id} ${A ? 'صورة مركّبة' : 'photo composite'}`} />
    <figcaption>{A ? `صورة مركّبة من أجزاء صور حقيقية من الكتالوج (غلاف GHG 411 بعد مسح المشغّلات الأصلية، ورؤوس مشغّلات حقيقية)، مشدودة إلى ${r.w} × ${r.h} مم للمقاس ${r.id}. للتوضيح فقط: ليست صورة المصنّع ولا رسمًا معتمدًا.`
      : `Photo composite from real catalogue photo parts (a GHG 411 enclosure with its original operators erased, and real operator heads), stretched to ${r.w} × ${r.h} mm for ${r.id}. Illustration only: not a manufacturer image or an approved drawing.`}</figcaption>
  </figure>
}
