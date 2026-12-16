// Photo composite of an enclosure at the chosen catalogue size. Base: one real catalogue photo per family (private
// kit, never committed) with the background erased and the original glands and breathers trimmed off. It is
// stretched in nine slices (corners, screws and hinges keep their shape) from the size it most likely shows to the
// chosen W x H, and the designed cable entries are put back on their faces with real gland cut-outs.
import { useEffect, useState } from 'react'
import type { SizeFam, SizeRow } from '../lib/sizes'
import { loadKit, type Kit } from './StationPhoto'

export type Meta = Record<string, { tile?: boolean; img: string; src: string; w: number; h: number; as: string; mm: [number, number] }>
export type PhotoEntry = { face: 'W' | 'Y' | 'X' | 'Z'; thread: string; metal: boolean }
let metaP: Promise<Meta | null> | null = null
export const loadMeta = () => (metaP ??= fetch('eaton/kitmeta.json').then(r => (r.ok ? r.json() : null)).catch(() => null))
const thD = (t: string) => +t.slice(1) || 20

export function composeEnclosure(kit: Kit, m: Meta[string], r: SizeRow, entries: PhotoEntry[]): HTMLCanvasElement | null {
  const base = kit[m.img]; if (!base) return null
  const k = (m.w / m.mm[0] + m.h / m.mm[1]) / 2 // photo pixels per mm
  // a box smaller than the photographed one: shrink the photo evenly first, then stretch the middle for the longer side
  const u = Math.min(1, r.w / m.mm[0], r.h / m.mm[1])
  const iw = Math.round(m.w * 0.24 * u), ih = Math.round(m.h * 0.24 * u) // corner slices
  const tw = m.w * u + (r.w - m.mm[0] * u) * k, th = m.h * u + (r.h - m.mm[1] * u) * k
  const gl = (e: PhotoEntry) => kit[e.metal ? 'gl_metal' : 'gl_plastic']
  const gLen = (e: PhotoEntry) => { const g = gl(e); return g ? (thD(e.thread) * 1.6 * k) * (g.height / g.width) : 0 }
  const pad = Object.fromEntries((['W', 'Y', 'X', 'Z'] as const).map(f => [f, Math.max(0, ...entries.filter(e => e.face === f).map(gLen))]))
  const W = tw + pad.X + pad.Z, H = th + pad.W + pad.Y
  const S = Math.min(1, 760 / Math.max(W, H))
  const cv = document.createElement('canvas'); cv.width = Math.round(W * S); cv.height = Math.round(H * S)
  const g = cv.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.scale(S, S)
  const ox = pad.Z, oy = pad.W
  // glands go behind the body edge
  for (const f of ['W', 'Y', 'X', 'Z'] as const) {
    const L = entries.filter(e => e.face === f); const n = L.length; if (!n) continue
    const along = f === 'W' || f === 'Y' ? tw : th
    L.forEach((e, i) => {
      const im = gl(e); if (!im) return
      const gw = thD(e.thread) * 1.6 * k, gh = gLen(e)
      const t = along * 0.12 + (along * 0.76) * ((i + 0.5) / n)
      g.save()
      if (f === 'Y') { g.translate(ox + t, oy + th - 4); g.drawImage(im, -gw / 2, 0, gw, gh) }
      if (f === 'W') { g.translate(ox + t, oy + 4); g.rotate(Math.PI); g.drawImage(im, -gw / 2, 0, gw, gh) }
      if (f === 'X') { g.translate(ox + tw - 4, oy + t); g.rotate(-Math.PI / 2); g.drawImage(im, -gw / 2, 0, gw, gh) }
      if (f === 'Z') { g.translate(ox + 4, oy + t); g.rotate(Math.PI / 2); g.drawImage(im, -gw / 2, 0, gw, gh) }
      g.restore()
    })
  }
  const sx = Math.round(m.w * 0.24), sy = Math.round(m.h * 0.24) // the same corners in the photo's own pixels
  const xs = [0, sx, m.w - sx, m.w], ys = [0, sy, m.h - sy, m.h]
  const dw = [iw, tw - 2 * iw, iw], dh = [ih, th - 2 * ih, ih]
  let dy = oy
  for (let j = 0; j < 3; j++) {
    let dx = ox
    for (let i = 0; i < 3; i++) {
      const sw = xs[i + 1] - xs[i], sh = ys[j + 1] - ys[j]
      // bolted flanges repeat along the edges instead of stretching; the centre always stretches
      const along = m.tile && (i === 1) !== (j === 1) ? (i === 1 ? 'x' : 'y') : null
      if (along) {
        const n = Math.max(1, Math.round((along === 'x' ? dw[i] / sw : dh[j] / sh)))
        for (let q = 0; q < n; q++) {
          if (along === 'x') g.drawImage(base, xs[i], ys[j], sw, sh, dx + (dw[i] / n) * q, dy, dw[i] / n + 0.6, dh[j] + 0.6)
          else g.drawImage(base, xs[i], ys[j], sw, sh, dx, dy + (dh[j] / n) * q, dw[i] + 0.6, dh[j] / n + 0.6)
        }
      } else g.drawImage(base, xs[i], ys[j], sw, sh, dx, dy, dw[i] + 0.6, dh[j] + 0.6)
      dx += dw[i]
    }
    dy += dh[j]
  }
  return cv
}

export default function EnclosurePhoto({ fam, f, r, entries, lang }: { fam: string; f: SizeFam; r: SizeRow; entries: PhotoEntry[]; lang: 'en' | 'ar' }) {
  const [kit, setKit] = useState<Kit | null>(null)
  const [meta, setMeta] = useState<Meta | null>(null)
  const [url, setUrl] = useState('')
  useEffect(() => { let live = true; Promise.all([loadKit(), loadMeta()]).then(([k, m]) => { if (live) { setKit(k); setMeta(m) } }); return () => { live = false } }, [])
  const m = meta?.[fam], ek = JSON.stringify(entries)
  useEffect(() => { if (kit && m) { const c = composeEnclosure(kit, m, r, JSON.parse(ek) as PhotoEntry[]); setUrl(c ? c.toDataURL('image/png') : '') } }, [kit, m, r, ek])
  if (!m || !url) return null
  const A = lang === 'ar'
  return <figure className="stphoto encphoto">
    <img className="cutout" src={url} alt={`${r.id} ${A ? 'صورة مركّبة' : 'photo composite'}`} />
    <figcaption>{A ? `صورة مركّبة من صورة حقيقية من كتالوج ${f.name} (أُزيلت الخلفية والجلندات الأصلية)، مشدودة من ${m.as} إلى ${r.w} × ${r.h} مم للمقاس ${r.id}${entries.length ? `، مع ${entries.length} جلند حسب التصميم` : ''}. للتوضيح فقط: ليست صورة المصنّع ولا رسمًا معتمدًا.`
      : `Photo composite from a real ${f.name} catalogue photo (background and original glands erased), stretched from ${m.as} to ${r.w} × ${r.h} mm for ${r.id}${entries.length ? `, with ${entries.length} gland${entries.length > 1 ? 's' : ''} as designed` : ''}. Illustration only: not a manufacturer image or an approved drawing.`}</figcaption>
  </figure>
}
